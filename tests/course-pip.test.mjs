import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {mountCoursePip} from '../src/course-pip.js';

function createHost(options={}) {
  const dom=new JSDOM('<main><p id="retained">Lesson workspace</p></main>',{pretendToBeVisual:true});
  const {window}=dom,document=window.document,timers=new Map(),listeners=new Set(),examples=[],hints=[],documentBindings=[];
  let timerId=0;
  const media={matches:false,addEventListener(_,fn){listeners.add(fn);},removeEventListener(_,fn){listeners.delete(fn);}};
  window.matchMedia=()=>media;
  window.setTimeout=(fn,delay)=>{const id=++timerId;timers.set(id,{fn,delay});return id;};
  window.clearTimeout=id=>timers.delete(id);
  window.setInterval=()=>{throw Error('An instructor must not poll.');};
  window.requestAnimationFrame=()=>{throw Error('The instructor panel must remain stationary.');};
  const listen=document.addEventListener.bind(document);
  document.addEventListener=(type,listener,options)=>{
    if(type==='click'||type==='keydown')documentBindings.push({type,signal:options?.signal});
    return listen(type,listener,options);
  };
  const dock=document.createElement('div');document.querySelector('main').append(dock);
  const api=mountCoursePip(document.querySelector('main'),{
    lessonTitle:'Spacing and rhythm',message:'Compare the space between related controls.',
    onExample:active=>examples.push(active),onHint:()=>hints.push('requested'),dockHost:options.dock?dock:undefined,...options
  });
  const panel=document.querySelector('.course-pip'),face=panel.querySelector('.pip-face');
  const example=panel.querySelector('.course-pip-example'),hint=panel.querySelector('.course-pip-hint');
  return {window,document,api,panel,face,example,hint,dock,timers,listeners,examples,hints,documentBindings,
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
    coach.querySelector('.course-pip-ask').click();assert.equal(opened.length,0);
    coach.querySelector('[data-pip-quick="task"]').click();assert.equal(opened.length,1);
    h.api.update({guideActive:true});assert.equal(message.getAttribute('aria-live'),'off');
    h.api.update({guideActive:false});assert.equal(message.getAttribute('aria-live'),'polite');
    h.panel.querySelector('.course-pip-tips').click();
    assert.equal(coach.hidden,true);assert.equal(h.api.tipsEnabled,false);assert.equal(full.getAttribute('aria-live'),'polite');
    h.panel.querySelector('.course-pip-tips').click();assert.equal(coach.hidden,false);assert.deepEqual(toggles,[false,true]);
    h.document.documentElement.dataset.motion='reduce';await h.flush();assert.equal(coach.dataset.motion,'reduce');
    h.api.destroy();assert.equal(coach.isConnected,false);assert.equal(h.listeners.size,0);assert.equal(h.timers.size,0);
  }finally{h.dispose();}
});

test('Ask Pip delegates shortcuts, closes them accessibly, and preserves a callback’s selected-control focus',async()=>{
  let target;
  const opened=[],h=createHost({dock:true,onOpen:()=>{opened.push(true);target.focus();}});
  try{
    target=h.document.createElement('input');target.type='range';target.setAttribute('aria-label','Heading size');h.document.querySelector('main').append(target);
    await h.flush();
    const coach=h.dock.querySelector('.course-pip-coach'),ask=coach.querySelector('.course-pip-ask'),quick=coach.querySelector('.course-pip-quick');
    const hint=quick.querySelector('[data-pip-quick="hint"]'),example=quick.querySelector('[data-pip-quick="example"]'),task=quick.querySelector('[data-pip-quick="task"]');
    assert.equal(ask.getAttribute('aria-label'),'Ask Pip');assert.equal(h.document.getElementById(ask.getAttribute('aria-controls')),quick);
    assert.equal(quick.hidden,true);assert.equal(ask.getAttribute('aria-expanded'),'false');
    ask.focus();ask.click();
    assert.equal(quick.hidden,false);assert.equal(ask.getAttribute('aria-expanded'),'true');assert.equal(h.document.activeElement,ask);
    assert.deepEqual(h.hints,[]);assert.deepEqual(h.examples,[]);assert.deepEqual(opened,[],'Greeting Pip requests no course action.');
    hint.focus();hint.click();
    assert.deepEqual(h.hints,['requested']);assert.equal(quick.hidden,true);assert.equal(h.document.activeElement,ask);
    ask.click();example.focus();example.click();
    assert.deepEqual(h.examples,[true]);assert.equal(example.getAttribute('aria-pressed'),'false','The course, not the shortcut, owns comparison state.');
    assert.equal(quick.hidden,true);assert.equal(h.document.activeElement,ask);
    h.api.update({exampleActive:true});assert.equal(example.getAttribute('aria-pressed'),'true');
    ask.click();example.focus();example.click();assert.deepEqual(h.examples,[true,false]);
    ask.click();task.focus();task.click();
    assert.deepEqual(opened,[true]);assert.equal(quick.hidden,true);assert.equal(h.document.activeElement,target,'A task callback’s focus must win over returning to Pip.');

    let escaped=0;h.document.querySelector('main').addEventListener('keydown',()=>escaped++);
    ask.focus();ask.click();hint.focus();
    const escape=new h.window.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true});hint.dispatchEvent(escape);
    assert.equal(escape.defaultPrevented,true);assert.equal(escaped,0,'Escape must not close the underlying mobile workspace.');
    assert.equal(quick.hidden,true);assert.equal(h.document.activeElement,ask);
    ask.click();target.focus();assert.equal(quick.hidden,false,'Focus may move during a pointer gesture, so the dock must not collapse yet.');
    target.click();assert.equal(quick.hidden,true,'An outside click dismisses shortcuts after reaching its target.');
    assert.equal(h.document.activeElement,target);
  }finally{h.dispose();}
});

