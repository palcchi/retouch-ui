import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {pipMarkup,bindPip,reactPip} from '../src/playground-mascot.js';

function createPip({intersection=false}={}) {
  const dom=new JSDOM('<main><button id="guide" aria-label="Ask Pip">'+pipMarkup({mood:'idle'})+'</button><aside id="other">'+pipMarkup({mood:'happy'})+'</aside></main>',{pretendToBeVisual:true});
  const {window}=dom,document=window.document,timers=new Map(),listeners=new Set(),observed=new Set();
  let timerId=0,observer,visibility='visible';
  const media={matches:false,addEventListener(_,fn){listeners.add(fn);},removeEventListener(_,fn){listeners.delete(fn);}};
  Object.defineProperty(document,'visibilityState',{get:()=>visibility});
  window.matchMedia=()=>media;
  window.setTimeout=(fn,delay)=>{const id=++timerId;timers.set(id,{fn,delay});return id;};
  window.clearTimeout=id=>timers.delete(id);
  window.setInterval=()=>{throw new Error('No polling should be needed.');};
  window.requestAnimationFrame=()=>{throw new Error('Pip gaze must remain event-driven.');};
  if(intersection)window.IntersectionObserver=class{
    constructor(fn){observer=fn;}
    observe(face){observed.add(face);}
    unobserve(face){observed.delete(face);}
    disconnect(){observed.clear();}
  };
  const controller=new window.AbortController(),cleanup=bindPip(document,{signal:controller.signal});
  const $=selector=>document.querySelector(selector),face=$('#guide .pip-face'),other=$('#other .pip-face');
  face.getBoundingClientRect=()=>({left:0,top:0,width:44,height:44});
  return {dom,window,document,face,other,$,timers,media,listeners,observed,controller,cleanup,
    finish(){const pending=[...timers];for(const [id,{fn}] of pending){if(timers.delete(id))fn();}},
    motion(reduce){media.matches=reduce;for(const fn of listeners)fn();},
    visibility(value){visibility=value;document.dispatchEvent(new window.Event('visibilitychange'));},
    intersect(face,visible){observer([{target:face,isIntersecting:visible}]);},
    dispose(){cleanup();window.close();}
  };
}

test('Pip reacts within the requested bubble, replaces reactions, and settles without animation events',()=>{
  const host=createPip();
  try{
    host.$('#guide').focus();
    reactPip(host.$('#guide'),'speaking');
    assert.equal(host.face.dataset.pipReaction,'speaking');
    assert.equal(host.other.dataset.pipReaction,undefined);
    assert.equal(host.document.activeElement,host.$('#guide'));
    assert.equal(host.timers.size,1);
    const firstBeat=host.face.dataset.pipBeat;
    reactPip(host.$('#guide'),'celebrate');
    assert.equal(host.face.dataset.pipReaction,'celebrate');
    assert.notEqual(host.face.dataset.pipBeat,firstBeat);
    assert.equal(host.timers.size,1,'replacement cancels the earlier completion timer');
    host.finish();
    assert.equal(host.face.dataset.pipReaction,undefined);
    assert.equal(host.face.dataset.pipMood,'idle');
    assert.equal(host.other.dataset.pipMood,'happy');
    assert.equal(host.timers.size,0);
  }finally{host.dispose();}
});

