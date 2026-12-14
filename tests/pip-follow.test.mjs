import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {bindPipFollow} from '../src/playground-follow.js';
import {mountPipCompanion} from '../src/playground-companion.js';
import {pipMarkup,bindPip} from '../src/playground-mascot.js';

function createHost({width=1280,height=900,fine=true,reduce=false}={}) {
  const dom=new JSDOM('<main><input aria-label="Draft"><button id="action">A page action</button><aside><button data-pip-toggle>Show Pip’s tip</button></aside></main>',{url:'https://retouch.example/',pretendToBeVisual:true});
  const {window}=dom,document=window.document,element=document.querySelector('aside'),control=element.querySelector('button');
  window.innerWidth=width;window.innerHeight=height;
  let visible='visible',id=0,time=0,blocked=false;
  Object.defineProperty(document,'visibilityState',{get:()=>visible});
  const frames=new Map(),queries=new Map(),changes=[];
  window.requestAnimationFrame=fn=>{const next=++id;frames.set(next,fn);return next;};
  window.cancelAnimationFrame=next=>frames.delete(next);
  window.setInterval=()=>{throw Error('Follow must not poll.');};
  window.matchMedia=query=>{
    if(!queries.has(query)){
      const listeners=new Set();
      queries.set(query,{matches:query.includes('prefers-reduced-motion')?reduce:fine,listeners,
        addEventListener(_,fn){listeners.add(fn);},removeEventListener(_,fn){listeners.delete(fn);}});
    }
    return queries.get(query);
  };
  const translated=()=>({x:Number.parseFloat(element.style.getPropertyValue('--pip-follow-x'))||0,y:Number.parseFloat(element.style.getPropertyValue('--pip-follow-y'))||0});
  control.getBoundingClientRect=()=>{
    const {x,y}=translated(),left=window.innerWidth-78+x,top=window.innerHeight-74+y;
    return {left,top,right:left+52,bottom:top+52,width:52,height:52};
  };
  const controller=new window.AbortController();
  const api=bindPipFollow(element,{control,signal:controller.signal,isBlocked:()=>blocked,onChange:state=>changes.push(state)});
  function pointer(x,y,{type='mouse',buttons=0,target=document.body}={}){
    const event=new window.MouseEvent('pointermove',{bubbles:true,clientX:x,clientY:y,buttons});
    Object.defineProperty(event,'pointerType',{value:type});target.dispatchEvent(event);
  }
  function settle(limit=240){let count=0;while(frames.size&&count++<limit){time+=16;const pending=[...frames.values()];frames.clear();for(const fn of pending)fn(time);}return count;}
  return {window,document,element,control,api,controller,frames,queries,changes,translated,pointer,settle,
    block(value){blocked=value;api.refresh();},
    visibility(value){visible=value;document.dispatchEvent(new window.Event('visibilitychange'));},
    media(part,value){for(const [query,state] of queries)if(query.includes(part)){state.matches=value;for(const fn of state.listeners)fn();}},
    dispose(){api.destroy();window.close();}
  };
}

test('the collapsed desktop avatar follows with an offset, stays within edges, and stops at rest',()=>{
  const host=createHost();
  try{
    host.pointer(180,140);
    assert.equal(host.element.dataset.pipFollow,'true');assert.equal(host.frames.size,1);
    const count=host.settle();assert.ok(count<240);assert.equal(host.frames.size,0);
    let rect=host.control.getBoundingClientRect();
    assert.ok(Math.abs(rect.left-214)<.1);assert.ok(Math.abs(rect.top-174)<.1);
    assert.ok(rect.left>180&&rect.top>140,'The avatar is adjacent to the cursor, not its click target.');
    assert.equal(host.element.dataset.pipFollowHeld,undefined,'Moving/unheld geometry cannot intercept pointer input.');
    host.pointer(1279,899);host.settle();rect=host.control.getBoundingClientRect();
    assert.ok(rect.right<=1264&&rect.bottom<=884);assert.ok(rect.left>=16&&rect.top>=16);
    assert.ok(rect.right<1279&&rect.bottom<899,'It chooses the opposite side near viewport edges.');
    assert.equal(host.frames.size,0);
  }finally{host.dispose();}
});

