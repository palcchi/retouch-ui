import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {mountCourseExercise} from '../src/course-exercise.js';

const model={titleSize:32,bodySize:16,lineHeight:1.55,measure:48,padding:24,groupGap:8,sectionGap:24,ink:'#171717',primaryStyle:'solid',layout:'adaptive',buttonHeight:48,inlineError:true,preserveInput:true,recovery:true,motionStyle:'fade',duration:180,respectReduced:true,order:['intro','details','note','booking']};
const exercise={eyebrow:'A SMALL WORKSHOP',title:'Make a clear first impression.',description:'A practical session about typography, spacing, and the next useful action.',details:['Thursday · 10:00–11:00','Online · 12 places'],note:'Bring one interface you would like to improve.'};

function openExercise({focus=Object.keys(model),initial={},readOnly=false,systemReduced=false,compactEditing=false,lessonId='test',onSelection}={}){
  const dom=new JSDOM('<main><div id="preview"></div><div id="controls"></div></main>',{url:'https://retouch.example/learn',pretendToBeVisual:true});
  const window=dom.window,document=window.document,$=selector=>document.querySelector(selector),$$=selector=>[...document.querySelectorAll(selector)];
  let timerId=0,frameId=0,availableWidth=600;
  const timers=new Map(),frames=new Map(),observers=[],animations=[],changes=[],evidence=[],events=[],notices=[],selections=[],modes=[];
  window.setTimeout=(fn,delay=0)=>{const id=++timerId;timers.set(id,{fn,delay});return id;};
  window.clearTimeout=id=>timers.delete(id);
  window.requestAnimationFrame=fn=>{const id=++frameId;frames.set(id,fn);return id;};
  window.cancelAnimationFrame=id=>frames.delete(id);
  const listeners=new Set();
  const media={matches:systemReduced,addEventListener(_event,fn){listeners.add(fn);},removeEventListener(_event,fn){listeners.delete(fn);}};
  window.matchMedia=query=>query.includes('max-width: 740px')?{matches:compactEditing}:media;
  window.ResizeObserver=class{constructor(fn){this.callback=fn;this.disconnected=false;observers.push(this);}observe(){}disconnect(){this.disconnected=true;}};
  window.HTMLElement.prototype.scrollIntoView=function(){};
  window.HTMLElement.prototype.getBoundingClientRect=function(){
    const width=this.closest('[hidden]')?0:this.classList.contains('ce-viewport')?Math.min(availableWidth,parseFloat(this.style.width)||600):280;
    return {x:0,y:0,left:0,top:0,width,height:400,right:width,bottom:400};
  };
  window.HTMLElement.prototype.animate=function(keyframes,options){
    let resolve,reject;const finished=new Promise((yes,no)=>{resolve=yes;reject=no;});
    const animation={target:this,keyframes,options,finished,cancelled:false,finish(){resolve();},cancel(){this.cancelled=true;reject(new Error('cancelled'));}};
    animations.push(animation);return animation;
  };
  const api=mountCourseExercise($('#preview'),$('#controls'),{lesson:{id:lessonId,focus},exercise,model:{...model,...initial},readOnly,
    onChange(next){changes.push(next);events.push('change');},
    onEvidence(next){evidence.push(next);events.push('evidence');},
    onSelection(next){selections.push(next);onSelection?.(next);},
    onModeChange(next){modes.push({mode:next,rendered:$('.course-exercise-preview').dataset.mode,fieldsReadOnly:$$('.ce-field input').every(input=>input.readOnly)});},
    notify:text=>notices.push(text)});
  function framesNow(){const pending=[...frames.values()];frames.clear();pending.forEach(fn=>fn(0));}
  function timersNow(){const pending=[...timers.values()];timers.clear();pending.forEach(({fn})=>fn());}
  function change(key,value){const input=$('[data-model-key="'+key+'"]');if(input.type==='checkbox')input.checked=value;else input.value=value;input.dispatchEvent(new window.Event(input.type==='range'?'input':'change',{bubbles:true}));return input;}
  function button(name){return $$('button').find(node=>node.textContent===name || node.getAttribute('aria-label')===name);}
  return{dom,window,document,$,$$,api,changes,evidence,events,notices,selections,modes,animations,timers,frames,observers,media,listeners,framesNow,timersNow,change,button,
    width(next){availableWidth=next;observers.forEach(observer=>observer.callback());},
    reduced(next){media.matches=next;listeners.forEach(fn=>fn({matches:next}));},
    close(){api.destroy();window.close();}};
}
const microtasks=async()=>{await Promise.resolve();await Promise.resolve();};

