import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM,VirtualConsole} from 'jsdom';
import {mountCourse} from '../src/course.js';
import {COURSE_PROGRESS_KEY} from '../src/course-state.js';

// These exercise the real host, controls, checks, and storage boundary together.
// They do not establish rendered layout, physical-device input, or screen-reader output.
function createHost({lessonId='hierarchy',stage='practice',saved,storageFails=false}={}) {
  const errors=[],notifications=[],console=new VirtualConsole();
  console.on('jsdomError',error=>errors.push(error.cause?.message||error.message));
  const dom=new JSDOM('<main id="course-host"></main>',{url:'https://retouch.example/#/learn',pretendToBeVisual:true,virtualConsole:console});
  const w=dom.window,d=w.document,container=d.querySelector('main'),frames=new Map(),queries=new Map();
  let frameId=0,api;
  w.requestAnimationFrame=callback=>{const id=++frameId;frames.set(id,callback);return id;};
  w.cancelAnimationFrame=id=>frames.delete(id);
  w.matchMedia=query=>{
    if(!queries.has(query)){
      const listeners=new Set();
      queries.set(query,{matches:query.includes('prefers-reduced-motion'),media:query,
        addEventListener(_,fn){listeners.add(fn);},removeEventListener(_,fn){listeners.delete(fn);}});
    }
    return queries.get(query);
  };
  w.ResizeObserver=class{observe(){}unobserve(){}disconnect(){}};
  w.Element.prototype.scrollIntoView=function(){};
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
  function set(key,value) {
    const input=control(key);
    if(input.type==='checkbox')input.checked=Boolean(value);else input.value=String(value);
    input.dispatchEvent(new w.Event(input.type==='range'?'input':'change',{bubbles:true}));
    return input;
  }
  function input(selector,value) {
    const field=$(selector);assert.ok(field);field.value=value;
    field.dispatchEvent(new w.Event('input',{bubbles:true}));return field;
  }
  mount(lessonId,stage);
  return {w,d,container,$,control,set,input,mount,errors,notifications,frames,
    click(selector){const button=$(selector);assert.ok(button,selector+' is present');button.click();return button;},
    check(){return this.click('[data-course-check]');},
    saved(){return w.localStorage.getItem(COURSE_PROGRESS_KEY);},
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

test('Before and Pip’s example keep the learner’s live DOM, entered form details, and unfinished design',async()=>{
  const h=createHost();
  try{
    h.set('titleSize',35);
    const learner=h.$('[data-course-preview] .course-exercise-preview'),form=h.$('[data-course-preview] .ce-form'),headingControl=h.control('titleSize');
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
    h.click('[data-course-view="before"]');
    assert.equal(h.$('.course-pip-example').getAttribute('aria-pressed'),'false');
    assert.equal(h.$('[data-course-preview] .course-exercise-preview'),learner);
    h.click('[data-course-view="work"]');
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