test('outside pointer targets receive their click before shortcuts collapse, and outside Escape preserves focus',async()=>{
  const h=createHost({dock:true});
  try{
    await h.flush();
    const ask=h.dock.querySelector('.course-pip-ask'),quick=h.dock.querySelector('.course-pip-quick');
    const hide=h.document.createElement('button');hide.textContent='Hide panel';h.document.querySelector('main').append(hide);
    const clicked=[];
    hide.addEventListener('click',()=>clicked.push({hidden:quick.hidden,focus:h.document.activeElement}));
    ask.focus();ask.click();hide.focus();
    assert.equal(quick.hidden,false,'Pointerdown focus cannot shrink the dock and move Hide out from under the pointer.');
    hide.click();
    assert.deepEqual(clicked,[{hidden:false,focus:hide}],'The external action runs while its original layout is intact.');
    assert.equal(quick.hidden,true);assert.equal(h.document.activeElement,hide);
    let escaped=0;hide.addEventListener('keydown',()=>escaped++);
    ask.focus();ask.click();hide.focus();
    const escape=new h.window.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true});hide.dispatchEvent(escape);
    assert.equal(escape.defaultPrevented,true);assert.equal(escaped,0,'Closing shortcuts consumes Escape before the underlying panel can handle it.');
    assert.equal(quick.hidden,true);assert.equal(h.document.activeElement,hide,'An outside control keeps keyboard focus.');
    assert.deepEqual(h.documentBindings.map(binding=>binding.type).sort(),['click','keydown']);
    assert.ok(h.documentBindings.every(binding=>binding.signal&&!binding.signal.aborted));
    ask.click();h.api.destroy();
    assert.ok(h.documentBindings.every(binding=>binding.signal.aborted),'Document dismissal listeners are released with their instructor.');
    hide.click();assert.equal(quick.hidden,false,'A stale outside click cannot update a removed instructor.');
    const afterDestroy=new h.window.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true});hide.dispatchEvent(afterDestroy);
    assert.equal(afterDestroy.defaultPrevented,false);assert.equal(escaped,1);
  }finally{h.dispose();}
});

test('compact instructions retain full context behind Why and repeated updates do not reannounce text',async()=>{
  const full='Increase the gap between the title and body so readers can see two separate groups.';
  const h=createHost({dock:true,message:full,shortMessage:'Give the title more space.'});
  try{
    await h.flush();
    const guidance=h.panel.querySelector('.course-pip-message'),detail=h.panel.querySelector('.course-pip-detail'),why=h.panel.querySelector('.course-pip-explanation');
    const message=h.dock.querySelector('.course-pip-coach-message'),changes=[];
    const observer=new h.window.MutationObserver(records=>changes.push(...records));
    observer.observe(message,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['aria-live']});
    assert.equal(guidance.textContent,'Give the title more space.');assert.equal(message.textContent,guidance.textContent);
    assert.equal(detail.textContent,full);assert.equal(why.hidden,false);assert.equal(why.open,false);assert.equal(why.querySelector('summary').textContent,'Why?');
    assert.equal(h.document.querySelectorAll('[aria-live="polite"]').length,1);
    const textNode=message.firstChild;
    h.hint.focus();why.open=true;
    h.api.update({message:full,shortMessage:'Give the title more space.',hintLabel:'Another hint'});await h.flush();
    assert.equal(message.firstChild,textNode);assert.equal(changes.length,0,'Unchanged tips do not mutate the live region on every input.');
    assert.equal(why.open,true,'Unrelated updates preserve an opened explanation.');assert.equal(h.document.activeElement,h.hint);
    h.api.update({message:'Try a narrower gap next.'});await h.flush();
    assert.equal(message.textContent,'Try a narrower gap next.');assert.equal(guidance.textContent,message.textContent);
    assert.equal(why.hidden,true);assert.equal(why.open,false,'A new message without a summary clears stale compact guidance.');
    h.api.update({message:'<b>Full context</b>',shortMessage:'<img src=x>'});
    assert.equal(message.textContent,'<img src=x>');assert.equal(detail.textContent,'<b>Full context</b>');assert.equal(h.document.querySelector('img,b'),null);
    h.api.update({guideActive:true});assert.equal(h.document.querySelectorAll('[aria-live="polite"]').length,0);
    h.api.update({guideActive:false,tipsEnabled:false});assert.equal(message.getAttribute('aria-live'),'off');assert.equal(guidance.getAttribute('aria-live'),'polite');
    observer.disconnect();
  }finally{h.dispose();}
});