test('button guidance after confirmation reveals the retained form only when the learner edits it',()=>{
  const e=openExercise();try{
    const name=e.$('input[name=name]'),email=e.$('input[name=email]'),form=e.$('.ce-form');
    name.value='Rani Sample';email.value='rani@example.com';
    e.button('Test failure').click();e.timersNow();e.button('Try again').click();e.timersNow();
    assert.equal(form.dataset.state,'success');const evidence=JSON.stringify(e.evidence);
    e.api.select('buttonHeight',{reveal:true,focus:true});
    assert.equal(e.document.activeElement,e.button('Edit details'),'Try mode points to the visible return action.');
    assert.equal(form.dataset.state,'success','Revealing a Try action does not run it.');
    e.api.setMode('edit');e.api.select('buttonHeight',{reveal:true,focus:true});
    const selected=e.$('[data-course-selected=buttonHeight]');
    assert.ok(selected);assert.equal(selected.closest('[hidden]'),null);assert.equal(selected.tagName,'BUTTON');
    assert.equal(form.dataset.state,'idle');assert.equal(e.$('.ce-form'),form);
    assert.equal(name.value,'Rani Sample');assert.equal(email.value,'rani@example.com');
    assert.equal(e.document.activeElement,e.$('[data-model-key=buttonHeight]'));
    assert.equal(JSON.stringify(e.evidence),evidence);assert.equal(e.changes.length,0,'Revealing the design never edits settings or awards proof.');
  }finally{e.close();}
});

test('focused native controls edit one persistent specimen without losing draft or control focus',()=>{
  const e=openExercise({focus:['titleSize','bodySize','primaryStyle']});try{
    assert.deepEqual(e.$$('[data-model-key]').map(node=>node.dataset.modelKey),['titleSize','bodySize','primaryStyle']);
    const form=e.$('.ce-form'),name=e.$('input[name=name]'),title=e.$('.ce-title'),range=e.$('[data-model-key=titleSize]');
    name.value='Preserved learner draft';range.focus();e.change('titleSize','38');
    assert.equal(e.document.activeElement,range);assert.equal(e.$('.ce-form'),form);assert.equal(e.$('.ce-title'),title);assert.equal(name.value,'Preserved learner draft');
    assert.equal(e.changes.at(-1).titleSize,38);assert.equal(e.$('.ce-card').style.getPropertyValue('--ce-title-size'),'38px');
    e.api.update({model:{...e.changes.at(-1),bodySize:18},exercise:{...exercise,title:'A <strong>plain text</strong> title'}});
    assert.equal(e.$('.ce-title'),title);assert.equal(title.textContent,'A <strong>plain text</strong> title');assert.equal(title.querySelector('strong'),null);
    assert.equal(e.document.activeElement,range);assert.equal(name.value,'Preserved learner draft');assert.deepEqual(e.evidence,[]);
  }finally{e.close();}
});

test('failure and retry evidence follow actual request results and preserve newer input',()=>{
  const e=openExercise({focus:['inlineError','preserveInput','recovery']});try{
    const name=e.$('input[name=name]'),email=e.$('input[name=email]');
    name.value='Alex Morgan';email.value='first@example.com';e.button('Test failure').click();
    assert.equal(e.$('.ce-form').dataset.state,'pending');assert.deepEqual(e.evidence,[]);
    email.value='newer@example.com';email.dispatchEvent(new e.window.Event('input',{bubbles:true}));e.timersNow();
    assert.equal(e.$('.ce-form').dataset.state,'error');assert.equal(email.value,'newer@example.com');assert.equal(name.value,'Alex Morgan');
    assert.deepEqual(e.evidence,[{testedFailure:true}]);assert.equal(e.button('Try again').hidden,false);assert.match(e.$('.ce-form-feedback').textContent,/still here/);
    const retry=e.button('Try again');retry.focus();retry.click();assert.deepEqual(e.evidence,[{testedFailure:true}]);
    assert.equal(retry.hidden,false);assert.equal(e.document.activeElement,retry);assert.equal(retry.textContent,'Retrying…');e.timersNow();
    assert.deepEqual(e.evidence,[{testedFailure:true},{testedRetry:true}]);assert.equal(e.$('.ce-form').dataset.state,'success');assert.equal(e.$('.ce-confirmation').hidden,false);
    assert.equal(e.document.activeElement,e.$('.ce-confirmation h3'));
    e.api.update({model:{...model,titleSize:36}});assert.equal(e.$('.ce-form').dataset.state,'success');
    e.button('Edit details').click();assert.equal(email.value,'newer@example.com');assert.equal(e.document.activeElement,name);
  }finally{e.close();}
});

