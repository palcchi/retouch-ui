import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM,VirtualConsole} from 'jsdom';
import {mountCourse} from '../src/course.js';
import {COURSE_PROGRESS_KEY} from '../src/course-state.js';

// These exercise the real host, controls, checks, and storage boundary together.
// They do not establish rendered layout, physical-device input, or screen-reader output.
function createHost({lessonId='hierarchy',stage='practice',saved,storageFails=false,controlTimers=false,mobile=false,withVisualViewport=mobile,height=800}={}) {
  const errors=[],notifications=[],console=new VirtualConsole();
  console.on('jsdomError',error=>errors.push(error.cause?.message||error.message));
  const dom=new JSDOM('<main id="course-host"></main>',{url:'https://retouch.example/#/learn',pretendToBeVisual:true,virtualConsole:console});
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
  w.Element.prototype.scrollIntoView=function(options){scrollCalls.push({node:this,options});};
  w.Element.prototype.animate=function(){return{finished:Promise.resolve(),cancel(){},finish(){},pause(){},play(){},playState:'finished'};};
  if(storageFails)Object.defineProperty(w,'localStorage',{value:{getItem:()=>null,setItem(){throw new Error('Storage is unavailable');},removeItem(){}},configurable:true});
  if(saved!==undefined)w.localStorage.setItem(COURSE_PROGRESS_KEY,saved);
  const $=selector=>container.querySelector(selector);
  function mount(id,nextStage='practice') {
    api?.destroy();
    const hash=id?'#/learn/'+id+(nextStage==='challenge'?'?stage=challenge':''):'#/learn';
    w.history.replaceState(null,'',hash);
    api=mountCourse(container,{lessonId:id,stage:nextStage,notify:message=>notifications.push(message)});
    return api;
  }
  function control(key) {
    const input=$('[data-course-controls] [data-model-key="'+key+'"]');
    assert.ok(input,'A real learner control exists for '+key);
    assert.ok(input.labels?.length||input.getAttribute('aria-label'),key+' has an accessible label');
    return input;
  }
  function openControls(){
    if(container.dataset.courseMobile==='true'&&container.dataset.coursePanel!=='edit')$('[data-course-panel="edit"]').click();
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
    check(){return this.click('[data-course-check]');},
    checkInline(){return this.click('[data-course-check-inline]');},
    saved(){return w.localStorage.getItem(COURSE_PROGRESS_KEY);},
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

function assertMobilePanel(h,panel){
  assert.equal(h.container.dataset.coursePanel,panel);
  for(const [name,selector] of [['edit','.course-properties'],['pip','.course-instruction'],['review','.course-review']]){
    assert.equal(h.$(selector).hidden,name!==panel,name+' visibility follows the selected bottom panel');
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
    assert.ok(failure);failure.click();
    assert.equal(h.$('[data-course-preview] .ce-form').dataset.state,'pending');
    assert.equal(stage().evidence.testedFailure,false,'Starting a request is not a completed failure test.');
    h.timersNow();
    assert.equal(h.$('[data-course-preview] .ce-form').dataset.state,'error');
    assert.equal(stage().evidence.testedFailure,true);assert.equal(stage().evidence.testedRetry,false);
    h.checkInline();assert.equal(h.$('[data-course-fix]').dataset.courseFix,'testedRetry');
    h.clickMode('edit');
    const beforeRetryGuidance=h.saved();h.click('[data-course-fix="testedRetry"]');
    assert.equal(h.$('[data-course-preview] .course-exercise-preview').dataset.mode,'try');
    assert.equal(h.saved(),beforeRetryGuidance,'Retry guidance preserves the earned failure but cannot earn a retry.');
    assert.equal(stage().evidence.testedRetry,false);assert.equal(stage().passed,false);
    assert.equal(h.$('[data-course-preview] input[name="name"]').value,'Ari Sample');
    assert.equal(h.$('[data-course-preview] input[name="email"]').value,'ari@example.com');
    h.click('[data-course-preview] .ce-retry');
    assert.equal(h.$('[data-course-preview] .ce-form').dataset.state,'pending');
    assert.equal(stage().evidence.testedRetry,false);
    h.timersNow();
    assert.equal(h.$('[data-course-preview] .ce-form').dataset.state,'success');
    assert.equal(stage().evidence.testedRetry,true);assert.equal(stage().passed,false);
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
    h.click('.course-pip-example');await h.flush();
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

test('Pip’s hints remain available in the instruction while the learner edits, including after the final hint',async()=>{
  const h=createHost();
  try{
    const message=h.$('.course-pip-message'),intro=message.textContent;
    h.click('.course-pip-hint');const firstHint=message.textContent;assert.notEqual(firstHint,intro);
    h.set('titleSize',28);await h.flush();assert.equal(message.textContent,firstHint);
    h.click('.course-pip-hint');h.click('.course-pip-hint');
    const finalHint=message.textContent;assert.notEqual(finalHint,firstHint);assert.equal(h.$('.course-pip-hint').disabled,true);
    h.set('bodySize',17);await h.flush();assert.equal(message.textContent,finalHint);
    h.check();assert.equal(h.$('[data-course-feedback]').dataset.passed,'false');
    h.set('primaryStyle','outline');await h.flush();assert.equal(message.textContent,finalHint,'Editing restores useful guidance rather than a stale check verdict.');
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
    assertMobilePanel(h,'none');
    assert.equal(h.$('.course-mobile-actions').hidden,false);
    assert.equal(h.$('[data-course-check-inline]').parentElement,h.$('.course-mobile-actions'));
    assert.equal(h.$('[data-course-check-inline]').textContent,'Check');
    assert.equal(h.container.style.getPropertyValue('--course-visual-height'),'800px','The workspace also works without visualViewport.');
    const preview=h.$('[data-course-preview] .course-exercise-preview'),form=h.$('.ce-form'),controls=h.$('[data-course-controls] .course-exercise-controls');
    const initial=h.saved();h.click('[data-course-preview] .ce-title');
    assertMobilePanel(h,'edit');
    assert.equal(h.$('[data-component-choice="heading"]').getAttribute('aria-pressed'),'true');
    assert.equal(h.saved(),initial,'Selecting the heading does not edit or check the design.');
    const slider=h.control('titleSize');assert.equal(slider.closest('details'),null,'The primary numeric editor is a visible slider.');
    h.set('titleSize',35);const edited=h.saved();
    assert.equal(h.progress().lessons.hierarchy.practice.draft.titleSize,35);
    h.click('[data-course-panel-expand]');
    assert.equal(h.container.dataset.coursePanelExpanded,'true');assert.equal(h.$('[data-course-panel-expand]').getAttribute('aria-expanded'),'true');
    const pipTrigger=h.$('button[data-course-panel="pip"]');pipTrigger.focus();pipTrigger.click();
    assertMobilePanel(h,'pip');assert.equal(h.container.dataset.coursePanelExpanded,'false');
    assert.equal(h.d.activeElement,h.$('.course-instruction'));
    h.d.activeElement.dispatchEvent(new h.w.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));
    assertMobilePanel(h,'none');assert.equal(h.d.activeElement,pipTrigger);
    const editTrigger=h.$('button[data-course-panel="edit"]');editTrigger.focus();editTrigger.click();
    assertMobilePanel(h,'edit');assert.equal(h.d.activeElement,editTrigger,'Opening Components leaves ordinary trigger focus intact.');
    h.click('button[data-course-panel="pip"]');h.click('.course-edit-jump');
    assertMobilePanel(h,'edit');assert.equal(h.d.activeElement,slider,'Start editing focuses the primary slider without opening Quick choices.');
    h.click('[data-course-panel-close]');
    assertMobilePanel(h,'none');assert.equal(h.d.activeElement,h.$('button[data-course-panel="edit"]'));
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
    assertMobilePanel(h,'review');
    assert.equal(h.d.activeElement,h.$('[data-course-feedback]'));
    assert.equal(h.$('[data-course-feedback]').dataset.passed,'false');
    assert.equal(h.$('.course-result-details').open,false);
    const failed=h.saved();h.click('[data-course-fix="titleSize"]');
    assertMobilePanel(h,'edit');
    assert.equal(h.d.activeElement,h.control('titleSize'),'Numeric guidance focuses the actual range, without opening numeric presets.');
    assert.equal(h.control('titleSize').closest('[hidden]'),null);
    assert.equal(h.$('[data-component-panel="heading"] .cc-quick-choices').open,false);
    assert.equal(h.saved(),failed,'Show me does not edit the model, add an attempt, or complete a criterion.');
    h.set('titleSize',32);h.preset('primaryStyle','solid');h.checkInline();
    assertMobilePanel(h,'review');assert.equal(h.d.activeElement,h.$('[data-course-feedback]'));
    assert.equal(h.$('[data-course-feedback]').dataset.passed,'true');
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,false);
    assert.equal(h.$('[data-course-next]').hidden,false);assert.equal(h.$('[data-course-next]').getAttribute('href'),'#/learn/hierarchy?stage=challenge');
    const passed=h.saved();h.click('[data-course-panel-close]');
    assertMobilePanel(h,'none');assert.equal(h.d.activeElement,check,'Hiding a check result returns to its Check trigger.');
    assert.equal(h.saved(),passed);
    h.checkInline();
    h.$('[data-course-feedback]').dispatchEvent(new h.w.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));
    assertMobilePanel(h,'none');assert.equal(h.d.activeElement,check);
    assert.deepEqual(h.scrollCalls,[],'Checking and following feedback do not jump to the old page-level review or editor.');
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('breakpoint changes restore desktop DOM positions while preserving selection, form input, caret, and Undo',()=>{
  const h=createHost();
  try{
    const editingBar=h.$('[data-course-preview] .ce-editing-bar'),device=h.$('.course-device'),tryButton=editingBar.querySelector('[data-mode="try"]');
    const movable=[h.$('[data-course-check-inline]'),h.$('.course-lesson-meta'),h.$('[data-course-undo]').parentElement,h.$('.course-footer'),editingBar,device];
    const positions=movable.map(node=>({node,parent:node.parentNode,next:node.nextSibling}));
    const checkLabel=movable[0].innerHTML,preview=h.$('[data-course-preview] .course-exercise-preview'),form=h.$('.ce-form'),controls=h.$('[data-course-controls] .course-exercise-controls');
    h.preset('titleSize',32);h.clickMode('try');
    const name=h.input('[data-course-preview] input[name="name"]','Ari Sample');
    const email=h.input('[data-course-preview] input[name="email"]','ari@example.com');
    name.focus();name.setSelectionRange(1,6);const saved=h.saved();
    h.resize({width:390});h.framesNow();
    assert.equal(h.container.dataset.courseMobile,'true');assertMobilePanel(h,'none');
    assert.equal(movable[0].parentElement,h.$('.course-mobile-actions'));
    assert.equal(h.$('.course-instruction').contains(movable[1]),true);assert.equal(h.$('.course-instruction').contains(movable[3]),true);
    assert.equal(h.$('.course-properties').contains(movable[2]),true);
    assert.equal(editingBar.parentElement,h.$('.course-preview-toolbar'));assert.equal(device.parentElement,h.$('.course-mobile-settings'));
    assert.equal(h.$('.course-preview-toolbar .ce-mode-button[data-mode="try"]'),tryButton,'The toolbar uses the original mode controls.');
    assert.equal(h.d.activeElement,name);assert.equal(name.selectionStart,1);assert.equal(name.selectionEnd,6);
    assert.equal(h.saved(),saved);
    h.resize({width:1280});h.framesNow();
    assert.equal(h.container.dataset.courseMobile,'false');assert.equal(h.d.documentElement.classList.contains('course-mobile-active'),false);
    for(const {node,parent,next} of positions){assert.equal(node.parentNode,parent);assert.equal(node.nextSibling,next);}
    assert.equal(movable[0].innerHTML,checkLabel);assert.equal(movable[0].getAttribute('aria-label'),null);
    for(const selector of ['.course-properties','.course-instruction','.course-review'])assert.equal(h.$(selector).hidden,false);
    assert.equal(h.$('[data-course-preview] .course-exercise-preview'),preview);assert.equal(h.$('.ce-form'),form);
    assert.equal(h.$('[data-course-controls] .course-exercise-controls'),controls);
    assert.equal(h.$('[data-component-choice="heading"]').getAttribute('aria-pressed'),'true');
    assert.equal(preview.dataset.mode,'try');assert.equal(h.d.activeElement,name);
    assert.equal(name.value,'Ari Sample');assert.equal(email.value,'ari@example.com');assert.equal(name.selectionStart,1);assert.equal(name.selectionEnd,6);
    assert.equal(h.saved(),saved);assert.equal(h.container.querySelectorAll('.course-mobile-actions').length,1);
    assert.equal(h.mediaListeners('(max-width: 740px)'),1);
    assert.equal(h.$('[data-course-undo]').disabled,false);h.click('[data-course-undo]');
    assert.equal(h.control('titleSize').value,'20','The original edit remains in Undo history after both layout changes.');
    assert.equal(h.$('.ce-form'),form);assert.equal(name.value,'Ari Sample');assert.equal(email.value,'ari@example.com');
    const deviceSelect=device.querySelector('select');deviceSelect.focus();const afterUndo=h.saved();
    h.resize({width:390});h.framesNow();
    assertMobilePanel(h,'pip');assert.equal(h.d.activeElement,deviceSelect,'Moving a focused preview-size control opens its destination panel.');
    assert.equal(deviceSelect.closest('[hidden]'),null);assert.equal(h.saved(),afterUndo);
    assert.equal(editingBar.parentElement,h.$('.course-preview-toolbar'));assert.equal(device.parentElement,h.$('.course-mobile-settings'));
    h.destroy();
    for(const {node,parent,next} of positions.slice(4)){assert.equal(node.parentNode,parent);assert.equal(node.nextSibling,next);}
    assert.equal(editingBar.querySelector('[data-mode="try"]'),tryButton);assert.equal(editingBar.hidden,false);
    assert.equal(h.$('.course-mobile-settings'),null,'Cleanup restores the device control before removing its mobile wrapper.');
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('mobile trial guidance and viewport events preserve evidence, focus, and lifecycle boundaries',()=>{
  const h=createHost({lessonId:'states',mobile:true});
  try{
    h.set('inlineError',true);h.set('preserveInput',true);h.set('recovery',true);h.checkInline();
    assertMobilePanel(h,'review');
    const untested=h.saved();h.click('[data-course-fix="testedFailure"]');
    assertMobilePanel(h,'none');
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
    assert.equal(h.container.dataset.courseMobile,'true');assert.equal(h.container.dataset.courseShort,'true');assertMobilePanel(h,'none');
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
    assert.equal(h.container.style.getPropertyValue('--course-visual-height'),'');assert.equal(h.container.style.getPropertyValue('--course-visual-top'),'');
    assert.equal(h.container.dataset.courseMobile,undefined);assert.equal(h.container.dataset.coursePanel,undefined);
    assert.equal(h.d.documentElement.classList.contains('course-mobile-active'),false);
    h.resizeVisualViewport({height:680});h.resize({width:1280});h.resize({width:390});staleCheck.click();
    assert.equal(h.frames.size,0,'Disposed media and viewport listeners cannot queue work.');assert.equal(h.saved(),saved);
    h.mount('states');assert.equal(h.mediaListeners('(max-width: 740px)'),1);
    assert.equal(h.container.querySelectorAll('.course-mobile-actions').length,1);assertMobilePanel(h,'none');
    h.framesNow();h.resizeVisualViewport({height:700});assert.equal(h.frames.size,1);h.framesNow();
    assert.equal(h.container.style.getPropertyValue('--course-visual-height'),'700px');
    assert.equal(h.control('preserveInput').checked,true);assert.equal(h.progress().lessons.states.practice.passed,false);
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('mobile comparison keeps the learner draft and form while preventing checks of Pip’s example',()=>{
  const h=createHost({mobile:true});
  try{
    h.click('[data-course-preview] .ce-title');h.set('titleSize',35);
    const preview=h.$('[data-course-preview] .course-exercise-preview'),form=h.$('.ce-form'),controls=h.$('[data-course-controls] .course-exercise-controls'),slider=h.control('titleSize'),editingBar=h.$('.course-preview-toolbar .ce-editing-bar');
    assert.ok(editingBar);assert.equal(editingBar.hidden,false);
    h.clickMode('try');assertMobilePanel(h,'none');
    const name=h.input('[data-course-preview] input[name="name"]','Ari Sample');
    const email=h.input('[data-course-preview] input[name="email"]','ari@example.com');
    const draft=h.progress().lessons.hierarchy.practice.draft;
    h.click('button[data-course-panel="pip"]');h.click('.course-pip-example');
    assert.equal(h.container.dataset.courseDisplay,'example');assert.equal(editingBar.hidden,true,'The relocated learner modes stay hidden while comparing.');
    assert.equal(h.$('[data-course-preview]').hidden,true);assert.equal(h.$('[data-course-comparison]').hidden,false);
    assert.equal(h.$('[data-course-controls]').hidden,true);assert.equal(h.$('[data-course-check-inline]').disabled,true);
    h.checkInline();assert.equal(h.progress().lessons.hierarchy.practice.attempts,0);
    assert.equal(h.progress().lessons.hierarchy.practice.passed,false);assert.equal(h.progress().lessons.hierarchy.practice.hintsUsed,1);
    const view=h.$('[data-course-view-select]');assert.equal(view.value,'example');
    view.value='before';view.dispatchEvent(new h.w.Event('change',{bubbles:true}));
    assert.equal(h.container.dataset.courseDisplay,'before');assert.equal(editingBar.hidden,true);
    assert.equal(h.$('[data-course-check-inline]').disabled,true);assert.equal(h.$('[data-course-preview] .course-exercise-preview'),preview);
    h.$('button[data-course-panel="pip"]').focus();h.resize({width:1280});h.framesNow();
    assert.equal(editingBar.parentElement,preview);assert.equal(editingBar.hidden,false,'Desktop restores the original hidden flag; the learner preview still hides its modes.');
    assert.equal(h.$('[data-course-preview]').hidden,true);
    assert.equal(h.d.activeElement,h.$('[data-course-view="before"]'),'Desktop focus returns to the visible comparison control instead of the hidden learner mode.');
    h.resize({width:390});h.framesNow();
    assert.equal(editingBar.parentElement,h.$('.course-preview-toolbar'));assert.equal(editingBar.hidden,true);
    assert.equal(h.d.activeElement,view,'Mobile focus follows the comparison control into its visible select.');
    view.focus();h.resize({width:1280});h.framesNow();
    assert.equal(h.d.activeElement,h.$('[data-course-view="before"]'),'A focused mobile comparison select maps back to the desktop tab.');
    h.resize({width:390});h.framesNow();assert.equal(h.d.activeElement,view);
    view.value='work';view.dispatchEvent(new h.w.Event('change',{bubbles:true}));
    assert.equal(h.container.dataset.courseDisplay,'work');assert.equal(editingBar.hidden,false);
    assert.equal(h.$('[data-course-preview]').hidden,false);assert.equal(h.$('[data-course-check-inline]').disabled,false);
    assert.equal(h.$('[data-course-preview] .ce-form'),form);assert.equal(h.$('[data-course-controls] .course-exercise-controls'),controls);assert.equal(h.control('titleSize'),slider);
    assert.equal(preview.dataset.mode,'try');assert.equal(name.value,'Ari Sample');assert.equal(email.value,'ari@example.com');
    assert.deepEqual(h.progress().lessons.hierarchy.practice.draft,draft);
    h.click('button[data-course-panel="edit"]');assertMobilePanel(h,'edit');assert.equal(preview.dataset.mode,'edit');
    assert.equal(slider.closest('[hidden]'),null);
    assert.equal(slider.value,'35');assert.equal(h.control('primaryStyle').value,'text');
    h.checkInline();assert.equal(h.$('[data-course-feedback]').dataset.passed,'false','The passing example cannot replace the learner’s incomplete draft.');
    assert.equal(h.$('[data-course-stage="challenge"]').disabled,true);
    const ids=[...h.container.querySelectorAll('[id]')].map(node=>node.id);assert.equal(new Set(ids).size,ids.length);
    assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});