test('approaching or pressing Pip holds its position while reading and keyboard navigation return it to the dock',()=>{
  const host=createHost();
  try{
    host.pointer(200,180);host.settle();
    const rect=host.control.getBoundingClientRect(),position=host.translated();
    host.pointer(rect.left-6,rect.top+26);
    assert.equal(host.element.dataset.pipFollowHeld,'true');assert.equal(host.frames.size,0);
    host.pointer(rect.left+20,rect.top+20,{buttons:1,target:host.control});
    assert.deepEqual(host.translated(),position,'A held click does not move the target before pointerup.');
    host.block(true);assert.equal(host.element.dataset.pipFollow,undefined);assert.deepEqual(host.translated(),{x:0,y:0});
    host.block(false);host.pointer(400,260);host.settle();
    host.document.dispatchEvent(new host.window.KeyboardEvent('keydown',{key:'Tab',bubbles:true}));
    host.control.focus();assert.equal(host.element.dataset.pipFollow,undefined);assert.equal(host.document.activeElement,host.control);
    host.pointer(100,100);assert.equal(host.frames.size,0,'A focused keyboard target stays in its stable dock.');
    host.control.blur();host.pointer(100,100);assert.equal(host.frames.size,1);
    host.settle();const next=host.control.getBoundingClientRect();
    host.pointer(next.left+20,next.top+20,{target:host.document.querySelector('#action')});
    assert.equal(host.element.dataset.pipFollow,undefined,'A real page action takes priority over catching the avatar.');
  }finally{host.dispose();}
});

test('touch, narrow viewports, editing, reduced motion, and hidden documents never chase the pointer',async()=>{
  const host=createHost();
  try{
    host.pointer(200,100);assert.equal(host.frames.size,1);
    host.pointer(220,100,{type:'touch'});assert.equal(host.frames.size,0);assert.equal(host.element.dataset.pipFollow,undefined);
    host.document.querySelector('input').focus();host.pointer(300,200);assert.equal(host.frames.size,0);
    host.document.querySelector('input').blur();host.pointer(300,200);assert.equal(host.frames.size,1);
    host.media('prefers-reduced-motion',true);assert.equal(host.frames.size,0);assert.equal(host.element.dataset.pipFollow,undefined);
    host.media('prefers-reduced-motion',false);host.pointer(500,300);assert.equal(host.frames.size,1);
    host.document.documentElement.dataset.motion='reduce';await Promise.resolve();assert.equal(host.frames.size,0);
    delete host.document.documentElement.dataset.motion;await Promise.resolve();host.pointer(500,300);assert.equal(host.frames.size,1);
    host.visibility('hidden');assert.equal(host.frames.size,0);host.pointer(500,300);assert.equal(host.frames.size,0);
    host.visibility('visible');host.window.innerWidth=768;host.window.dispatchEvent(new host.window.Event('resize'));host.pointer(300,200);assert.equal(host.frames.size,0);
    host.window.innerWidth=1280;host.media('pointer: fine',false);host.pointer(300,200);assert.equal(host.frames.size,0);
    host.media('pointer: fine',true);host.pointer(300,200);assert.equal(host.frames.size,1);
    host.controller.abort();assert.equal(host.frames.size,0);assert.equal(host.element.dataset.pipFollow,undefined);
    assert.ok([...host.queries.values()].every(query=>query.listeners.size===0));
    host.pointer(500,300);assert.equal(host.frames.size,0,'Disposed listeners cannot restart the spring.');
  }finally{host.dispose();}
});