test('live motion reduction cancels a reaction and gaze while retaining static feedback',async()=>{
  const host=createPip();
  try{
    host.document.dispatchEvent(new host.window.MouseEvent('pointermove',{bubbles:true,clientX:200,clientY:22}));
    assert.equal(host.face.style.getPropertyValue('--pip-look-x'),'2.64px');
    reactPip(host.face,'happy');
    host.motion(true);
    assert.equal(host.face.dataset.pipActive,'false');
    assert.equal(host.face.dataset.pipReaction,undefined);
    assert.equal(host.face.style.getPropertyValue('--pip-look-x'),'');
    assert.equal(host.timers.size,0);
    reactPip(host.face,'happy');
    assert.equal(host.face.dataset.pipReaction,'happy');
    assert.equal(host.timers.size,0,'static feedback must not schedule delayed animation work');
    host.motion(false);
    assert.equal(host.face.dataset.pipActive,'true');
    assert.equal(host.face.dataset.pipReaction,undefined,'restoring motion must not replay an old reaction');
    reactPip(host.face,'speaking');
    host.document.documentElement.dataset.motion='reduce';
    await Promise.resolve();
    assert.equal(host.face.dataset.pipActive,'false');
    assert.equal(host.timers.size,0);
    delete host.document.documentElement.dataset.motion;
    await Promise.resolve();
    assert.equal(host.face.dataset.pipActive,'true');
  }finally{host.dispose();}
});

test('hidden documents and offscreen faces stop reactions and resume only idle activity',()=>{
  const host=createPip({intersection:true});
  try{
    assert.equal(host.face.dataset.pipActive,'false');
    host.intersect(host.face,true);
    reactPip(host.face,'celebrate');
    assert.equal(host.timers.size,1);
    host.intersect(host.face,false);
    assert.equal(host.face.dataset.pipActive,'false');
    assert.equal(host.face.dataset.pipReaction,undefined);
    assert.equal(host.timers.size,0);
    host.intersect(host.face,true);
    assert.equal(host.face.dataset.pipActive,'true');
    reactPip(host.face,'speaking');
    host.visibility('hidden');
    assert.equal(host.face.dataset.pipActive,'false');
    assert.equal(host.timers.size,0);
    host.visibility('visible');
    assert.equal(host.face.dataset.pipActive,'true');
    assert.equal(host.face.dataset.pipReaction,undefined);
    assert.equal(host.timers.size,0);
  }finally{host.dispose();}
});

test('dynamic faces join observation, detached faces are released, and abort removes all work',async()=>{
  const host=createPip({intersection:true});
  try{
    host.$('main').insertAdjacentHTML('beforeend','<div id="new-bubble">'+pipMarkup({label:'Pip'})+'</div>');
    const added=host.$('#new-bubble .pip-face');
    reactPip(added,'speaking');
    await Promise.resolve();
    assert.equal(host.observed.has(added),true);
    assert.equal(host.timers.size,0,'newly mounted faces wait for their first visibility result');
    host.intersect(added,true);
    assert.equal(added.dataset.pipReaction,'speaking');
    assert.equal(host.timers.size,1);
    reactPip(added,'happy');
    assert.equal(host.timers.size,1);
    added.remove();
    await Promise.resolve();
    assert.equal(host.observed.has(added),false);
    assert.equal(added.dataset.pipActive,undefined);
    assert.equal(added.dataset.pipReaction,undefined);
    assert.equal(host.timers.size,0);
    host.intersect(host.face,true);
    reactPip(host.face,'happy');
    host.controller.abort();
    assert.equal(host.timers.size,0);
    assert.equal(host.listeners.size,0);
    assert.equal(host.observed.size,0);
    assert.equal(host.face.dataset.pipActive,undefined);
    reactPip(host.face,'celebrate');
    assert.equal(host.face.dataset.pipReaction,undefined);
    host.cleanup();host.cleanup();
  }finally{host.dispose();}
});

test('a focused or activated mascot responds without handling unrelated bubble controls',()=>{
  const host=createPip();
  try{
    host.$('#guide').focus();
    assert.equal(host.face.dataset.pipReaction,'curious');
    host.$('#guide').click();
    assert.equal(host.face.dataset.pipReaction,'happy');
    host.finish();
    host.$('#other').insertAdjacentHTML('beforeend','<button id="next">Next</button>');
    host.$('#next').click();
    assert.equal(host.face.dataset.pipReaction,undefined);
    assert.equal(host.other.dataset.pipReaction,undefined);
  }finally{host.dispose();}
});
