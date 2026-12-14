import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM,VirtualConsole} from 'jsdom';
import {mountCourse} from '../src/course.js';
import {COURSE_PROGRESS_KEY} from '../src/course-state.js';
import {COURSE_GUIDE_STORAGE_KEY} from '../src/course-guide.js';

// These exercise the real host, controls, checks, and storage boundary together.
// They do not establish rendered layout, physical-device input, or screen-reader output.
function createHost({lessonId='hierarchy',stage='practice',saved,savedGuide,storageFails=false,controlTimers=false,mobile=false,withVisualViewport=mobile,height=800,dismissGuide=true}={}) {
  const errors=[],notifications=[],console=new VirtualConsole();
  console.on('jsdomError',error=>errors.push(error.cause?.message||error.message));
  const dom=new JSDOM('<main id="course-host" tabindex="-1"></main>',{url:'https://retouch.example/#/learn',pretendToBeVisual:true,virtualConsole:console});
  const w=dom.window,d=w.document,container=d.querySelector('main'),frames=new Map(),queries=new Map(),timers=new Map(),scrollCalls=[];
  let frameId=0,timerId=0,api;
  w.innerWidth=mobile?390:1280;w.innerHeight=height;
  w.requestAnimationFrame=callback=>{const id=++frameId;frames.set(id,callback);return id;};
  w.cancelAnimationFrame=id=>frames.delete(id);
  if(controlTimers){
    w.setTimeout=(callback,delay=0)=>{const id=++timerId;timers.set(id,{callback,delay});return id;};
    w.clearTimeout=id=>timers.delete(id);
  }
  function mediaMatches(query){
    if(query.includes('prefers-reduced-motion'))return true;
    const bounds=[...query.matchAll(/\((min|max)-(width|height):\s*([\d.]+)px\)/g)];
    return bounds.length>0&&bounds.every(([,kind,axis,bound])=>kind==='max'?w[axis==='width'?'innerWidth':'innerHeight']<=Number(bound):w[axis==='width'?'innerWidth':'innerHeight']>=Number(bound));
  }
  w.matchMedia=query=>{
    if(!queries.has(query)){
      const listeners=new Set();
      queries.set(query,{matches:mediaMatches(query),media:query,listeners,
        addEventListener(_,fn){listeners.add(fn);},removeEventListener(_,fn){listeners.delete(fn);}});
    }
    return queries.get(query);
  };
  const visualViewport=withVisualViewport?Object.assign(new w.EventTarget(),{width:w.innerWidth,height,offsetTop:0,scale:1}):null;
  if(visualViewport)Object.defineProperty(w,'visualViewport',{value:visualViewport,configurable:true});
  function resize({width=w.innerWidth,height=w.innerHeight}={}){
    w.innerWidth=width;w.innerHeight=height;
    for(const query of queries.values()){
      const matches=mediaMatches(query.media);
      if(query.matches!==matches){query.matches=matches;[...query.listeners].forEach(listener=>listener({matches,media:query.media}));}
    }
    w.dispatchEvent(new w.Event('resize'));
  }
  function resizeVisualViewport(next,type='resize'){
    assert.ok(visualViewport,'A visual viewport is available in this host');Object.assign(visualViewport,next);
    visualViewport.dispatchEvent(new w.Event(type));
  }
  w.ResizeObserver=class{observe(){}unobserve(){}disconnect(){}};
  // JSDOM does not implement the native top layer; model its open/close events only.
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true;this.querySelector('[autofocus]')?.focus();};
  w.HTMLDialogElement.prototype.close=function(){if(this.open){this.open=false;this.dispatchEvent(new w.Event('close'));}};
  w.Element.prototype.scrollIntoView=function(options){scrollCalls.push({node:this,options});};
  w.Element.prototype.animate=function(){return{finished:Promise.resolve(),cancel(){},finish(){},pause(){},play(){},playState:'finished'};};
  if(storageFails)Object.defineProperty(w,'localStorage',{value:{getItem:()=>null,setItem(){throw new Error('Storage is unavailable');},removeItem(){}},configurable:true});
  if(saved!==undefined)w.localStorage.setItem(COURSE_PROGRESS_KEY,saved);
  if(savedGuide!==undefined)w.localStorage.setItem(COURSE_GUIDE_STORAGE_KEY,savedGuide);
  const $=selector=>container.querySelector(selector);
  function mount(id,nextStage='practice') {
    api?.destroy();
    const hash=id?'#/learn/'+id+(nextStage==='challenge'?'?stage=challenge':''):'#/learn';
    w.history.replaceState(null,'',hash);
    api=mountCourse(container,{lessonId:id,stage:nextStage,notify:message=>notifications.push(message)});
    container.focus({preventScroll:true});
    // Existing design tests explicitly dismiss orientation; guide tests leave it fresh.
    if(dismissGuide&&api.replayGuide?.())$('dialog.course-guide [data-guide-action="skip"]').click();
    return api;
  }
  function control(key) {
    const input=$('[data-course-controls] [data-model-key="'+key+'"]');
    assert.ok(input,'A real learner control exists for '+key);
    assert.ok(input.labels?.length||input.getAttribute('aria-label'),key+' has an accessible label');
    return input;
  }
  function openControls(){
    if(container.dataset.courseFocus==='true'&&container.dataset.coursePanel!=='edit')$('[data-course-panel="edit"]').click();
  }
  function openInstruction(){
    if(container.dataset.courseFocus==='true'&&container.dataset.coursePanel!=='pip')$('[data-course-panel="pip"]').click();
  }
  function set(key,value) {
    openControls();
    const input=control(key);
    const panel=input.closest('[data-component-panel]');
    if(panel)$('[data-component-choice="'+panel.dataset.componentPanel+'"]').click();
    const fineTune=input.closest('details');
    if(fineTune&&!fineTune.open)fineTune.querySelector('summary').click();
    if(input.type==='checkbox')input.checked=Boolean(value);else input.value=String(value);
    input.dispatchEvent(new w.Event(input.type==='range'?'input':'change',{bubbles:true}));
    return input;
  }
  function chooseComponent(name) {
    openControls();
    const button=$('[data-component-choice="'+name+'"]');
    assert.ok(button,name+' is available in the component chooser');button.click();
    assert.equal(button.getAttribute('aria-pressed'),'true');
    assert.equal($('[data-component-panel="'+name+'"]').hidden,false);
    return button;
  }
  function preset(key,value) {
    const button=$('[data-preset-key="'+key+'"][data-preset-value="'+value+'"]');
    assert.ok(button,'A visual choice exists for '+key+' = '+value);
    const panel=button.closest('[data-component-panel]');
    assert.ok(panel,'The visual choice belongs to a component');chooseComponent(panel.dataset.componentPanel);
    const quickChoices=button.closest('details');
    if(quickChoices&&!quickChoices.open)quickChoices.querySelector('summary').click();
    assert.equal(button.closest('[hidden]'),null,'The learner can see the visual choice');
    assert.equal(button.disabled,false);button.click();return button;
  }
  function input(selector,value) {
    const field=$(selector);assert.ok(field);field.value=value;
    field.dispatchEvent(new w.Event('input',{bubbles:true}));return field;
  }
  mount(lessonId,stage);
  return {w,d,container,$,control,set,preset,chooseComponent,input,mount,resize,resizeVisualViewport,errors,notifications,frames,scrollCalls,
    click(selector){const button=$(selector);assert.ok(button,selector+' is present');button.click();return button;},
    clickMode(mode){return this.click('[data-course-preview] .ce-mode-button[data-mode="'+mode+'"], .course-preview-toolbar .ce-mode-button[data-mode="'+mode+'"]');},
    check(){return this.click('[data-course-check-inline]');},
    checkInline(){return this.click('[data-course-check-inline]');},
    hint(){openInstruction();return this.click('.course-pip-hint');},
    example(){openInstruction();return this.click('.course-pip-example');},
    replayGuide(){return api.replayGuide?.()||false;},
    get guideActive(){return Boolean(api.guideActive);},
    saved(){return w.localStorage.getItem(COURSE_PROGRESS_KEY);},
    guideSaved(){return w.localStorage.getItem(COURSE_GUIDE_STORAGE_KEY);},
    progress(){return JSON.parse(this.saved());},
    framesNow(){const pending=[...frames.values()];frames.clear();pending.forEach(callback=>callback(0));},
    mediaListeners(query){return queries.get(query)?.listeners.size||0;},
    timersNow(){assert.ok(controlTimers,'This host controls request completion');const pending=[...timers.values()];timers.clear();pending.forEach(({callback})=>callback());},
    async flush(){await Promise.resolve();await Promise.resolve();await Promise.resolve();},
    destroy(){api?.destroy();},
    close(){api?.destroy();w.close();}
  };
}

function meetHierarchyBrief(h,{challenge=false}={}) {
  h.set('titleSize',challenge?30:32);
  h.set('bodySize',18);
  h.set('primaryStyle','solid');
}