test('the follow preference is optional and a reopened tip remains docked without stealing focus',()=>{
  const dom=new JSDOM('<main></main><dialog></dialog>',{url:'https://retouch.example/',pretendToBeVisual:true});
  const {window}=dom,document=window.document;
  window.innerWidth=1280;window.innerHeight=900;
  window.matchMedia=query=>({matches:query.includes('pointer: fine'),addEventListener(){},removeEventListener(){}});
  window.requestAnimationFrame=()=>{throw Error('An expanded tip should not follow.');};
  window.localStorage.setItem('retouch.pip.follow','off');
  const api=mountPipCompanion({home:document.querySelector('main'),dialog:document.querySelector('dialog')});
  try{
    const preference=api.element.querySelector('[data-pip-follow-toggle]'),toggle=api.element.querySelector('[data-pip-toggle]');
    assert.equal(preference.getAttribute('aria-pressed'),'false');assert.equal(api.element.querySelector('[data-pip-follow-preference]').hidden,false);
    preference.focus();preference.click();assert.equal(preference.getAttribute('aria-pressed'),'true');assert.equal(window.localStorage.getItem('retouch.pip.follow'),'on');
    assert.equal(document.activeElement,preference);assert.equal(api.element.dataset.pipFollow,undefined);
    toggle.click();toggle.click();assert.equal(toggle.getAttribute('aria-expanded'),'true');assert.equal(api.element.dataset.pipFollow,undefined);
    api.setContext({title:'Layout',summary:'A useful layout.',steps:[]});assert.equal(document.activeElement,preference);
    api.setTour(true);assert.equal(api.element.hidden,true);assert.equal(api.element.dataset.pipFollow,undefined);
  }finally{api.destroy();window.close();}
});

test('nonmodal library cards allow following while an unrelated modal suspends it',()=>{
  const host=createHost();
  try{
    const card=host.document.createElement('dialog');card.open=true;host.document.body.append(card);
    host.pointer(220,180);assert.equal(host.frames.size,1,'An open preview card is not a modal blocker.');
    host.settle();card.dataset.inspecting='true';
    card.dispatchEvent(new host.window.Event('toggle'));
    assert.equal(host.frames.size,0);assert.equal(host.element.dataset.pipFollow,undefined);
    card.append(host.element);host.pointer(220,180);assert.equal(host.frames.size,1,'The companion may follow inside its own inspector.');
    host.api.dock();host.document.body.append(host.element);delete card.dataset.inspecting;
    const query=host.document.querySelectorAll.bind(host.document);
    host.document.querySelectorAll=selector=>selector==='dialog:modal'?[card]:query(selector);
    host.pointer(400,300);assert.equal(host.frames.size,0,'An unrelated native modal still blocks following.');
    host.document.querySelectorAll=query;host.pointer(400,300);assert.equal(host.frames.size,1);
  }finally{host.dispose();}
});

test('validated frame pointer events drive both following and gaze while editable-focus signals dock immediately',()=>{
  const host=createHost();
  host.control.innerHTML=pipMarkup();
  const face=host.control.querySelector('.pip-face');
  face.getBoundingClientRect=()=>host.control.getBoundingClientRect();
  const unbind=bindPip(host.document);
  try{
    const iframe=host.document.createElement('iframe');host.document.querySelector('main').append(iframe);iframe.focus();
    const send=detail=>host.element.dispatchEvent(new host.window.CustomEvent('retouch:pip-pointer',{detail}));
    send({clientX:200,clientY:150,pointerType:'mouse'});
    assert.equal(host.frames.size,0,'An unclassified focused frame uses the safe dock.');
    send({clientX:200,clientY:150,pointerType:'mouse',editing:false});
    assert.equal(host.frames.size,1);assert.notEqual(face.style.getPropertyValue('--pip-look-x'),'');
    host.document.dispatchEvent(new host.window.CustomEvent('retouch:pip-editing',{detail:{editing:true}}));
    assert.equal(host.frames.size,0);assert.equal(host.element.dataset.pipFollow,undefined);
    assert.equal(face.style.getPropertyValue('--pip-look-x'),'');
    send({clientX:220,clientY:160,pointerType:'mouse',editing:true});assert.equal(host.frames.size,0);
    send({clientX:220,clientY:160,pointerType:'mouse',editing:false});assert.equal(host.frames.size,1);
    host.api.dock();send({clientX:NaN,clientY:160,pointerType:'mouse',editing:false});assert.equal(host.frames.size,0);
  }finally{unbind();host.dispose();}
});