test('validation is not a completed failure test, and weak state choices visibly lose input without a retry',()=>{
  const e=openExercise({focus:['inlineError','preserveInput','recovery'],initial:{inlineError:false,preserveInput:false,recovery:false}});try{
    const name=e.$('input[name=name]'),email=e.$('input[name=email]');name.value='A';email.value='not-an-email';e.button('Test failure').click();
    assert.equal(name.value,'A');assert.equal(email.value,'not-an-email');assert.equal(name.getAttribute('aria-invalid'),'true');assert.equal(e.timers.size,0);assert.deepEqual(e.evidence,[]);
    name.value='Alex';email.value='alex@example.com';e.button('Test failure').click();e.timersNow();
    assert.equal(name.value,'');assert.equal(email.value,'');assert.equal(e.$('.ce-form-feedback').hidden,true);assert.equal(e.button('Try again').hidden,true);
    assert.equal(e.$('.ce-trial-message').textContent,'Something went wrong.');assert.deepEqual(e.evidence,[{testedFailure:true}]);
  }finally{e.close();}
});

test('any design change cancels pending evidence; teardown releases all owned work and listeners',async()=>{
  const e=openExercise();try{
    const priorControl=e.$('[data-model-key=titleSize]');e.button('Test failure').click();assert.equal(e.timers.size,1);
    e.change('titleSize','40');assert.equal(e.timers.size,0);e.timersNow();assert.deepEqual(e.evidence,[]);assert.equal(e.$('.ce-form').dataset.state,'idle');
    assert.equal(e.$('input[name=name]').value,'Alex Morgan');assert.equal(e.$('input[name=email]').value,'alex@example.com');
    e.api.replay();const interrupted=e.animations.at(-1);e.change('sectionGap','28');assert.equal(interrupted.cancelled,true);assert.equal(e.$('.ce-form').dataset.state,'idle');
    interrupted.finish();await microtasks();assert.deepEqual(e.evidence,[]);assert.match(e.$('.ce-trial-message').textContent,/current trial stopped/);
    e.api.replay();const pending=e.animations.at(-1);assert.ok(pending);e.api.destroy();
    assert.equal(pending.cancelled,true);assert.equal(e.frames.size,0);assert.equal(e.timers.size,0);assert.ok(e.observers.every(observer=>observer.disconnected));assert.equal(e.listeners.size,0);
    const count=e.changes.length;priorControl.value='40';priorControl.dispatchEvent(new e.window.Event('input',{bubbles:true}));assert.equal(e.changes.length,count);
    assert.equal(e.$('.course-exercise-preview'),null);assert.equal(e.$('.course-exercise-controls'),null);
  }finally{e.close();}
});