test('compact context actions include their visible label and context, respect comparisons, and never run automatically',async()=>{
  const actions=[],h=createHost({dock:true,onAction:value=>actions.push(value)});
  try{
    await h.flush();
    const compact=h.dock.querySelector('.course-pip-coach-action'),full=h.panel.querySelector('.course-pip-next-action');
    for(const [type,label,visible,accessible] of [
      ['select','Select the heading size','Show me','Show me: the heading size'],
      ['select','Show Heading controls','Show me','Show me: Heading controls'],
      ['select','Show me Heading controls','Show me','Show me Heading controls'],
      ['mode','Show failure test','Try it','Try it: Show failure test'],
      ['mode','Try it with recovery','Try it','Try it with recovery'],
      ['viewport','Open Phone','Phone','Open Phone'],
      ['check','Check with Pip','Check','Check with Pip']
    ]){
      const action={type,label};h.api.update({action});
      assert.equal(compact.hidden,false);assert.equal(compact.textContent,visible);assert.equal(compact.getAttribute('aria-label'),accessible);
      assert.ok(accessible.toLowerCase().includes(visible.toLowerCase()),'Voice commands can use the visible button label.');
      assert.equal(full.textContent,label,'The full-panel action keeps the complete authored label.');assert.equal(actions.length,0);
      compact.click();assert.equal(actions.pop(),action,'The dock sends the existing authored action unchanged.');
    }
    h.api.update({comparisonActive:true});assert.equal(compact.hidden,true);assert.equal(full.hidden,true);
    compact.click();full.click();assert.equal(actions.length,0,'Hidden comparison actions cannot operate on the learner’s work.');
    h.api.update({comparisonActive:false});assert.equal(compact.hidden,false);assert.equal(full.hidden,false);
    h.api.update({action:null});assert.equal(compact.hidden,true);assert.equal(full.hidden,true);
  }finally{h.dispose();}
});

test('a real Pip tap has one brief response, reduced motion stays static, and pausing or guiding closes shortcuts',async()=>{
  const h=createHost({dock:true,onOpen:()=>{}});
  try{
    await h.flush();
    const coach=h.dock.querySelector('.course-pip-coach'),face=coach.querySelector('.pip-face'),ask=coach.querySelector('.course-pip-ask'),quick=coach.querySelector('.course-pip-quick');
    assert.equal(h.timers.size,0);ask.focus();ask.click();await h.flush();
    assert.equal(face.dataset.pipReaction,'happy');assert.equal(h.face.dataset.pipReaction,undefined,'Tapping the compact avatar does not broadcast exercise success.');
    assert.equal(h.timers.size,1);h.finish();assert.equal(face.dataset.pipReaction,undefined);assert.equal(h.timers.size,0);
    h.motion(true);ask.click();await h.flush();
    assert.equal(face.dataset.pipReaction,'happy');assert.equal(face.dataset.pipActive,'false');assert.equal(h.timers.size,0);
    ask.click();h.api.update({guideActive:true});await h.flush();
    assert.equal(quick.hidden,true);assert.equal(ask.disabled,true);assert.equal(coach.querySelector('.course-pip-coach-message').getAttribute('aria-live'),'off');
    assert.equal(face.dataset.pipReaction,undefined,'Opening the tour supersedes a queued greeting.');
    ask.click();assert.equal(quick.hidden,true);
    h.api.update({guideActive:false});ask.click();quick.querySelector('[data-pip-quick="hint"]').focus();
    h.api.update({tipsEnabled:false});await h.flush();
    assert.equal(quick.hidden,true);assert.equal(coach.hidden,true);assert.equal(h.document.activeElement,h.panel.querySelector('.course-pip-tips'));
    h.api.update({tipsEnabled:true});assert.equal(quick.hidden,true,'Resuming live tips does not reopen the shortcut row.');
    h.motion(false);ask.click();await h.flush();assert.equal(h.timers.size,1);
    h.api.destroy();assert.equal(h.timers.size,0);assert.equal(h.listeners.size,0);
    ask.click();quick.querySelector('[data-pip-quick="hint"]').click();assert.equal(h.hints.length,0);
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
  const h=createHost({dock:true,onExample:undefined,onHint:undefined});
  try{
    await h.flush();assert.equal(h.example.disabled,true);assert.equal(h.hint.disabled,true);
    h.api.update({hintDisabled:false});assert.equal(h.hint.disabled,true);
    for(const button of h.dock.querySelectorAll('[data-pip-quick]'))assert.equal(button.disabled,true);
    h.api.update({action:{type:'check',label:'Check with Pip'}});
    assert.equal(h.dock.querySelector('.course-pip-coach-action').hidden,true);assert.equal(h.panel.querySelector('.course-pip-next-action').hidden,true);
  }finally{h.dispose();}
});