test('an open menu docks Pip outside its bounds and closing it restores following without moving focus',async()=>{
  const host=createHost();
  try{
    const trigger=host.document.querySelector('#action'),menu=host.document.createElement('div');
    trigger.setAttribute('aria-haspopup','menu');trigger.setAttribute('aria-expanded','false');
    menu.setAttribute('role','menu');menu.hidden=true;host.document.body.append(menu);
    menu.getBoundingClientRect=()=>({left:1130,top:720,right:1280,bottom:900,width:150,height:180});
    host.pointer(400,300);host.settle();trigger.focus();
    trigger.setAttribute('aria-expanded','true');menu.hidden=false;await Promise.resolve();
    assert.equal(host.frames.size,0);assert.equal(host.element.dataset.pipFollow,undefined);
    assert.equal(host.element.dataset.pipAvoiding,'true','The default dock would cover the menu, so it moves to a clear corner.');
    assert.ok(Math.abs(Number.parseFloat(host.element.style.getPropertyValue('--pip-dock-y')))>100);
    assert.equal(host.document.activeElement,trigger);
    host.pointer(1170,780,{target:menu});assert.equal(host.frames.size,0,'Pointer movement over an open menu cannot restart following.');
    menu.hidden=true;trigger.setAttribute('aria-expanded','false');await Promise.resolve();
    assert.equal(host.element.dataset.pipAvoiding,undefined);assert.equal(host.element.style.getPropertyValue('--pip-dock-y'),'');
    host.pointer(400,300);assert.equal(host.frames.size,1);assert.equal(host.document.activeElement,trigger);
  }finally{host.dispose();}
});

test('frame blockers are independent and disappear when their preview is removed, hidden, or scrolled away',async()=>{
  const host=createHost();
  try{
    const first=host.document.createElement('iframe'),second=host.document.createElement('iframe');
    host.document.querySelector('main').append(first,second);
    const send=(frame,editing)=>host.document.dispatchEvent(new host.window.CustomEvent('retouch:pip-editing',{detail:{frame,editing}}));
    send(first,true);send(second,false);host.pointer(300,200);assert.equal(host.frames.size,0,'An idle sibling cannot clear another frame’s open popup.');
    first.remove();await Promise.resolve();host.pointer(300,200);assert.equal(host.frames.size,1,'A removed preview cannot leave a stale blocker.');
    send(second,true);assert.equal(host.frames.size,0);second.hidden=true;await Promise.resolve();host.pointer(320,220);assert.equal(host.frames.size,1);
    second.hidden=false;second.focus();send(second,true);assert.equal(host.frames.size,0);
    second.getBoundingClientRect=()=>({left:0,top:-300,right:500,bottom:-20,width:500,height:280});
    host.document.dispatchEvent(new host.window.Event('scroll'));host.pointer(340,240);assert.equal(host.frames.size,1,'A focused but offscreen preview no longer owns the visible interaction area.');
    second.getBoundingClientRect=()=>({left:0,top:0,right:500,bottom:280,width:500,height:280});
    host.api.dock();host.pointer(340,240);assert.equal(host.frames.size,0,'A newly visible focused frame needs a fresh classified state.');
    send(second,false);host.pointer(340,240);assert.equal(host.frames.size,1);
  }finally{host.dispose();}
});