test('selection reveals only clipped targets, with nearest movement inside the canvas and sticky clearance',()=>{
  const e=openExercise({focus:['titleSize','bodySize','buttonHeight','padding']});try{
    const host=e.$('#preview');Object.defineProperties(host,{clientHeight:{value:240},scrollHeight:{value:1000},clientTop:{value:0}});
    host.getBoundingClientRect=()=>({top:100,height:240,width:320});
    const positions=[['.ce-card',0,900],['.ce-title',24,44],['.ce-description',180,44],['.ce-primary',850,44]];
    for(const [selector,top,height] of positions)e.$(selector).getBoundingClientRect=()=>({top:100+top-host.scrollTop,height,width:280});
    e.window.HTMLElement.prototype.scrollIntoView=function(){throw new Error('Do not scroll the document.');};
    e.document.documentElement.scrollTop=75;
    const body=e.$('[data-model-key=bodySize]');body.focus();assert.equal(host.scrollTop,0,'an already-visible target stays in place');assert.equal(e.document.activeElement,body);
    e.change('bodySize','18');assert.equal(host.scrollTop,0,'range input does not keep scrolling');
    e.$('[data-model-key=buttonHeight]').focus();assert.equal(host.scrollTop,666,'a target below the canvas moves only enough to expose its bottom edge');
    e.$('[data-model-key=padding]').focus();assert.equal(host.scrollTop,666,'an oversized selected card already covering the canvas stays in place');assert.equal(e.document.documentElement.scrollTop,75);
    e.$('.ce-title').click();assert.equal(host.scrollTop,12,'explicit specimen selection uses the same local reveal');
    const focused=e.document.activeElement;e.change('titleSize','36');assert.equal(e.document.activeElement,focused);assert.equal(host.scrollTop,12);
    const modeBar=e.$('.ce-editing-bar');modeBar.style.position='sticky';Object.defineProperty(modeBar,'offsetHeight',{value:50});
    host.scrollTop=120;
    body.focus();assert.equal(host.scrollTop,118,'revealed content stays below the visible mode controls');
    e.api.select('bodySize',{reveal:true});assert.equal(host.scrollTop,118,'repeating the selection has no extra movement');
    assert.equal(e.document.documentElement.scrollTop,75);assert.equal(e.document.activeElement,body);
  }finally{e.close();}
});

test('selection notifies the shell before measuring a canvas shortened by its context panel',()=>{
  let height=300;
  const e=openExercise({focus:['bodySize'],onSelection:()=>{height=180;}});try{
    const host=e.$('#preview');Object.defineProperties(host,{clientHeight:{get:()=>height},scrollHeight:{value:1000},clientTop:{value:0}});
    host.getBoundingClientRect=()=>({top:100,height,width:320});
    e.$('.ce-description').getBoundingClientRect=()=>({top:280-host.scrollTop,height:44,width:280});
    e.api.select('bodySize',{reveal:true});
    assert.equal(e.selections.at(-1).mode,'edit');assert.equal(host.scrollTop,56,'the target is revealed against the new 180px canvas');
    e.api.select('bodySize',{reveal:true});assert.equal(host.scrollTop,56);
  }finally{e.close();}
});

test('mode notifications describe actual rendered transitions and selections retain their current mode',()=>{
  const e=openExercise({focus:['inlineError','preserveInput','recovery','motionStyle','duration']});try{
    assert.deepEqual(e.modes,[],'mounting does not announce a transition');
    e.api.setMode('edit');e.api.setMode('not-a-mode');assert.deepEqual(e.modes,[]);
    const tryButton=e.$('.ce-mode-button[data-mode=try]');tryButton.click();e.api.setMode('try');
    e.api.select('recovery',{reveal:true,focus:true});assert.equal(e.selections.at(-1).mode,'try');
    e.button('Test failure').click();e.timersNow();assert.equal(e.modes.length,1,'request progress does not repeat the mode notification');
    e.api.setMode('edit');e.api.select('preserveInput');assert.equal(e.selections.at(-1).mode,'edit');
    e.api.update({model:{...model,titleSize:36}});assert.equal(e.modes.length,2);
    e.api.update({readOnly:true});e.api.setMode('edit');e.api.update({readOnly:true});
    e.api.update({readOnly:false});e.api.replay();e.api.replay();
    assert.deepEqual(e.modes.map(event=>event.mode),['try','edit','try','edit','try']);
    assert.ok(e.modes.every(event=>event.rendered===event.mode && event.fieldsReadOnly===(event.mode==='edit')),'callbacks run after form editability agrees with the mode');
    e.api.destroy();tryButton.click();e.api.setMode('edit');assert.equal(e.modes.length,5);
  }finally{e.close();}
});

