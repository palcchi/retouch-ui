import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {mountCourseExercise} from '../src/course-exercise.js';

const model={titleSize:32,bodySize:16,lineHeight:1.55,measure:48,padding:24,groupGap:8,sectionGap:24,ink:'#171717',primaryStyle:'solid',layout:'adaptive',buttonHeight:48,inlineError:true,preserveInput:true,recovery:true,motionStyle:'fade',duration:180,respectReduced:true,order:['intro','details','note','booking']};
const exercise={eyebrow:'A SMALL WORKSHOP',title:'Make a clear first impression.',description:'A practical session about typography, spacing, and the next useful action.',details:['Thursday · 10:00–11:00','Online · 12 places'],note:'Bring one interface you would like to improve.'};

function openExercise({focus=Object.keys(model),initial={},readOnly=false,systemReduced=false,compactEditing=false}={}){
  const dom=new JSDOM('<main><div id="preview"></div><div id="controls"></div></main>',{url:'https://retouch.example/learn',pretendToBeVisual:true});
  const window=dom.window,document=window.document,$=selector=>document.querySelector(selector),$$=selector=>[...document.querySelectorAll(selector)];
  let timerId=0,frameId=0,availableWidth=600;
  const timers=new Map(),frames=new Map(),observers=[],animations=[],changes=[],evidence=[],events=[],notices=[];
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
  const api=mountCourseExercise($('#preview'),$('#controls'),{lesson:{id:'test',focus},exercise,model:{...model,...initial},readOnly,
    onChange(next){changes.push(next);events.push('change');},
    onEvidence(next){evidence.push(next);events.push('evidence');},notify:text=>notices.push(text)});
  function framesNow(){const pending=[...frames.values()];frames.clear();pending.forEach(fn=>fn(0));}
  function timersNow(){const pending=[...timers.values()];timers.clear();pending.forEach(({fn})=>fn());}
  function change(key,value){const input=$('[data-model-key="'+key+'"]');if(input.type==='checkbox')input.checked=value;else input.value=value;input.dispatchEvent(new window.Event(input.type==='range'?'input':'change',{bubbles:true}));return input;}
  function button(name){return $$('button').find(node=>node.textContent===name || node.getAttribute('aria-label')===name);}
  return{dom,window,document,$,$$,api,changes,evidence,events,notices,animations,timers,frames,observers,media,listeners,framesNow,timersNow,change,button,
    width(next){availableWidth=next;observers.forEach(observer=>observer.callback());},
    reduced(next){media.matches=next;listeners.forEach(fn=>fn({matches:next}));},
    close(){api.destroy();window.close();}};
}
const microtasks=async()=>{await Promise.resolve();await Promise.resolve();};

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

test('compact control focus reveals its specimen only inside the preview scrollport',()=>{
  const e=openExercise({focus:['titleSize','bodySize','buttonHeight','padding'],compactEditing:true});try{
    const host=e.$('#preview');Object.defineProperties(host,{clientHeight:{value:240},scrollHeight:{value:1000},clientTop:{value:0}});
    host.getBoundingClientRect=()=>({top:100,height:240,width:320});
    const positions=[['.ce-card',0],['.ce-title',24],['.ce-description',180],['.ce-primary',850]];
    for(const [selector,top] of positions)e.$(selector).getBoundingClientRect=()=>({top:100+top-host.scrollTop,height:44,width:280});
    e.window.HTMLElement.prototype.scrollIntoView=function(){throw new Error('Do not scroll the document.');};
    e.document.documentElement.scrollTop=75;
    const body=e.$('[data-model-key=bodySize]');body.focus();assert.equal(host.scrollTop,168);assert.equal(e.document.activeElement,body);
    e.change('bodySize','18');assert.equal(host.scrollTop,168,'range input does not keep scrolling');
    e.$('[data-model-key=buttonHeight]').focus();assert.equal(host.scrollTop,760,'bottom targets clamp to the scrollport end');
    e.$('[data-model-key=padding]').focus();assert.equal(host.scrollTop,0);assert.equal(e.document.documentElement.scrollTop,75);
    e.$('.ce-title').click();assert.equal(host.scrollTop,12,'explicit specimen selection uses the same local reveal');
    const focused=e.document.activeElement;e.change('titleSize','36');assert.equal(e.document.activeElement,focused);assert.equal(host.scrollTop,12);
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
    const changed=e.changes.at(-1);assert.deepEqual(changed.order,['intro','booking','note','details']);
    e.button('Move Booking form down').click();assert.deepEqual(e.changes.at(-1).order,['intro','note','booking','details']);assert.deepEqual(e.evidence,[]);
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
