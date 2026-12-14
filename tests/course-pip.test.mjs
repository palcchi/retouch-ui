import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {mountCoursePip} from '../src/course-pip.js';

function createHost(options={}) {
  const dom=new JSDOM('<main><p id="retained">Lesson workspace</p></main>',{pretendToBeVisual:true});
  const {window}=dom,document=window.document,timers=new Map(),listeners=new Set(),examples=[],hints=[];
  let timerId=0;
  const media={matches:false,addEventListener(_,fn){listeners.add(fn);},removeEventListener(_,fn){listeners.delete(fn);}};
  window.matchMedia=()=>media;
  window.setTimeout=(fn,delay)=>{const id=++timerId;timers.set(id,{fn,delay});return id;};
  window.clearTimeout=id=>timers.delete(id);
  window.setInterval=()=>{throw Error('An instructor must not poll.');};
  window.requestAnimationFrame=()=>{throw Error('The instructor panel must remain stationary.');};
  const dock=document.createElement('div');document.querySelector('main').append(dock);
  const api=mountCoursePip(document.querySelector('main'),{
    lessonTitle:'Spacing and rhythm',message:'Compare the space between related controls.',
    onExample:active=>examples.push(active),onHint:()=>hints.push('requested'),dockHost:options.dock?dock:undefined,...options
  });
  const panel=document.querySelector('.course-pip'),face=panel.querySelector('.pip-face');
  const example=panel.querySelector('.course-pip-example'),hint=panel.querySelector('.course-pip-hint');
  return {window,document,api,panel,face,example,hint,dock,timers,listeners,examples,hints,
    async flush(){await Promise.resolve();await Promise.resolve();await Promise.resolve();},
    motion(value){media.matches=value;for(const fn of listeners)fn();},
    finish(){for(const [id,{fn}] of [...timers])if(timers.delete(id))fn();},
    dispose(){api.destroy();window.close();}
  };
}

test('course actions request examples and hints while their actual state remains host-controlled',async()=>{
  const h=createHost();
  try{
    await h.flush();
    assert.equal(h.panel.querySelector('h2').textContent,'Pip · your instructor');
    assert.equal(h.document.getElementById(h.panel.getAttribute('aria-labelledby')),h.panel.querySelector('h2'));
    assert.equal(h.panel.querySelector('.course-pip-message').getAttribute('role'),'status');
    assert.equal(h.face.getAttribute('aria-hidden'),'true','The heading already identifies the decorative avatar.');
    h.example.focus();h.example.click();await h.flush();
    assert.deepEqual(h.examples,[true]);assert.equal(h.example.getAttribute('aria-pressed'),'false');
    assert.equal(h.face.dataset.pipReaction,undefined,'Requesting an example does not report exercise success.');
    h.api.update({exampleActive:true});
    assert.equal(h.example.getAttribute('aria-pressed'),'true');assert.equal(h.document.activeElement,h.example);
    assert.equal(h.example.textContent,'Show an example','A toggle retains a stable accessible name.');
    h.example.click();assert.deepEqual(h.examples,[true,false]);
    h.hint.click();assert.deepEqual(h.hints,['requested']);
    h.api.update({hintLabel:'Review the last hint',hintDisabled:true});h.hint.click();
    assert.equal(h.hint.textContent,'Review the last hint');assert.equal(h.hint.disabled,true);assert.equal(h.hints.length,1);
    h.api.update({hintDisabled:false});h.hint.click();assert.equal(h.hints.length,2);
    assert.equal(h.document.querySelector('.course-pip'),h.panel,'Updates retain one mounted instructor.');
  }finally{h.dispose();}
});

test('the live coach preserves editing focus, has one speaking region, and can be paused and resumed',async()=>{
  const opened=[],actions=[],toggles=[];
  const h=createHost({dock:true,onOpen:()=>opened.push(true),onAction:value=>actions.push(value),onTipsChange:value=>toggles.push(value)});
  try{
    await h.flush();h.hint.focus();
    const coach=h.dock.querySelector('.course-pip-coach'),message=coach.querySelector('.course-pip-coach-message'),full=h.panel.querySelector('.course-pip-message');
    assert.equal(message.getAttribute('aria-live'),'polite');assert.equal(full.getAttribute('aria-live'),'off');
    h.api.update({message:'The heading is larger now.',action:{type:'select',key:'bodySize',label:'Select Text'}});
    assert.equal(h.document.activeElement,h.hint);assert.equal(actions.length,0);
    h.panel.querySelector('.course-pip-next-action').click();assert.equal(actions.length,1);
    coach.querySelector('button').click();assert.equal(opened.length,1);
    h.api.update({guideActive:true});assert.equal(message.getAttribute('aria-live'),'off');
    h.api.update({guideActive:false});assert.equal(message.getAttribute('aria-live'),'polite');
    h.panel.querySelector('.course-pip-tips').click();
    assert.equal(coach.hidden,true);assert.equal(h.api.tipsEnabled,false);assert.equal(full.getAttribute('aria-live'),'polite');
    h.panel.querySelector('.course-pip-tips').click();assert.equal(coach.hidden,false);assert.deepEqual(toggles,[false,true]);
    h.document.documentElement.dataset.motion='reduce';await h.flush();assert.equal(coach.dataset.motion,'reduce');
    h.api.destroy();assert.equal(coach.isConnected,false);assert.equal(h.listeners.size,0);assert.equal(h.timers.size,0);
  }finally{h.dispose();}
});