test('Edit selects a real canvas button without submitting; Try preserves the form and enables its actual request',()=>{
  const e=openExercise({focus:['titleSize','bodySize','primaryStyle']});try{
    const root=e.$('.course-exercise-preview'),form=e.$('.ce-form'),name=e.$('input[name=name]'),email=e.$('input[name=email]'),submit=e.$('.ce-primary');
    assert.equal(root.dataset.mode,'edit');assert.equal(name.readOnly,true);assert.equal(name.tabIndex,-1);
    name.value='Canvas learner';email.value='canvas@example.com';submit.click();
    assert.equal(form.dataset.state,'idle');assert.equal(e.timers.size,0);
    assert.equal(submit.dataset.courseSelected,'primaryStyle');assert.equal(e.selections.at(-1).label,'Primary button');
    assert.equal(submit.getAttribute('aria-label'),'Edit primary button');assert.deepEqual(e.changes,[]);assert.deepEqual(e.evidence,[]);
    form.dispatchEvent(new e.window.Event('submit',{bubbles:true,cancelable:true}));assert.equal(e.timers.size,0);
    e.$('.ce-mode-button[data-mode=try]').click();
    assert.equal(root.dataset.mode,'try');assert.equal(name.readOnly,false);assert.equal(name.hasAttribute('tabindex'),false);
    assert.equal(submit.hasAttribute('aria-label'),false);assert.equal(e.$('[data-course-selected]'),null);
    submit.click();assert.equal(form.dataset.state,'pending');assert.equal(e.timers.size,1);
    e.api.setMode('edit');assert.equal(form.dataset.state,'pending','changing mode does not cancel a real request');
    e.api.setMode('try');e.timersNow();assert.equal(form.dataset.state,'error');assert.deepEqual(e.evidence,[{testedFailure:true}]);
    assert.equal(e.$('.ce-form'),form);assert.equal(e.$('input[name=name]'),name);assert.equal(name.value,'Canvas learner');assert.equal(email.value,'canvas@example.com');
    e.$('.ce-mode-button[data-mode=edit]').click();e.$('.ce-title').click();
    assert.equal(e.$('.ce-title').dataset.courseSelected,'titleSize');assert.equal(form.dataset.state,'error');assert.deepEqual(e.changes,[]);
  }finally{e.close();}
});

test('selection is lesson-scoped, public selection preserves Try, and helper focus does not run a test',()=>{
  const e=openExercise({focus:['inlineError','preserveInput','recovery']});try{
    const form=e.$('.ce-form'),name=e.$('input[name=name]');name.value='Keep this selection draft';
    e.$('.ce-title').click();assert.equal(e.selections.length,0,'unrelated heading is not an editor target');
    e.$('.ce-primary').click();assert.equal(form.dataset.courseSelected,'inlineError');assert.equal(form.dataset.state,'idle');
    e.api.setMode('try');e.api.select('recovery',{reveal:true,focus:true});
    assert.equal(e.$('.course-exercise-preview').dataset.mode,'try');assert.equal(e.document.activeElement,e.button('Test failure'));
    assert.equal(e.timers.size,0);assert.deepEqual(e.evidence,[]);assert.deepEqual(e.changes,[]);assert.equal(name.value,'Keep this selection draft');
    e.$('[data-model-key=preserveInput]').focus();assert.equal(e.$('.course-exercise-preview').dataset.mode,'edit','choosing an edit control makes its intent explicit');
    assert.equal(form.dataset.courseSelected,'preserveInput');assert.equal(form.dataset.state,'idle');assert.equal(name.value,'Keep this selection draft');
  }finally{e.close();}
});