test('an interaction occupying every corner suspends Pip temporarily and cleanup releases its presentation state',()=>{
  const host=createHost();
  try{
    const iframe=host.document.createElement('iframe');host.document.querySelector('main').append(iframe);
    iframe.getBoundingClientRect=()=>({left:0,top:0,right:1280,bottom:900,width:1280,height:900});
    const send=editing=>host.document.dispatchEvent(new host.window.CustomEvent('retouch:pip-editing',{detail:{frame:iframe,editing}}));
    send(true);assert.equal(host.element.dataset.pipObscured,'true');assert.equal(host.element.dataset.pipFollow,undefined);
    send(false);assert.equal(host.element.dataset.pipObscured,undefined);host.pointer(300,200);assert.equal(host.frames.size,1);
    send(true);host.controller.abort();assert.equal(host.element.dataset.pipObscured,undefined);assert.equal(host.element.dataset.pipAvoiding,undefined);
    send(false);host.pointer(400,300);assert.equal(host.frames.size,0);
  }finally{host.dispose();}
});

test('focused value controls and revealed action surfaces suspend following without changing their semantics',async()=>{
  const host=createHost();
  try{
    const input=host.document.createElement('input');host.document.querySelector('main').append(input);
    for(const type of ['range','color','file']){
      input.type=type;input.focus();host.pointer(300,220);assert.equal(host.frames.size,0,type+' keeps a stable dock while focused.');
      input.blur();host.pointer(300,220);assert.equal(host.frames.size,1);host.api.dock();
    }
    const disclosure=host.document.createElement('details');
    disclosure.innerHTML='<summary>Tune values</summary><section data-pip-protect><button>Apply</button></section>';
    host.document.querySelector('main').append(disclosure);
    host.pointer(300,220);assert.equal(host.frames.size,1,'A closed disclosure does not block the companion.');
    disclosure.open=true;await Promise.resolve();assert.equal(host.frames.size,0);
    host.pointer(320,240);assert.equal(host.frames.size,0,'Visible grouped actions keep their own interaction area.');
    disclosure.open=false;await Promise.resolve();host.pointer(320,240);assert.equal(host.frames.size,1);
    assert.equal(disclosure.querySelector('section').getAttribute('role'),null,'Protecting an inline region does not turn it into a modal.');
  }finally{host.dispose();}
});

test('retargeting the same coach clears the previous dialog and preserves dismissal and current context',()=>{
  const dom=new JSDOM('<main><input aria-label="Draft"></main><dialog open id="first"></dialog><dialog open id="second"></dialog>',{url:'https://retouch.example/',pretendToBeVisual:true});
  const {window}=dom,document=window.document,home=document.querySelector('main'),first=document.querySelector('#first'),second=document.querySelector('#second');
  window.innerWidth=320;window.innerHeight=667;
  const api=mountPipCompanion({home,dialog:first});
  try{
    api.setContext({title:'Spacing',summary:'Change the rhythm.',steps:[]});api.move(true);
    api.element.querySelector('[data-pip-toggle]').click();
    const coach=api.element;first.style.setProperty('--pg-companion-clearance','350px');
    home.querySelector('input').focus();const focused=document.activeElement;
    api.setDialog(second);
    assert.equal(api.element,coach);assert.equal(coach.parentElement,second);
    assert.equal(first.classList.contains('pg-chat-expanded'),false);assert.equal(first.style.getPropertyValue('--pg-companion-clearance'),'');
    assert.equal(second.classList.contains('pg-chat-expanded'),true);assert.equal(coach.dataset.expanded,'true');
    assert.equal(coach.querySelector('[data-pip-title]').textContent,'Spacing');assert.equal(document.activeElement,focused);
    coach.querySelector('[data-pip-hide]').click();api.move(false);window.innerWidth=1280;api.setDialog(first);api.move(true);
    assert.equal(coach.dataset.expanded,'false','A prior user dismissal is retained when a new card adopts the coach.');
    assert.equal(second.classList.contains('pg-chat-expanded'),false);assert.equal(first.classList.contains('pg-chat-expanded'),false);
  }finally{api.destroy();window.close();}
});