test('authored updates use text, preserve focus, and celebrate only when the course supplies the result',async()=>{
  const h=createHost();
  try{
    await h.flush();h.hint.focus();
    h.api.update({lessonTitle:'<img src=x onerror=alert(1)>',message:'<strong>Use a consistent gap.</strong>',hintLabel:'<b>Next hint</b>'});
    assert.equal(h.panel.querySelector('img,strong,b'),null);
    assert.equal(h.panel.querySelector('.course-pip-message').textContent,'<strong>Use a consistent gap.</strong>');
    assert.equal(h.document.activeElement,h.hint);await h.flush();assert.equal(h.face.dataset.pipReaction,undefined);
    h.api.update({message:'The spacing now matches the goal.',mood:'celebrate'});await h.flush();
    assert.equal(h.face.dataset.pipReaction,'celebrate');assert.equal(h.timers.size,1);
    h.finish();assert.equal(h.face.dataset.pipReaction,undefined);assert.equal(h.timers.size,0);
    h.api.update({mood:'celebrate'});h.api.update({lessonTitle:'Contrast',message:'Check the primary action.'});await h.flush();
    assert.equal(h.face.dataset.pipReaction,undefined,'A new lesson supersedes a queued old celebration.');
    assert.equal(h.timers.size,0);
  }finally{h.dispose();}
});

test('system and host reduced motion cancel animation work while retaining static result feedback',async()=>{
  const h=createHost();
  try{
    await h.flush();h.api.update({mood:'speaking'});await h.flush();assert.equal(h.timers.size,1);
    h.motion(true);assert.equal(h.face.dataset.pipActive,'false');assert.equal(h.timers.size,0);
    h.api.update({message:'The target is met.',mood:'celebrate'});await h.flush();
    assert.equal(h.face.dataset.pipReaction,'celebrate');assert.equal(h.timers.size,0);
    h.motion(false);assert.equal(h.face.dataset.pipActive,'true');assert.equal(h.face.dataset.pipReaction,undefined);
    h.api.update({mood:'speaking'});await h.flush();assert.equal(h.timers.size,1);
    h.document.documentElement.dataset.motion='reduce';await h.flush();
    assert.equal(h.panel.dataset.motion,'reduce');assert.equal(h.face.dataset.pipActive,'false');assert.equal(h.timers.size,0);
    delete h.document.documentElement.dataset.motion;await h.flush();
    assert.equal(h.panel.dataset.motion,undefined);assert.equal(h.face.dataset.pipActive,'true');assert.equal(h.timers.size,0);
  }finally{h.dispose();}
});

test('destroy releases reactions and listeners without removing lesson content or reviving on stale updates',async()=>{
  const h=createHost();
  try{
    await h.flush();h.api.update({mood:'celebrate'});await h.flush();assert.equal(h.timers.size,1);
    h.api.destroy();h.api.destroy();
    assert.equal(h.timers.size,0);assert.equal(h.listeners.size,0);assert.equal(h.panel.isConnected,false);
    assert.ok(h.document.querySelector('#retained'));h.example.click();h.hint.click();
    assert.equal(h.examples.length,0);assert.equal(h.hints.length,0);
    h.api.update({message:'Late response',mood:'celebrate'});await h.flush();assert.equal(h.timers.size,0);
    h.document.documentElement.dataset.motion='reduce';await h.flush();assert.equal(h.panel.dataset.motion,undefined);
  }finally{h.dispose();}
});

test('actions without a supplied implementation remain disabled',async()=>{
  const h=createHost({onExample:undefined,onHint:undefined});
  try{
    await h.flush();assert.equal(h.example.disabled,true);assert.equal(h.hint.disabled,true);
    h.api.update({hintDisabled:false});assert.equal(h.hint.disabled,true);
  }finally{h.dispose();}
});