test('canvas section handles reorder existing blocks through arrows and scoped drag without disturbing a draft',()=>{
  const e=openExercise({lessonId:'composition',focus:['order','sectionGap','primaryStyle'],initial:{order:['booking','intro','note','details']}});try{
    const form=e.$('.ce-form'),name=e.$('input[name=name]'),intro=e.$('[data-course-block=intro]'),booking=e.$('[data-course-block=booking]');
    name.value='A reordered draft';e.$('.ce-title').click();e.$('.ce-primary').click();
    assert.equal(e.selections.length,0,'only section handles select in the Sections lesson');assert.equal(form.dataset.state,'idle');
    const up=e.$('[data-canvas-block=intro] [data-canvas-move=up]');up.focus();up.click();
    assert.deepEqual(e.changes.at(-1).order,['intro','booking','note','details']);
    assert.equal(intro.dataset.courseSelected,'order');assert.equal(e.document.activeElement,e.$('[data-canvas-block=intro] [data-canvas-move=down]'));
    assert.equal(e.$('.ce-form'),form);assert.equal(name.value,'A reordered draft');
    const transfer={data:new Map(),setData(type,value){this.data.set(type,value);}};
    function drag(node,type,clientY=0){const event=new e.window.Event(type,{bubbles:true,cancelable:true});Object.defineProperties(event,{dataTransfer:{value:transfer},clientY:{value:clientY}});node.dispatchEvent(event);return event;}
    const grip=e.$('[data-canvas-drag=booking]');drag(grip,'dragstart');
    const note=e.$('[data-course-block=note]');assert.equal(drag(note,'dragover',300).defaultPrevented,true);assert.equal(note.dataset.drop,'after');
    drag(note,'drop',300);assert.deepEqual(e.changes.at(-1).order,['intro','note','booking','details']);
    assert.deepEqual(e.$$('.ce-card>[data-course-block]').map(node=>node.dataset.courseBlock),['intro','note','booking','details']);
    assert.equal(booking.dataset.courseSelected,'order');assert.equal(e.document.activeElement,e.$('[data-canvas-select=booking]'));
    assert.equal(e.changes.length,2);assert.equal(e.$('.ce-form'),form);assert.equal(name.value,'A reordered draft');assert.deepEqual(e.evidence,[]);
    const count=e.changes.length;drag(intro,'drop',0);assert.equal(e.changes.length,count,'unrelated external drops do not move sections');
    e.api.setMode('try');assert.ok(e.$$('.ce-section-tools').every(node=>node.hidden));assert.equal(grip.draggable,false);
    drag(grip,'dragstart');drag(intro,'drop',0);assert.equal(e.changes.length,count);
    e.api.setMode('edit');assert.ok(e.$$('.ce-section-tools').every(node=>!node.hidden));assert.equal(name.value,'A reordered draft');
  }finally{e.close();}
});

test('phone evidence is measured only for visible geometry and follows model-change invalidation',()=>{
  const e=openExercise({focus:['layout','padding','buttonHeight']});try{
    e.framesNow();assert.deepEqual(e.evidence,[]);
    e.$('#preview').hidden=true;e.api.setViewport('phone');e.framesNow();assert.deepEqual(e.evidence,[]);
    e.$('#preview').hidden=false;e.width(286);e.framesNow();assert.deepEqual(e.evidence,[{viewedPhone:true}]);assert.equal(e.$('.ce-size-label').textContent,'Phone · 286 px available');
    e.events.length=0;e.change('padding','20');assert.deepEqual(e.events,['change']);e.framesNow();assert.deepEqual(e.events,['change','evidence']);assert.deepEqual(e.evidence.at(-1),{viewedPhone:true});
    e.api.setViewport('desktop');e.framesNow();assert.equal(e.evidence.length,2);
  }finally{e.close();}
});