function assertPanel(h,panel){
  assert.equal(h.container.dataset.coursePanel,panel);
  for(const [name,selector] of [['edit','.course-properties'],['pip','.course-instruction'],['review','.course-review']]){
    assert.equal(h.$(selector).hidden,name!==panel,name+' visibility follows the selected workspace panel');
  }
  assert.equal(h.$('.course-mobile-panel-head').hidden,panel==='none');
  for(const name of ['edit','pip'])assert.equal(h.$('button[data-course-panel="'+name+'"]').getAttribute('aria-expanded'),String(name===panel));
}

test('the course home starts fresh, resumes only after real work, and points to the unlocked challenge',()=>{
  const h=createHost({lessonId:null});
  const resume=()=>h.$('.course-home-actions .course-button-primary');
  try{
    assert.equal(resume().textContent.trim(),'Start learning');
    assert.equal(resume().getAttribute('href'),'#/learn/hierarchy');
    h.mount('hierarchy');h.mount(null);
    assert.equal(resume().textContent.trim(),'Start learning','Opening a lesson without editing it does not count as starting work.');
    h.mount('hierarchy');h.set('titleSize',28);h.mount(null);
    assert.equal(resume().textContent.trim(),'Continue learning');
    assert.equal(resume().getAttribute('href'),'#/learn/hierarchy');
    h.mount('hierarchy');meetHierarchyBrief(h);h.check();h.mount(null);
    assert.equal(resume().textContent.trim(),'Continue learning');
    assert.equal(resume().getAttribute('href'),'#/learn/hierarchy?stage=challenge');
    assert.equal(h.$('progress').value,0,'The resume destination advances without claiming the whole lesson is complete.');
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('guided checks gate the challenge until the learner changes actual controls and checks the result',async()=>{
  const h=createHost();
  try{
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,true);
    h.check();await h.flush();
    assert.equal(h.$('[data-course-feedback]').dataset.passed,'false');
    assert.equal(h.d.activeElement,h.$('[data-course-feedback]'),'Check brings the actual feedback into focus.');
    assert.equal(h.$('[data-course-next]').hidden,true);
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,true);
    meetHierarchyBrief(h);
    assert.equal(h.$('[data-course-feedback]').hidden,true,'Changing work clears the obsolete verdict.');
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,true,'A suitable draft still needs an explicit Check.');
    h.check();await h.flush();
    assert.equal(h.$('[data-course-feedback]').dataset.passed,'true');
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,false);
    assert.equal(h.$('[data-course-next]').getAttribute('href'),'#/learn/hierarchy?stage=challenge');
    assert.equal(h.$('[data-course-next]').hidden,false);
    assert.equal(h.$('[data-course-stage="practice"]').getAttribute('aria-pressed'),'true','Passing does not advance the learner automatically.');
    assert.equal(h.w.location.hash,'#/learn/hierarchy');assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('failed feedback selects a visible component without changing work, and visual choices pass through the inline check',()=>{
  const h=createHost();
  try{
    h.chooseComponent('button');h.check();
    assert.equal(h.$('[data-course-feedback]').dataset.passed,'false');
    assert.equal(h.container.querySelectorAll('[data-course-fix]').length,1,'Pip offers one concrete next adjustment.');
    assert.equal(h.$('[data-course-fix]').dataset.courseFix,'titleSize');
    assert.equal(h.$('.course-result-details').open,false,'The complete checklist is available without overwhelming the next action.');
    const failedDraft=h.saved();
    h.click('[data-course-fix="titleSize"]');
    assert.equal(h.$('[data-course-preview] .course-exercise-preview').dataset.mode,'edit');
    assert.equal(h.$('[data-component-choice="heading"]').getAttribute('aria-pressed'),'true');
    assert.equal(h.$('[data-component-panel="heading"]').hidden,false);
    assert.ok(h.$('[data-course-preview] [data-course-selected="titleSize"]'),'Show me identifies the heading in the canvas.');
    assert.equal(h.saved(),failedDraft,'Guidance cannot change the draft, record another attempt, or award evidence.');
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,true);
    h.preset('titleSize',32);h.preset('bodySize',16);
    assert.equal(h.progress().lessons.hierarchy.practice.draft.titleSize,32);
    assert.equal(h.progress().lessons.hierarchy.practice.draft.bodySize,16);
    assert.equal(h.$('[data-course-feedback]').hidden,true,'A visual edit clears the obsolete result.');
    h.checkInline();
    assert.equal(h.$('[data-course-fix]').dataset.courseFix,'primaryStyle','The next check now targets the remaining action style.');
    const buttonDraft=h.saved();h.click('[data-course-fix="primaryStyle"]');
    assert.equal(h.$('[data-component-choice="button"]').getAttribute('aria-pressed'),'true');
    assert.equal(h.$('[data-component-panel="button"]').hidden,false);
    assert.equal(h.saved(),buttonDraft);
    h.preset('primaryStyle','solid');
    assert.equal(h.progress().lessons.hierarchy.practice.draft.primaryStyle,'solid');
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,true,'A valid design still needs Check with Pip.');
    h.checkInline();
    const progress=h.progress(),lesson=progress.lessons.hierarchy;
    assert.equal(h.$('[data-course-feedback]').dataset.passed,'true');
    assert.equal(lesson.practice.passed,true);assert.equal(lesson.practice.attempts,3);
    assert.equal(lesson.challenge.passed,false);assert.equal(lesson.completedAt,null);
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,false);
    assert.equal(h.$('[data-course-next]').getAttribute('href'),'#/learn/hierarchy?stage=challenge');
    assert.equal(h.w.location.hash,'#/learn/hierarchy','The successful check unlocks the challenge without navigating automatically.');
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('evidence guidance enters Try it without fabricating failure or retry, which require completed interactions',()=>{
  const h=createHost({lessonId:'states',controlTimers:true});
  try{
    h.set('inlineError',true);h.set('preserveInput',true);h.set('recovery',true);h.checkInline();
    const stage=()=>h.progress().lessons.states.practice;
    assert.equal(h.$('[data-course-fix]').dataset.courseFix,'testedFailure');
    assert.equal(stage().evidence.testedFailure,false);assert.equal(stage().evidence.testedRetry,false);
    const beforeGuidance=h.saved();h.click('[data-course-fix="testedFailure"]');
    assert.equal(h.$('[data-course-preview] .course-exercise-preview').dataset.mode,'try');
    assert.equal(h.$('[data-component-choice="form"]').getAttribute('aria-pressed'),'true');
    assert.equal(h.$('[data-course-preview] .ce-test-tools').hidden,false);
    assert.equal(h.saved(),beforeGuidance,'Opening the form test cannot record evidence or another attempt.');
    assert.equal(h.$('[data-course-preview] .ce-form').dataset.state,'idle');
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,true);
    h.input('[data-course-preview] input[name="name"]','Ari Sample');
    h.input('[data-course-preview] input[name="email"]','ari@example.com');
    const failure=[...h.container.querySelectorAll('[data-course-preview] .ce-test-actions button')].find(button=>button.textContent==='Test failure');
    assert.ok(failure);const beforeFailureTeaching=h.$('.course-pip-coach-message').textContent;failure.click();
    assert.equal(h.$('[data-course-preview] .ce-form').dataset.state,'pending');
    assert.equal(stage().evidence.testedFailure,false,'Starting a request is not a completed failure test.');
    assert.equal(h.$('.course-pip-coach-message').textContent,beforeFailureTeaching);
    h.timersNow();
    assert.equal(h.$('[data-course-preview] .ce-form').dataset.state,'error');
    assert.equal(stage().evidence.testedFailure,true);assert.equal(stage().evidence.testedRetry,false);
    assert.notEqual(h.$('.course-pip-coach-message').textContent,beforeFailureTeaching,'Pip reacts after the actual failure evidence exists.');
    h.checkInline();assert.equal(h.$('[data-course-fix]').dataset.courseFix,'testedRetry');
    h.clickMode('edit');
    const beforeRetryGuidance=h.saved();h.click('[data-course-fix="testedRetry"]');
    assert.equal(h.$('[data-course-preview] .course-exercise-preview').dataset.mode,'try');
    assert.equal(h.saved(),beforeRetryGuidance,'Retry guidance preserves the earned failure but cannot earn a retry.');
    assert.equal(stage().evidence.testedRetry,false);assert.equal(stage().passed,false);
    assert.equal(h.$('[data-course-preview] input[name="name"]').value,'Ari Sample');
    assert.equal(h.$('[data-course-preview] input[name="email"]').value,'ari@example.com');
    const beforeRetryTeaching=h.$('.course-pip-coach-message').textContent;h.click('[data-course-preview] .ce-retry');
    assert.equal(h.$('[data-course-preview] .ce-form').dataset.state,'pending');
    assert.equal(stage().evidence.testedRetry,false);
    assert.equal(h.$('.course-pip-coach-message').textContent,beforeRetryTeaching);
    h.timersNow();
    assert.equal(h.$('[data-course-preview] .ce-form').dataset.state,'success');
    assert.equal(stage().evidence.testedRetry,true);assert.equal(stage().passed,false);
    assert.notEqual(h.$('.course-pip-coach-message').textContent,beforeRetryTeaching);
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,true);
    h.checkInline();
    assert.equal(stage().passed,true);assert.equal(stage().attempts,3);
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,false);
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('Before and Pip’s example keep the learner’s live DOM, entered form details, and unfinished design',async()=>{
  const h=createHost();
  try{
    h.set('titleSize',35);
    const learner=h.$('[data-course-preview] .course-exercise-preview'),form=h.$('[data-course-preview] .ce-form'),headingControl=h.control('titleSize');
    h.clickMode('try');
    const name=h.input('[data-course-preview] input[name="name"]','Ari Sample');
    const email=h.input('[data-course-preview] input[name="email"]','ari@example.com');
    h.example();await h.flush();
    assert.equal(h.$('[data-course-preview]').hidden,true);assert.equal(h.$('[data-course-comparison]').hidden,false);
    assert.notEqual(h.$('[data-course-comparison] .ce-form'),form);
    assert.equal(h.$('.course-pip-example').getAttribute('aria-pressed'),'true');
    assert.equal(h.$('[data-course-check]').disabled,true);h.check();
    assert.equal(h.$('[data-course-feedback]').hidden,true);assert.equal(h.$('[data-course-stage="challenge"]').disabled,true);
    const ids=[...h.container.querySelectorAll('[id]')].map(node=>node.id);
    assert.equal(new Set(ids).size,ids.length,'The comparison must not duplicate learner label targets.');
    const mobileView=h.$('[data-course-view-select]');assert.equal(mobileView.value,'example');
    mobileView.value='before';mobileView.dispatchEvent(new h.w.Event('change',{bubbles:true}));
    assert.equal(h.$('.course-pip-example').getAttribute('aria-pressed'),'false');
    assert.equal(h.$('[data-course-preview] .course-exercise-preview'),learner);
    h.click('[data-course-view="work"]');assert.equal(mobileView.value,'work');
    assert.equal(h.$('[data-course-preview]').hidden,false);assert.equal(h.$('[data-course-check]').disabled,false);
    assert.equal(h.$('[data-course-preview] .ce-form'),form);assert.equal(h.control('titleSize'),headingControl);
    assert.equal(h.$('[data-course-preview] input[name="name"]'),name);assert.equal(name.value,'Ari Sample');assert.equal(email.value,'ari@example.com');
    assert.equal(h.control('titleSize').value,'35');assert.equal(h.control('primaryStyle').value,'text');
    h.check();assert.equal(h.$('[data-course-feedback]').dataset.passed,'false','The passing comparison cannot complete the learner’s unfinished draft.');
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('Pip keeps hints during slider input and teaches after a committed edit or distinct selection',async()=>{
  const h=createHost();
  try{
    h.chooseComponent('heading');
    const message=h.$('.course-pip-message'),intro=message.textContent;
    h.hint();const firstHint=message.textContent;assert.notEqual(firstHint,intro);
    h.set('titleSize',28);await h.flush();assert.equal(message.textContent,firstHint);
    h.hint();h.hint();
    const finalHint=message.textContent;assert.notEqual(finalHint,firstHint);assert.equal(h.$('.course-pip-hint').disabled,true);
    const heading=h.set('titleSize',30);await h.flush();assert.equal(message.textContent,finalHint,'Dragging a slider does not announce every input tick.');
    heading.dispatchEvent(new h.w.Event('change',{bubbles:true}));await h.flush();
    const committed=message.textContent;assert.notEqual(committed,finalHint,'A settled change receives new contextual teaching.');
    assert.equal(h.$('.course-pip-coach-message').textContent,committed);
    const saved=h.saved();h.chooseComponent('text');await h.flush();
    assert.notEqual(message.textContent,committed);assert.equal(h.saved(),saved,'Selecting another component changes the teaching, not exercise progress.');
    h.check();assert.equal(h.$('[data-course-feedback]').dataset.passed,'false');const checkedExplanation=h.$('.course-pip-detail').textContent;
    h.set('primaryStyle','outline');await h.flush();
    assert.notEqual(h.$('.course-pip-detail').textContent,checkedExplanation,'Why? reflects the new edit even when the same concise next step still applies.');
    assert.equal(h.$('.course-pip-coach-message').textContent,message.textContent);
    assert.equal(h.$('[data-course-feedback]').hidden,true);assert.equal(h.$('.course-pip-hint').disabled,true);
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('edits and reset invalidate a prior pass while Undo restores the design without fabricating another pass',()=>{
  const h=createHost();
  try{
    meetHierarchyBrief(h);h.check();assert.equal(h.$('[data-course-stage="challenge"]').disabled,false);
    h.set('titleSize',20);
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,true);assert.equal(h.$('[data-course-next]').hidden,true);
    h.click('[data-course-undo]');assert.equal(h.control('titleSize').value,'32');
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,true,'Restoring a draft requires checking it again.');
    h.check();assert.equal(h.$('[data-course-feedback]').dataset.passed,'true');
    h.click('[data-course-reset]');
    assert.equal(h.control('titleSize').value,'20');assert.equal(h.control('primaryStyle').value,'text');
    assert.equal(h.$('[data-course-next]').hidden,true);assert.equal(h.$('[data-course-stage="challenge"]').disabled,true);
    h.click('[data-course-undo]');assert.equal(h.control('titleSize').value,'32');assert.equal(h.control('primaryStyle').value,'solid');
    assert.equal(h.$('[data-course-next]').hidden,true);h.check();assert.equal(h.$('[data-course-feedback]').dataset.passed,'true');
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('history and feedback use the active Pip announcement or the paused-tip status fallback',()=>{
  const h=createHost({mobile:true}),status=h.$('[data-course-status]'),dockMessage=h.$('.course-pip-coach-message');
  const observer=new h.w.MutationObserver(()=>{});
  observer.observe(status,{childList:true,characterData:true,subtree:true});
  try{
    assert.equal(dockMessage.getAttribute('aria-live'),'polite');
    h.set('titleSize',32);h.click('[data-course-undo]');
    assert.match(dockMessage.textContent,/Previous design restored/);
    assert.equal(observer.takeRecords().length,0,'Undo speaks through Pip without also updating the generic status.');
    h.set('titleSize',32);h.click('[data-course-reset]');
    assert.match(dockMessage.textContent,/^Exercise reset\./);
    assert.equal(observer.takeRecords().length,0,'Reset speaks through Pip without a competing status update.');
    h.checkInline();h.click('[data-course-fix="titleSize"]');
    assert.equal(h.d.activeElement,h.control('titleSize'));
    assert.equal(observer.takeRecords().length,0,'Feedback guidance uses Pip and focus instead of a duplicate status announcement.');
    h.click('button[data-course-panel="pip"]');h.click('.course-pip-tips');
    assert.equal(h.$('.course-pip-coach').hidden,true);assert.equal(dockMessage.getAttribute('aria-live'),'off');
    h.set('titleSize',32);h.click('[data-course-undo]');
    assert.match(status.textContent,/Last design change undone/);
    assert.ok(observer.takeRecords().length>0,'Undo remains announced when live tips are paused.');
    h.set('titleSize',32);h.click('[data-course-reset]');
    assert.match(status.textContent,/exercise is reset/);
    assert.ok(observer.takeRecords().length>0,'Reset retains its status fallback.');
    h.checkInline();h.click('[data-course-fix="titleSize"]');
    assert.match(status.textContent,/selected.*check again/);
    assert.ok(observer.takeRecords().length>0,'Feedback guidance retains its status fallback.');
    assert.equal(h.d.activeElement,h.control('titleSize'));assert.equal(dockMessage.getAttribute('aria-live'),'off');
    assert.deepEqual(h.errors,[]);
  }finally{observer.disconnect();h.close();}
});

test('local design drafts survive route remount and a fresh document while disposed controls cannot alter them',()=>{
  const h=createHost();let restored;
  try{
    const oldControl=h.set('titleSize',35),oldCheck=h.$('[data-course-check]');h.set('primaryStyle','outline');
    const saved=h.saved();assert.ok(saved);assert.match(h.$('[data-course-storage]').textContent,/Saved in this browser/);
    h.mount(null);h.mount('hierarchy');
    assert.equal(h.control('titleSize').value,'35');assert.equal(h.control('primaryStyle').value,'outline');
    oldControl.value='16';oldControl.dispatchEvent(new h.w.Event('input',{bubbles:true}));oldCheck.click();
    assert.equal(h.control('titleSize').value,'35');assert.equal(h.$('[data-course-feedback]').hidden,true);
    restored=createHost({saved});assert.equal(restored.control('titleSize').value,'35');assert.equal(restored.control('primaryStyle').value,'outline');
    assert.equal(restored.$('[data-course-stage="challenge"]').disabled,true,'A restored draft has no unearned check result.');
    assert.deepEqual(h.errors,[]);assert.deepEqual(restored.errors,[]);
  }finally{restored?.close();h.close();}
});

test('a challenge deep link falls back to practice and a lesson completes only after both actual checks',()=>{
  const h=createHost({stage:'challenge'});
  try{
    assert.equal(h.w.location.hash,'#/learn/hierarchy');assert.equal(h.$('[data-course-stage="practice"]').getAttribute('aria-pressed'),'true');
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,true);
    meetHierarchyBrief(h);h.check();
    h.mount(null);assert.equal(h.$('progress').value,0,'Guided success alone does not complete the lesson.');
    h.mount('hierarchy','challenge');
    assert.equal(h.$('[data-course-stage="challenge"]').getAttribute('aria-pressed'),'true');assert.equal(h.$('[data-course-next]').hidden,true);
    h.check();assert.equal(h.$('[data-course-feedback]').dataset.passed,'false');
    meetHierarchyBrief(h,{challenge:true});h.check();
    assert.equal(h.$('[data-course-feedback]').dataset.passed,'true');assert.equal(h.$('[data-course-next]').getAttribute('href'),'#/learn/spacing');
    assert.equal(h.$('[data-course-reflection]').hidden,false);
    h.mount(null);assert.equal(h.$('progress').value,1);
    const completed=h.$('.course-curriculum a[href="#/learn/hierarchy"]');assert.ok(completed.hasAttribute('data-complete'));
    assert.match(completed.textContent,/Completed independently/);
    h.mount('hierarchy');h.set('titleSize',20);h.mount(null);assert.equal(h.$('progress').value,0,'Editing the prerequisite invalidates the old completed lesson.');
    h.mount('hierarchy','challenge');assert.equal(h.w.location.hash,'#/learn/hierarchy');
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('unavailable storage keeps a truthful in-memory session across routes and warns only once',()=>{
  const h=createHost({storageFails:true});
  try{
    assert.match(h.$('[data-course-storage]').textContent,/Session only/);
    h.set('titleSize',34);h.set('primaryStyle','solid');
    h.mount(null);assert.match(h.$('[data-course-storage]').textContent,/storage unavailable/);
    h.mount('hierarchy');assert.equal(h.control('titleSize').value,'34');assert.equal(h.control('primaryStyle').value,'solid');
    assert.equal(h.notifications.filter(message=>/storage is unavailable/i.test(message)).length,1);
    h.check();assert.equal(h.$('[data-course-feedback]').dataset.passed,'true');
    assert.match(h.$('[data-course-storage]').textContent,/Session only/);
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('mobile panels open from the canvas, preserve the live editor, and return focus when hidden',()=>{
  const h=createHost({mobile:true,withVisualViewport:false});
  try{
    assert.equal(h.container.dataset.courseMobile,'true');assert.ok(h.d.documentElement.classList.contains('course-mobile-active'));
    assertPanel(h,'none');
    assert.equal(h.$('.course-mobile-actions').hidden,false);
    assert.equal(h.$('button[data-course-panel="edit"]').textContent,'Edit');
    assert.equal(h.$('button[data-course-panel="edit"]').getAttribute('aria-label'),'Edit components');
    assert.equal(h.$('button[data-course-panel="pip"]').textContent,'Pip');
    assert.equal(h.$('button[data-course-panel="pip"]').getAttribute('aria-label'),'Pip & task');
    assert.equal(h.$('[data-course-check-inline]').parentElement,h.$('.course-mobile-actions'));
    assert.equal(h.$('[data-course-check-inline]').textContent,'Check');
    assert.equal(h.container.style.getPropertyValue('--course-visual-height'),'800px','The workspace also works without visualViewport.');
    const preview=h.$('[data-course-preview] .course-exercise-preview'),form=h.$('.ce-form'),controls=h.$('[data-course-controls] .course-exercise-controls');
    const initial=h.saved();h.click('[data-course-preview] .ce-title');
    assertPanel(h,'edit');
    assert.equal(h.$('[data-component-choice="heading"]').getAttribute('aria-pressed'),'true');
    assert.equal(h.saved(),initial,'Selecting the heading does not edit or check the design.');
    const slider=h.control('titleSize');assert.equal(slider.closest('details'),null,'The primary numeric editor is a visible slider.');
    h.set('titleSize',35);const edited=h.saved();
    assert.equal(h.progress().lessons.hierarchy.practice.draft.titleSize,35);
    h.click('[data-course-panel-expand]');
    assert.equal(h.container.dataset.coursePanelExpanded,'true');assert.equal(h.$('[data-course-panel-expand]').getAttribute('aria-expanded'),'true');
    const pipTrigger=h.$('button[data-course-panel="pip"]');pipTrigger.focus();pipTrigger.click();
    assertPanel(h,'pip');assert.equal(h.container.dataset.coursePanelExpanded,'false');
    assert.equal(h.d.activeElement,h.$('.course-instruction'));
    h.d.activeElement.dispatchEvent(new h.w.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));
    assertPanel(h,'none');assert.equal(h.d.activeElement,pipTrigger);
    const editTrigger=h.$('button[data-course-panel="edit"]');editTrigger.focus();editTrigger.click();
    assertPanel(h,'edit');assert.equal(h.d.activeElement,editTrigger,'Opening Components leaves ordinary trigger focus intact.');
    h.click('button[data-course-panel="pip"]');h.click('.course-criteria > summary');h.click('.course-edit-jump');
    assertPanel(h,'edit');assert.equal(h.d.activeElement,slider,'Start editing focuses the primary slider without opening Quick choices.');
    h.click('[data-course-panel-close]');
    assertPanel(h,'none');assert.equal(h.d.activeElement,h.$('button[data-course-panel="edit"]'));
    assert.equal(h.$('[data-course-preview] .course-exercise-preview'),preview);assert.equal(h.$('.ce-form'),form);
    assert.equal(h.$('[data-course-controls] .course-exercise-controls'),controls);assert.equal(h.control('titleSize'),slider);
    assert.equal(h.saved(),edited,'Opening, resizing, and hiding panels preserve the existing draft and progress.');
    assert.deepEqual(h.scrollCalls,[],'Panel actions do not scroll the document to another section.');
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('mobile Check and Show me keep feedback and numeric editing inside the workspace',()=>{
  const h=createHost({mobile:true});
  try{
    const check=h.$('[data-course-check-inline]');h.checkInline();
    assertPanel(h,'review');
    assert.equal(h.d.activeElement,h.$('[data-course-feedback]'));
    assert.equal(h.$('[data-course-feedback]').dataset.passed,'false');
    assert.equal(h.$('.course-result-details').open,false);
    const failed=h.saved();h.click('[data-course-fix="titleSize"]');
    assertPanel(h,'edit');
    assert.equal(h.d.activeElement,h.control('titleSize'),'Numeric guidance focuses the actual range, without opening numeric presets.');
    assert.equal(h.control('titleSize').closest('[hidden]'),null);
    assert.equal(h.$('[data-component-panel="heading"] .cc-quick-choices').open,false);
    assert.equal(h.saved(),failed,'Show me does not edit the model, add an attempt, or complete a criterion.');
    h.set('titleSize',32);h.preset('primaryStyle','solid');h.checkInline();
    assertPanel(h,'review');assert.equal(h.d.activeElement,h.$('[data-course-feedback]'));
    assert.equal(h.$('[data-course-feedback]').dataset.passed,'true');
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,false);
    assert.equal(h.$('[data-course-next]').hidden,false);assert.equal(h.$('[data-course-next]').getAttribute('href'),'#/learn/hierarchy?stage=challenge');
    const passed=h.saved();h.click('[data-course-panel-close]');
    assertPanel(h,'none');assert.equal(h.d.activeElement,check,'Hiding a check result returns to its Check trigger.');
    assert.equal(h.saved(),passed);
    h.checkInline();
    h.$('[data-course-feedback]').dispatchEvent(new h.w.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));
    assertPanel(h,'none');assert.equal(h.d.activeElement,check);
    assert.deepEqual(h.scrollCalls,[],'Checking and following feedback do not jump to the old page-level review or editor.');
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('mobile Pip shortcuts reveal help and controls without editing work or dismissing the active panel',()=>{
  const h=createHost({mobile:true});
  try{
    h.set('titleSize',27);h.chooseComponent('text');
    const saved=h.saved(),slider=h.control('bodySize'),ask=h.$('.course-pip-ask'),quick=h.$('.course-pip-quick');
    const action=h.$('.course-pip-coach-action'),task=h.$('[data-pip-quick="task"]');
    assertPanel(h,'edit');assert.equal(ask.getAttribute('aria-label'),'Ask Pip');
    assert.equal(quick.hidden,true);assert.equal(ask.getAttribute('aria-expanded'),'false');
    ask.focus();ask.click();
    assert.equal(quick.hidden,false);assert.equal(ask.getAttribute('aria-expanded'),'true');
    assert.equal(h.saved(),saved,'Tapping Pip only opens help; it cannot consume a hint or change evidence.');
    task.focus();
    const escape=new h.w.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true});task.dispatchEvent(escape);
    assert.equal(escape.defaultPrevented,true);assert.equal(quick.hidden,true);assertPanel(h,'edit');
    assert.equal(h.d.activeElement,ask,'Closing the quick row returns to the visible Pip button.');
    assert.equal(h.saved(),saved);
    assert.equal(action.hidden,false);assert.equal(action.textContent,'Show me');assert.match(action.getAttribute('aria-label'),/show/i);
    action.focus();action.click();
    assertPanel(h,'edit');assert.equal(h.d.activeElement,slider);
    assert.equal(slider.closest('[hidden]'),null);assert.equal(h.saved(),saved,'Show me reveals the real control without changing its value.');
    ask.click();task.focus();task.click();
    assert.equal(quick.hidden,true);assertPanel(h,'pip');assert.equal(h.d.activeElement,h.$('.course-criteria > summary'));
    assert.equal(h.$('.course-criteria').open,true,'The Task shortcut reveals its otherwise optional details.');
    assert.equal(h.saved(),saved,'Opening the brief cannot check, assist, or complete the exercise.');
    assert.deepEqual(h.scrollCalls,[]);assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('a quick hint consumes one help request and keeps focus clear of its collapsed row',()=>{
  const h=createHost({mobile:true});
  try{
    h.set('titleSize',27);
    const before=h.progress().lessons.hierarchy.practice,ask=h.$('.course-pip-ask'),hint=h.$('[data-pip-quick="hint"]');
    ask.focus();ask.click();hint.focus();hint.click();
    assert.equal(h.$('.course-pip-quick').hidden,true);assert.equal(h.d.activeElement,ask);assertPanel(h,'edit');
    assert.deepEqual(h.progress().lessons.hierarchy.practice,{...before,hintsUsed:before.hintsUsed+1});
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,true);assert.equal(h.$('[data-course-feedback]').hidden,true);
    const message=h.$('.course-pip-coach-message').textContent;
    assert.equal(h.$('.course-pip-message').textContent,message);
    assert.ok(message.length>0);assert.equal(h.$('.course-pip-explanation').open,false);
    const saved=h.saved();ask.click();ask.click();
    assert.equal(h.$('.course-pip-quick').hidden,true);assert.equal(h.saved(),saved,'Opening and closing Pip cannot request another hint.');
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('Pip’s compact Check action waits for My work and preserves the same form through comparison',()=>{
  const h=createHost({mobile:true});
  try{
    h.clickMode('try');
    const name=h.input('[data-course-preview] input[name="name"]','Ari Sample');
    const email=h.input('[data-course-preview] input[name="email"]','ari@example.com');
    h.clickMode('edit');meetHierarchyBrief(h);
    const before=h.progress().lessons.hierarchy.practice,form=h.$('[data-course-preview] .ce-form'),slider=h.control('titleSize');
    const action=h.$('.course-pip-coach-action'),ask=h.$('.course-pip-ask'),example=h.$('[data-pip-quick="example"]');
    assert.equal(action.hidden,false);assert.equal(action.textContent,'Check');
    assert.equal(before.passed,false);assert.equal(before.attempts,0,'Guidance does not evaluate a ready design automatically.');
    ask.focus();ask.click();example.focus();example.click();
    assert.equal(h.container.dataset.courseDisplay,'example');assertPanel(h,'none');
    assert.equal(h.$('.course-pip-quick').hidden,true);assert.equal(h.d.activeElement,ask);
    assert.equal(example.getAttribute('aria-pressed'),'true');assert.equal(action.hidden,true);
    assert.equal(h.$('.course-pip-next-action').hidden,true);assert.equal(h.$('[data-course-check-inline]').disabled,true);
    assert.deepEqual(h.progress().lessons.hierarchy.practice,{...before,hintsUsed:before.hintsUsed+1});
    const comparing=h.saved();action.click();h.checkInline();
    assert.equal(h.saved(),comparing);assert.equal(h.container.dataset.courseDisplay,'example','A hidden prior Check cannot return to or evaluate the learner draft.');
    const view=h.$('[data-course-view-select]');view.value='before';view.dispatchEvent(new h.w.Event('change',{bubbles:true}));
    assert.equal(action.hidden,true);assert.equal(h.$('[data-course-check-inline]').disabled,true);
    view.value='work';view.dispatchEvent(new h.w.Event('change',{bubbles:true}));
    assert.equal(action.hidden,false);assert.equal(action.textContent,'Check');assert.equal(h.saved(),comparing);
    assert.equal(h.$('[data-course-preview] .ce-form'),form);assert.equal(h.control('titleSize'),slider);
    assert.equal(h.$('[data-course-preview] input[name="name"]'),name);assert.equal(name.value,'Ari Sample');assert.equal(email.value,'ari@example.com');
    action.focus();action.click();
    assertPanel(h,'review');assert.equal(h.d.activeElement,h.$('[data-course-feedback]'));
    assert.equal(h.progress().lessons.hierarchy.practice.passed,true);assert.equal(h.progress().lessons.hierarchy.practice.attempts,1);
    assert.deepEqual(h.progress().lessons.hierarchy.practice.evidence,before.evidence);
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('focused workspace keeps the same owners, panel, form input, caret, and Undo across widths',()=>{
  const h=createHost();
  try{
    assert.equal(h.container.dataset.courseFocus,'true');assert.equal(h.container.dataset.courseMobile,'false');assertPanel(h,'edit');
    assert.equal(h.$('[data-course-panel-expand]').hidden,true);
    const editingBar=h.$('.course-preview-toolbar .ce-editing-bar'),device=h.$('.course-device'),tryButton=editingBar.querySelector('[data-mode="try"]');
    const check=h.$('[data-course-check-inline]'),meta=h.$('.course-lesson-meta'),history=h.$('[data-course-undo]').parentElement,footer=h.$('.course-footer');
    const chrome=[check,meta,history,footer,editingBar,device],positions=chrome.map(node=>({node,parent:node.parentNode,next:node.nextSibling}));
    const preview=h.$('[data-course-preview] .course-exercise-preview'),form=h.$('.ce-form'),controls=h.$('[data-course-controls] .course-exercise-controls');
    const canvasFooter=h.$('.course-canvas-footer'),header=h.$('.course-lesson-head'),toolbar=h.$('.course-preview-toolbar'),modeHelp=h.$('.ce-mode-help');
    assert.equal(check.parentElement,h.$('.course-mobile-actions'));assert.equal(meta.parentElement,h.$('[data-course-options]'));
    assert.equal(device.parentElement,h.$('.course-mobile-settings'));assert.equal(editingBar.parentElement,toolbar);
    h.preset('titleSize',32);h.clickMode('try');
    assertPanel(h,'none');
    const name=h.input('[data-course-preview] input[name="name"]','Ari Sample');
    const email=h.input('[data-course-preview] input[name="email"]','ari@example.com');
    name.focus();name.setSelectionRange(1,6);const saved=h.saved();
    h.resize({width:390});h.framesNow();
    assert.equal(h.container.dataset.courseMobile,'true');assertPanel(h,'none');
    for(const {node,parent,next} of positions){assert.equal(node.parentNode,parent);assert.equal(node.nextSibling,next);}
    assert.equal(h.$('.course-preview-toolbar .ce-mode-button[data-mode="try"]'),tryButton);
    assert.equal(h.d.activeElement,name);assert.equal(name.selectionStart,1);assert.equal(name.selectionEnd,6);
    assert.equal(h.saved(),saved);
    h.resize({width:1280});h.framesNow();
    assert.equal(h.container.dataset.courseMobile,'false');assert.equal(h.d.documentElement.classList.contains('course-mobile-active'),false);
    assert.equal(h.d.documentElement.classList.contains('course-focus-active'),true);assertPanel(h,'none');
    for(const {node,parent,next} of positions){assert.equal(node.parentNode,parent);assert.equal(node.nextSibling,next);}
    assert.equal(check.textContent,'Check');assert.equal(check.getAttribute('aria-label'),'Check with Pip');
    assert.equal(h.container.style.getPropertyValue('--course-visual-height'),'800px','Viewport containment also remains active at wide sizes.');
    assert.equal(h.$('[data-course-preview] .course-exercise-preview'),preview);assert.equal(h.$('.ce-form'),form);
    assert.equal(h.$('[data-course-controls] .course-exercise-controls'),controls);
    assert.equal(h.$('[data-component-choice="heading"]').getAttribute('aria-pressed'),'true');
    assert.equal(preview.dataset.mode,'try');assert.equal(h.d.activeElement,name);
    assert.equal(name.value,'Ari Sample');assert.equal(email.value,'ari@example.com');assert.equal(name.selectionStart,1);assert.equal(name.selectionEnd,6);
    assert.equal(h.saved(),saved);assert.equal(h.container.querySelectorAll('.course-mobile-actions').length,1);
    assert.equal(h.mediaListeners('(max-width: 740px)'),1);
    assert.equal(h.mediaListeners('(min-width: 1100px)'),1);
    h.click('button[data-course-panel="edit"]');assert.equal(h.$('[data-course-undo]').disabled,false);h.click('[data-course-undo]');
    assert.equal(h.control('titleSize').value,'20','The original edit remains in Undo history after both layout changes.');
    assert.equal(h.$('.ce-form'),form);assert.equal(name.value,'Ari Sample');assert.equal(email.value,'ari@example.com');
    h.click('button[data-course-panel="pip"]');assertPanel(h,'pip');
    assert.equal(h.$('.course-lesson-options').open,false);h.click('.course-lesson-options > summary');
    const deviceSelect=device.querySelector('select');deviceSelect.focus();const afterUndo=h.saved();
    h.resize({width:390});h.framesNow();
    assertPanel(h,'pip');assert.equal(h.d.activeElement,deviceSelect,'The existing panel and its focused device control survive resizing.');
    assert.equal(deviceSelect.closest('[hidden]'),null);assert.equal(h.saved(),afterUndo);
    h.resize({width:1000});h.framesNow();assertPanel(h,'pip');assert.equal(h.d.activeElement,deviceSelect);
    h.resize({width:1280});h.framesNow();assertPanel(h,'pip');assert.equal(h.d.activeElement,deviceSelect);
    for(const {node,parent,next} of positions){assert.equal(node.parentNode,parent);assert.equal(node.nextSibling,next);}
    h.destroy();
    assert.equal(check.parentElement,canvasFooter);assert.equal(history.parentElement,canvasFooter);assert.equal(check.previousElementSibling,history);
    assert.equal(meta.parentElement,header);assert.equal(footer.parentElement,h.container);
    assert.equal(editingBar.parentElement,preview);assert.equal(editingBar.nextElementSibling,modeHelp);assert.equal(device.parentElement,toolbar);
    assert.match(check.textContent,/Check with Pip/);assert.equal(check.getAttribute('aria-label'),null);
    assert.equal(editingBar.querySelector('[data-mode="try"]'),tryButton);assert.equal(editingBar.hidden,false);
    assert.equal(h.$('.course-mobile-settings'),null,'Cleanup restores the device control before removing its mobile wrapper.');
    assert.equal(h.d.documentElement.classList.contains('course-focus-active'),false);
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('compact short panels repair hidden canvas focus while preserving the same live work',()=>{
  const h=createHost({mobile:true,withVisualViewport:false});
  try{
    h.set('titleSize',35);h.clickMode('try');
    const name=h.input('[data-course-preview] input[name="name"]','Ari Sample');
    h.clickMode('edit');
    const canvas=h.$('.course-canvas'),preview=h.$('[data-course-preview] .course-exercise-preview'),form=h.$('.ce-form');
    const controls=h.$('[data-course-controls] .course-exercise-controls'),slider=h.control('titleSize'),view=h.$('[data-course-view-select]');
    const owners=[canvas,preview,form,controls,slider,view].map(node=>[node,node.parentNode]);
    const saved=h.saved(),properties=h.$('.course-properties'),expand=h.$('[data-course-panel-expand]');
    expand.click();assert.equal(expand.getAttribute('aria-expanded'),'true');view.focus();
    h.resize({height:360});h.framesNow();
    assert.equal(h.container.dataset.courseShort,'true');assertPanel(h,'edit');
    assert.equal(h.d.activeElement,properties,'The canvas loses focus when a short phone layout gives its space to the panel.');
    assert.equal(properties.tabIndex,-1);assert.equal(h.frames.size,0,'Focus repair does not schedule a layout loop.');
    assert.equal(expand.hidden,true,'The full-height panel does not offer a redundant expansion action.');
    h.resize({height:800});h.framesNow();
    assert.equal(expand.hidden,false);assert.equal(expand.getAttribute('aria-expanded'),'true');assert.equal(expand.textContent,'Less room');
    assert.equal(h.container.dataset.coursePanelExpanded,'true','Returning to ordinary mobile height preserves the expansion preference.');
    expand.focus();h.resize({height:360});h.framesNow();
    assert.equal(expand.hidden,true);assert.equal(h.d.activeElement,h.$('[data-course-panel-close]'),'Focus leaves Expand for Hide when a shorter viewport removes the control.');
    h.click('[data-course-panel-close]');assertPanel(h,'none');
    assert.equal(h.d.activeElement,h.$('button[data-course-panel="edit"]'));
    view.focus();assert.equal(h.d.activeElement,view,'Hide restores access to the same preview toolbar.');
    h.click('button[data-course-panel="edit"]');
    assertPanel(h,'edit');assert.equal(h.d.activeElement,properties,'Opening a panel at the existing short height also reconciles canvas focus.');
    const ask=h.$('.course-pip-ask');ask.focus();h.resize({height:350});h.framesNow();
    assert.equal(h.d.activeElement,ask,'A height change does not steal unrelated coach focus.');
    h.resize({width:1280});h.framesNow();
    const desktopView=h.$('[data-course-view="work"]');desktopView.focus();h.resize({height:320});h.framesNow();
    assert.equal(h.container.dataset.courseMobile,'false');assert.equal(h.container.dataset.courseShort,'true');assertPanel(h,'edit');
    assert.equal(h.d.activeElement,desktopView,'Short desktop layouts retain canvas focus.');
    h.resize({width:390});h.framesNow();
    assertPanel(h,'edit');assert.equal(h.d.activeElement,properties,'Entering the compact layout cannot restore focus to a now-hidden comparison control.');
    h.click('[data-course-panel-close]');h.clickMode('try');name.focus();name.setSelectionRange(1,6);
    h.resize({height:300});h.framesNow();
    assertPanel(h,'none');assert.equal(h.d.activeElement,name);assert.equal(name.selectionStart,1);assert.equal(name.selectionEnd,6);
    for(const [node,parent] of owners)assert.equal(node.parentNode,parent,'Short layout changes preserve every live owner.');
    assert.equal(h.$('.ce-form'),form);assert.equal(name.value,'Ari Sample');assert.equal(slider.value,'35');
    assert.equal(h.saved(),saved,'Resizing and showing or hiding the panel cannot edit, check, or award evidence.');
    assert.deepEqual(h.scrollCalls,[]);assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('mobile trial guidance and viewport events preserve evidence, focus, and lifecycle boundaries',()=>{
  const h=createHost({lessonId:'states',mobile:true});
  try{
    h.set('inlineError',true);h.set('preserveInput',true);h.set('recovery',true);h.checkInline();
    assertPanel(h,'review');
    const untested=h.saved();h.click('[data-course-fix="testedFailure"]');
    assertPanel(h,'none');
    assert.equal(h.$('[data-course-preview] .course-exercise-preview').dataset.mode,'try');
    assert.equal(h.d.activeElement.textContent,'Test failure');
    assert.equal(h.saved(),untested,'Try guidance cannot fabricate interaction evidence or reopen the editing sheet.');
    const name=h.input('[data-course-preview] input[name="name"]','Ari Sample');name.focus();name.setSelectionRange(2,5);
    h.framesNow();assert.equal(h.frames.size,0);
    const saved=h.saved(),initialHeight=h.container.style.getPropertyValue('--course-visual-height');
    h.resizeVisualViewport({height:360,offsetTop:20});h.resizeVisualViewport({height:350});h.resizeVisualViewport({offsetTop:26},'scroll');
    assert.equal(h.frames.size,1,'A burst of visual viewport events schedules one geometry update.');
    assert.equal(h.container.style.getPropertyValue('--course-visual-height'),initialHeight,'Measurement is batched until the next animation frame.');
    h.framesNow();
    assert.equal(h.container.style.getPropertyValue('--course-visual-height'),'350px');assert.equal(h.container.style.getPropertyValue('--course-visual-top'),'26px');
    assert.equal(h.container.dataset.courseMobile,'true');assert.equal(h.container.dataset.courseShort,'true');assertPanel(h,'none');
    assert.equal(h.d.activeElement,name);assert.equal(name.selectionStart,2);assert.equal(name.selectionEnd,5);
    assert.equal(h.saved(),saved,'A height change cannot complete phone, failure, or retry evidence.');
    h.resizeVisualViewport({height:175,offsetTop:80,scale:2});h.framesNow();
    assert.equal(h.container.style.getPropertyValue('--course-visual-height'),'350px');assert.equal(h.container.style.getPropertyValue('--course-visual-top'),'26px');
    assert.equal(h.d.activeElement,name);assert.equal(name.selectionStart,2);assert.equal(name.selectionEnd,5);
    h.resizeVisualViewport({height:760,offsetTop:0,scale:1});h.framesNow();
    assert.equal(h.container.style.getPropertyValue('--course-visual-height'),'760px');assert.equal(h.container.dataset.courseShort,'false');
    assert.equal(h.d.activeElement,name);assert.equal(name.selectionStart,2);assert.equal(name.selectionEnd,5);
    assert.equal(h.saved(),saved);assert.deepEqual(h.scrollCalls,[]);
    const staleCheck=h.$('[data-course-check-inline]');h.click('button[data-course-panel="pip"]');
    assert.ok(h.frames.size>0);h.destroy();
    assert.equal(h.frames.size,0);assert.equal(h.mediaListeners('(max-width: 740px)'),0);
    assert.equal(h.mediaListeners('(min-width: 1100px)'),0);
    assert.equal(h.container.style.getPropertyValue('--course-visual-height'),'');assert.equal(h.container.style.getPropertyValue('--course-visual-top'),'');
    assert.equal(h.container.dataset.courseMobile,undefined);assert.equal(h.container.dataset.coursePanel,undefined);
    assert.equal(h.container.dataset.courseFocus,undefined);assert.equal(h.d.documentElement.classList.contains('course-focus-active'),false);
    assert.equal(h.d.documentElement.classList.contains('course-mobile-active'),false);
    h.resizeVisualViewport({height:680});h.resize({width:1280});h.resize({width:390});staleCheck.click();
    assert.equal(h.frames.size,0,'Disposed media and viewport listeners cannot queue work.');assert.equal(h.saved(),saved);
    h.mount('states');assert.equal(h.mediaListeners('(max-width: 740px)'),1);
    assert.equal(h.container.querySelectorAll('.course-mobile-actions').length,1);assertPanel(h,'none');
    h.framesNow();h.resizeVisualViewport({height:700});assert.equal(h.frames.size,1);h.framesNow();
    assert.equal(h.container.style.getPropertyValue('--course-visual-height'),'700px');
    assert.equal(h.control('preserveInput').checked,true);assert.equal(h.progress().lessons.states.practice.passed,false);
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('focused layout belongs only to valid lessons and releases its viewport state on course home',()=>{
  const h=createHost({lessonId:null,withVisualViewport:true});
  try{
    assert.equal(h.container.dataset.courseFocus,undefined);assert.equal(h.d.documentElement.classList.contains('course-focus-active'),false);
    h.mount('hierarchy');assertPanel(h,'edit');
    assert.equal(h.container.dataset.courseFocus,'true');assert.equal(h.container.dataset.courseMobile,'false');
    assert.equal(h.container.querySelectorAll('.course-lesson-head').length,1);assert.equal(h.$('[data-course-panel-expand]').hidden,true);
    const preview=h.$('[data-course-preview] .course-exercise-preview'),saved=h.saved();h.framesNow();
    h.resizeVisualViewport({height:680,offsetTop:10});h.resizeVisualViewport({height:660});
    assert.equal(h.frames.size,1);h.framesNow();
    assert.equal(h.container.style.getPropertyValue('--course-visual-height'),'660px');assert.equal(h.container.style.getPropertyValue('--course-visual-top'),'10px');
    assert.equal(h.$('[data-course-preview] .course-exercise-preview'),preview);assert.equal(h.saved(),saved);
    h.mount(null);
    assert.ok(h.$('.course-home'));assert.equal(h.$('.course-lesson-head'),null);
    assert.equal(h.container.dataset.courseFocus,undefined);assert.equal(h.container.dataset.courseMobile,undefined);
    assert.equal(h.d.documentElement.classList.contains('course-focus-active'),false);assert.equal(h.d.documentElement.classList.contains('course-mobile-active'),false);
    assert.equal(h.container.style.getPropertyValue('--course-visual-height'),'');assert.equal(h.container.style.getPropertyValue('--course-visual-top'),'');
    assert.equal(h.mediaListeners('(max-width: 740px)'),0);assert.equal(h.mediaListeners('(min-width: 1100px)'),0);
    h.mount('unavailable-lesson');assert.ok(h.$('.course-home'));assert.equal(h.container.dataset.courseFocus,undefined);
    assert.equal(h.guideActive,false);assert.equal(h.d.documentElement.classList.contains('course-focus-active'),false);
    h.mount('spacing');assertPanel(h,'edit');h.resize({width:390});h.framesNow();
    assertPanel(h,'edit');assert.equal(h.container.dataset.courseMobile,'true','A width change keeps the panel the learner already had open.');
    h.mount(null);assert.equal(h.d.documentElement.classList.contains('course-focus-active'),false);assert.equal(h.d.documentElement.classList.contains('course-mobile-active'),false);
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('panel expansion survives resizing and Escape closes the guide without dismissing the workspace panel',()=>{
  const h=createHost({mobile:true});
  try{
    h.click('button[data-course-panel="edit"]');const expand=h.$('[data-course-panel-expand]');expand.focus();expand.click();
    assert.equal(h.container.dataset.coursePanelExpanded,'true');assertPanel(h,'edit');
    h.resize({width:1280});h.framesNow();
    assertPanel(h,'edit');assert.equal(expand.hidden,true);assert.equal(h.container.dataset.coursePanelExpanded,'false');
    assert.equal(h.d.activeElement,h.$('[data-course-panel-close]'),'Focus leaves the compact-only control when it becomes hidden.');
    h.resize({width:390});h.framesNow();
    assertPanel(h,'edit');assert.equal(expand.hidden,false);assert.equal(h.container.dataset.coursePanelExpanded,'true');
    const saved=h.saved(),guideButton=h.$('[data-course-guide]');guideButton.focus();assert.equal(h.replayGuide(),true);
    assert.equal(h.guideActive,true);assert.equal(h.container.dataset.courseGuideActive,'true');
    h.$('.course-guide-title').dispatchEvent(new h.w.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));
    assert.equal(h.guideActive,false);assert.equal(h.container.dataset.courseGuideActive,undefined);assertPanel(h,'edit');
    assert.equal(h.container.dataset.coursePanelExpanded,'true');assert.equal(h.d.activeElement,guideButton);
    assert.equal(h.saved(),saved,'Opening and closing onboarding cannot modify the design or its result.');
    const close=h.$('[data-course-panel-close]');close.focus();close.dispatchEvent(new h.w.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));
    assertPanel(h,'none');assert.equal(h.d.activeElement,h.$('button[data-course-panel="edit"]'));
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('automatic orientation uses the resolved stage and cannot complete or assist an exercise',async()=>{
  const h=createHost({stage:'challenge',dismissGuide:false});
  try{
    assert.equal(h.w.location.hash,'#/learn/hierarchy');assert.equal(h.guideActive,false);
    const initial=h.saved(),preview=h.$('[data-course-preview] .course-exercise-preview');await h.flush();
    const guide=h.$('dialog.course-guide');
    assert.equal(h.guideActive,true);assert.equal(guide.open,true);assert.equal(guide.dataset.courseGuide,'focus-v1:hierarchy:practice');
    assert.equal(guide.dataset.guideStep,'case');assert.equal(h.d.activeElement,h.$('.course-guide-title'));
    assert.equal(guide.getAttribute('aria-modal'),'true');assert.ok(h.d.getElementById(guide.getAttribute('aria-labelledby')));
    assert.match(h.$('.course-guide-body').textContent,/workshop/);
    assert.ok(h.$('.course-guide-body').textContent.includes(h.$('.course-task-goal').lastChild.textContent));
    assert.equal(h.$('.course-criteria').open,false,'The orientation states the goal while the full task remains optional.');
    const practiceCase=h.$('.course-guide-body').textContent;
    assert.equal(h.$('[data-guide-action="back"]').disabled,true);assert.equal(h.saved(),initial);
    for(const step of ['preview','components','try','check']){
      h.click('[data-guide-action="next"]');assert.equal(guide.dataset.guideStep,step);
      assert.equal(h.$('[data-course-preview] .course-exercise-preview'),preview);assert.equal(h.saved(),initial);
    }
    assert.equal(preview.dataset.mode,'edit','Explaining Try it does not run the exercise interaction.');
    h.click('[data-guide-action="next"]');
    assert.equal(h.guideActive,false);assertPanel(h,'edit');assert.equal(h.d.activeElement,h.control('titleSize'));
    assert.equal(h.saved(),initial,'Finishing orientation does not edit, evaluate, use a hint, or award evidence.');
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,true);
    h.mount('hierarchy');await h.flush();assert.equal(h.guideActive,false,'An already seen stage does not start another automatic guide.');
    meetHierarchyBrief(h);h.check();h.mount('hierarchy','challenge');const challengeInitial=h.saved();await h.flush();
    assert.equal(h.guideActive,true);assert.equal(h.$('dialog.course-guide').dataset.courseGuide,'focus-v1:hierarchy:challenge');
    assert.notEqual(h.$('.course-guide-body').textContent,practiceCase);assert.equal(h.saved(),challengeInitial);
    h.click('[data-guide-action="next"]');h.click('[data-guide-action="skip"]');
    assert.equal(h.guideActive,false);assert.equal(h.saved(),challengeInitial);
    const state=h.progress().lessons.hierarchy;
    assert.equal(state.practice.passed,true);assert.equal(state.challenge.passed,false);assert.equal(state.challenge.attempts,0);
    assert.equal(state.practice.hintsUsed,0);assert.equal(state.challenge.hintsUsed,0);
    assert.deepEqual(JSON.parse(h.guideSaved()).seen.sort(),['focus-v1:hierarchy:challenge','focus-v1:hierarchy:practice']);
    assert.deepEqual(h.scrollCalls,[]);assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('replaying the guide from a non-default slider restores its focus, selection, scroll, and unfinished design',()=>{
  const h=createHost();
  try{
    h.set('bodySize',17);const slider=h.control('bodySize');slider.focus();
    const properties=h.$('.course-properties'),previewHost=h.$('[data-course-preview]'),preview=h.$('[data-course-preview] .course-exercise-preview'),form=h.$('.ce-form');
    properties.scrollTop=120;previewHost.scrollTop=80;
    const before=h.saved(),message=h.$('.course-pip-coach-message').textContent;
    assert.equal(h.$('[data-component-choice="text"]').getAttribute('aria-pressed'),'true');
    assert.equal(h.replayGuide(),true);assert.equal(h.guideActive,true);assert.equal(h.d.activeElement,h.$('.course-guide-title'));
    for(let step=0;step<5;step++)h.click('[data-guide-action="next"]');
    assert.equal(h.guideActive,false);assertPanel(h,'edit');
    assert.equal(h.d.activeElement,slider,'Native dialog autofocus during onOpen must not replace the original control as the return target.');
    assert.equal(h.$('[data-component-choice="text"]').getAttribute('aria-pressed'),'true');assert.equal(slider.value,'17');
    assert.equal(h.$('[data-course-preview] .course-exercise-preview'),preview);assert.equal(h.$('.ce-form'),form);
    assert.equal(properties.scrollTop,120);assert.equal(previewHost.scrollTop,80);assert.deepEqual(h.scrollCalls,[]);
    assert.equal(h.saved(),before);assert.equal(h.$('.course-pip-coach-message').textContent,message);
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,true);assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('mobile comparison keeps the learner draft and form while preventing checks of Pip’s example',()=>{
  const h=createHost({mobile:true});
  try{
    h.click('[data-course-preview] .ce-title');h.set('titleSize',35);
    const preview=h.$('[data-course-preview] .course-exercise-preview'),form=h.$('.ce-form'),controls=h.$('[data-course-controls] .course-exercise-controls'),slider=h.control('titleSize'),editingBar=h.$('.course-preview-toolbar .ce-editing-bar');
    assert.ok(editingBar);assert.equal(editingBar.hidden,false);
    h.clickMode('try');assertPanel(h,'none');
    const name=h.input('[data-course-preview] input[name="name"]','Ari Sample');
    const email=h.input('[data-course-preview] input[name="email"]','ari@example.com');
    const draft=h.progress().lessons.hierarchy.practice.draft;
    h.click('button[data-course-panel="pip"]');h.example();
    assert.equal(h.container.dataset.courseDisplay,'example');assert.equal(editingBar.hidden,true,'The relocated learner modes stay hidden while comparing.');
    assert.equal(h.$('[data-course-preview]').hidden,true);assert.equal(h.$('[data-course-comparison]').hidden,false);
    assert.equal(h.$('[data-course-controls]').hidden,true);assert.equal(h.$('[data-course-check-inline]').disabled,true);
    h.checkInline();assert.equal(h.progress().lessons.hierarchy.practice.attempts,0);
    assert.equal(h.progress().lessons.hierarchy.practice.passed,false);assert.equal(h.progress().lessons.hierarchy.practice.hintsUsed,1);
    const view=h.$('[data-course-view-select]');assert.equal(view.value,'example');
    view.value='before';view.dispatchEvent(new h.w.Event('change',{bubbles:true}));
    assert.equal(h.container.dataset.courseDisplay,'before');assert.equal(editingBar.hidden,true);
    assert.equal(h.$('[data-course-check-inline]').disabled,true);assert.equal(h.$('[data-course-preview] .course-exercise-preview'),preview);
    const pipTrigger=h.$('button[data-course-panel="pip"]');pipTrigger.focus();h.resize({width:1280});h.framesNow();
    assert.equal(editingBar.parentElement,h.$('.course-preview-toolbar'));assert.equal(editingBar.hidden,true,'The relocated learner modes remain hidden in wide comparison views.');
    assert.equal(h.$('[data-course-preview]').hidden,true);
    assert.equal(h.d.activeElement,pipTrigger,'Persistent lesson actions retain focus instead of being replaced on wide layouts.');
    h.$('[data-course-view="before"]').focus();h.resize({width:1000});h.framesNow();
    assert.equal(h.d.activeElement,view,'Comparison uses the visible select below 1100 px, even above the compact breakpoint.');
    h.resize({width:390});h.framesNow();assert.equal(h.d.activeElement,view);
    h.resize({width:1000});h.framesNow();assert.equal(h.d.activeElement,view);
    h.resize({width:1100});h.framesNow();
    assert.equal(h.d.activeElement,h.$('[data-course-view="before"]'),'The exact 1100 px boundary maps focus to the visible comparison tab.');
    h.resize({width:390});h.framesNow();assert.equal(h.d.activeElement,view);
    view.value='work';view.dispatchEvent(new h.w.Event('change',{bubbles:true}));
    assert.equal(h.container.dataset.courseDisplay,'work');assert.equal(editingBar.hidden,false);
    assert.equal(h.$('[data-course-preview]').hidden,false);assert.equal(h.$('[data-course-check-inline]').disabled,false);
    assert.equal(h.$('[data-course-preview] .ce-form'),form);assert.equal(h.$('[data-course-controls] .course-exercise-controls'),controls);assert.equal(h.control('titleSize'),slider);
    assert.equal(preview.dataset.mode,'try');assert.equal(name.value,'Ari Sample');assert.equal(email.value,'ari@example.com');
    assert.deepEqual(h.progress().lessons.hierarchy.practice.draft,draft);
    h.click('button[data-course-panel="edit"]');assertPanel(h,'edit');assert.equal(preview.dataset.mode,'edit');
    assert.equal(slider.closest('[hidden]'),null);
    assert.equal(slider.value,'35');assert.equal(h.control('primaryStyle').value,'text');
    h.checkInline();assert.equal(h.$('[data-course-feedback]').dataset.passed,'false','The passing example cannot replace the learner’s incomplete draft.');
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,true);
    const ids=[...h.container.querySelectorAll('[id]')].map(node=>node.id);assert.equal(new Set(ids).size,ids.length);
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('replayed orientation describes the visible comparison without changing view, help counts, or proof',()=>{
  const h=createHost({mobile:true});try{
    for(const view of ['before','example']){
      const select=h.$('[data-course-view-select]');select.value=view;select.dispatchEvent(new h.w.Event('change',{bubbles:true}));
      const before=h.saved();assert.equal(h.replayGuide(),true);
      h.click('[data-guide-action=next]');
      assert.match(h.$('.course-guide-body').textContent,/read-only/);
      assert.equal(h.$('[data-course-comparison]').hidden,false);assert.equal(h.$('[data-course-preview]').hidden,true);
      h.click('[data-guide-action=next]');assert.match(h.$('.course-guide-body').textContent,/Return to My work/);assertPanel(h,'none');
      h.click('[data-guide-action=skip]');
      assert.equal(h.container.dataset.courseDisplay,view);assert.equal(h.saved(),before);
      assert.equal(h.$('[data-course-check-inline]').disabled,true);
    }
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('repeating completed recovery trials gives new context without recording another check',()=>{
  const h=createHost({lessonId:'states',controlTimers:true});try{
    for(const key of ['inlineError','preserveInput','recovery'])h.set(key,true);
    h.clickMode('try');
    const failure=[...h.container.querySelectorAll('.ce-test-actions button')].find(node=>node.textContent==='Test failure');
    failure.click();h.timersNow();h.click('.ce-retry');h.timersNow();h.check();
    assert.equal(h.progress().lessons.states.practice.passed,true);
    const saved=h.saved();h.clickMode('edit');h.clickMode('try');
    failure.click();const pending=h.$('.course-pip-coach-message').textContent;
    assert.doesNotMatch(h.$('.course-pip-detail').textContent,/failure test finished/);h.timersNow();
    assert.match(h.$('.course-pip-detail').textContent,/failure test finished/);
    assert.notEqual(h.$('.course-pip-coach-message').textContent,pending);
    assert.equal(h.saved(),saved,'Previously recorded proof and attempts remain unchanged.');
    h.click('.ce-retry');h.timersNow();
    assert.match(h.$('.course-pip-detail').textContent,/retry reached confirmation/);
    assert.equal(h.saved(),saved);assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});