test('reordering uses the real existing DOM order and retains booking values and keyboard focus',()=>{
  const e=openExercise({focus:['order','sectionGap'],initial:{order:['booking','intro','note','details']}});try{
    const form=e.$('.ce-form'),name=e.$('input[name=name]');name.value='Order stays editable';
    const up=e.button('Move Introduction up');up.focus();up.click();
    assert.deepEqual(e.$$('.ce-card>[data-course-block]').map(node=>node.dataset.courseBlock),['intro','booking','note','details']);
    assert.deepEqual(e.$$('.ce-order-list>[data-order-block]').map(node=>node.dataset.orderBlock),['intro','booking','note','details']);
    assert.equal(e.$('.ce-form'),form);assert.equal(name.value,'Order stays editable');assert.equal(e.document.activeElement,e.button('Move Introduction down'));
    assert.equal(e.$('[data-course-block=intro]').dataset.courseSelected,'order','the moved panel section is selected on the canvas');
    const changed=e.changes.at(-1);assert.deepEqual(changed.order,['intro','booking','note','details']);
    e.button('Move Booking form down').click();assert.deepEqual(e.changes.at(-1).order,['intro','note','booking','details']);
    assert.equal(e.$('[data-course-block=booking]').dataset.courseSelected,'order');
    e.api.update({model:{...e.changes.at(-1),sectionGap:28}});
    assert.equal(e.$('[data-course-block=booking]').dataset.courseSelected,'order','ordinary model updates retain the selected section');
    const transfer={setData(){}};
    function drag(node,type){const event=new e.window.Event(type,{bubbles:true,cancelable:true});Object.defineProperties(event,{dataTransfer:{value:transfer},clientY:{value:0}});node.dispatchEvent(event);}
    const detailsGrip=e.$('.ce-order-list [data-order-block=details] .ce-order-grip'),introRow=e.$('.ce-order-list [data-order-block=intro]');
    drag(detailsGrip,'dragstart');drag(introRow,'dragover');drag(introRow,'drop');
    assert.deepEqual(e.changes.at(-1).order,['details','intro','note','booking']);
    assert.equal(e.$('[data-course-block=details]').dataset.courseSelected,'order','panel drag selects the moved block after the order commits');
    assert.equal(e.$('.ce-form'),form);assert.equal(name.value,'Order stays editable');assert.deepEqual(e.evidence,[]);
  }finally{e.close();}
});

test('motion evidence waits for playback completion and interrupted replays cannot earn stale evidence',async()=>{
  const e=openExercise({focus:['motionStyle','duration','respectReduced']});try{
    e.api.replay();assert.equal(e.animations.length,1);assert.equal(e.$('.ce-confirmation').hidden,false);assert.deepEqual(e.evidence,[]);
    const first=e.animations[0];e.api.replay();assert.equal(first.cancelled,true);first.finish();await microtasks();assert.deepEqual(e.evidence,[]);
    e.animations[1].finish();await microtasks();assert.deepEqual(e.evidence,[{playedMotion:true}]);
    e.api.update({model:{...model,titleSize:36}});assert.equal(e.$('.ce-confirmation').hidden,false);
    e.api.replay({reduced:true});assert.equal(e.animations.length,2);assert.deepEqual(e.evidence.at(-1),{testedReduced:true});
    e.change('respectReduced',false);e.change('motionStyle','bounce');e.api.replay({reduced:true});assert.equal(e.animations.length,3);assert.equal(e.evidence.length,2);
    assert.match(e.animations[2].keyframes[0].transform,/48px/);e.animations[2].finish();await microtasks();assert.deepEqual(e.evidence.at(-1),{testedReduced:true});
  }finally{e.close();}
});

test('actual OS reduced motion overrides the learner choice and cancels travel immediately',async()=>{
  const e=openExercise({focus:['motionStyle','duration','respectReduced'],initial:{motionStyle:'bounce',duration:1200,respectReduced:false},systemReduced:true});try{
    e.api.replay();assert.equal(e.animations.length,0);assert.deepEqual(e.evidence,[{playedMotion:true}]);assert.match(e.$('.ce-trial-message').textContent,/system requests reduced motion/);
    e.reduced(false);e.api.replay({reduced:true});assert.equal(e.animations.length,1);assert.equal(e.evidence.length,1);
    e.reduced(true);assert.equal(e.animations[0].cancelled,true);assert.deepEqual(e.evidence.at(-1),{testedReduced:true});assert.equal(e.$('.ce-confirmation').hidden,false);await microtasks();assert.equal(e.evidence.length,2);
  }finally{e.close();}
});

test('read-only comparisons allow inspecting the specimen but cannot edit models or earn evidence',()=>{
  const e=openExercise({readOnly:true});try{
    assert.ok(e.$$('[data-model-key]').every(node=>node.disabled));e.change('titleSize','40');assert.deepEqual(e.changes,[]);
    e.api.setViewport('phone');e.framesNow();e.button('Test failure').click();e.timersNow();e.button('Try again').click();e.timersNow();e.api.replay({reduced:true});
    assert.equal(e.$('.ce-confirmation').hidden,false);assert.deepEqual(e.evidence,[]);assert.equal(e.$('input[name=name]').value,'Alex Morgan');
    e.api.update({readOnly:false});assert.ok(e.$$('[data-model-key]').every(node=>!node.disabled));
  }finally{e.close();}
});
