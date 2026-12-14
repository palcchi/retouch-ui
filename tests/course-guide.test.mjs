import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {mountCourseGuide,COURSE_GUIDE_STORAGE_KEY} from '../src/course-guide.js';

function fakeStorage(initial={}) {
  const values=new Map(Object.entries(initial)),writes=[];
  return{values,writes,getItem:key=>values.get(key)??null,setItem(key,value){writes.push(key);values.set(key,value);}};
}
function setup({width=390,height=480,storage=fakeStorage(),guideId='hierarchy-practice-v1',steps:customSteps,prepareStep,onOpen,onClose,returnFocus}={}) {
  const dom=new JSDOM('<main class="course-page"><button id="guide">Guide</button><section id="preview"><h2 id="title">A real invitation</h2><input id="draft" value="Learner draft"><button id="components">Components</button><button id="try">Try it</button><button id="check">Check</button></section></main><button id="outside">Outside</button>',{url:'https://retouch.example/learn',pretendToBeVisual:true});
  const {window}=dom,document=window.document,$=selector=>document.querySelector(selector),host=$('main');
  const frames=new Map(),observers=[],instances=[],logs=[],closed=[],focusCalls=[],queuedCloses=[];
  let frameId=0,naturalHeight=240,failOpen=false,deferClose=false;
  Object.defineProperties(window,{innerWidth:{value:width,writable:true},innerHeight:{value:height,writable:true}});
  const viewport=new window.EventTarget();Object.assign(viewport,{width,height,offsetTop:0,offsetLeft:0,scale:1});
  Object.defineProperty(window,'visualViewport',{value:viewport});
  window.requestAnimationFrame=fn=>{const id=++frameId;frames.set(id,fn);return id;};
  window.cancelAnimationFrame=id=>frames.delete(id);
  window.setTimeout=()=>{throw new Error('The guide must not advance with a timer.');};
  window.setInterval=()=>{throw new Error('The guide must not poll.');};
  window.fetch=()=>{throw new Error('The guide must not use a network service.');};
  window.ResizeObserver=class {
    constructor(callback){this.callback=callback;this.nodes=new Set();this.disconnected=false;observers.push(this);}
    observe(node){this.nodes.add(node);}unobserve(node){this.nodes.delete(node);}disconnect(){this.disconnected=true;this.nodes.clear();}
  };
  window.HTMLDialogElement.prototype.showModal=function(){if(failOpen)throw new Error('Cannot open');this.open=true;};
  window.HTMLDialogElement.prototype.close=function(){this.open=false;if(deferClose)queuedCloses.push(this);else this.dispatchEvent(new window.Event('close'));};
  const originalFocus=window.HTMLElement.prototype.focus;
  window.HTMLElement.prototype.focus=function(options){focusCalls.push({node:this,options});originalFocus.call(this,options);};
  window.HTMLElement.prototype.scrollIntoView=function(){throw new Error('Guide positioning must not scroll the document.');};
  const rectangles=new Map();
  function rect(left,top,width,height){return{left,top,width,height,right:left+width,bottom:top+height,x:left,y:top};}
  rectangles.set(host,()=>rect(0,0,window.innerWidth,window.innerHeight));
  rectangles.set($('#title'),()=>rect(20,70,240,50));
  rectangles.set($('#components'),()=>rect(12,390,110,44));
  rectangles.set($('#try'),()=>rect(140,20,100,44));
  rectangles.set($('#check'),()=>rect(window.innerWidth-90,window.innerHeight-50,78,44));
  window.HTMLElement.prototype.getBoundingClientRect=function(){
    if(rectangles.has(this))return rectangles.get(this)();
    if(this.classList.contains('course-guide-coach'))return rect(parseFloat(this.style.left)||0,parseFloat(this.style.top)||0,parseFloat(this.style.width)||380,Math.min(naturalHeight,parseFloat(this.style.maxHeight)||naturalHeight));
    return rect(0,0,0,0);
  };
  const steps=customSteps||[
    {id:'case',title:'Your brief',body:'A visitor needs to understand this workshop. Make its invitation and next action clear.'},
    {id:'preview',title:'Your live preview',body:'This is the interface you will change.',target:()=>$('#title')},
    {id:'controls',title:'Change a component',body:'Components opens the controls for the part you selected.',target:()=>$('#components')},
    {id:'try',title:'Try the interaction',body:'Try it lets you use the form.',target:()=>$('#try')},
    {id:'check',title:'Ask Pip to check',body:'Check gives you the next useful adjustment.',target:()=>$('#check')}
  ];
  const options={guideId,steps,storage,
    onOpen(){logs.push('open');onOpen?.();},
    prepareStep(step,index){logs.push('prepare:'+step.id);prepareStep?.(step,index);},
    onClose(detail){closed.push(detail);logs.push('close:'+detail.reason);onClose?.(detail);},
    returnFocus:returnFocus||(()=>$('#guide'))
  };
  function mount(overrides={}){const api=mountCourseGuide(host,{...options,...overrides});instances.push(api);return api;}
  const api=mount();
  function flushFrames(){const pending=[...frames.values()];frames.clear();pending.forEach(fn=>fn(0));}
  function key(node,value,shiftKey=false){const event=new window.KeyboardEvent('keydown',{key:value,shiftKey,bubbles:true,cancelable:true});node.dispatchEvent(event);return event;}
  return{window,document,host,$,api,mount,options,storage,viewport,frames,observers,logs,closed,focusCalls,rectangles,rect,key,flushFrames,
    naturalHeight(value){naturalHeight=value;},failOpen(value){failOpen=value;},deferClose(value){deferClose=value;},
    flushCloses(){for(const dialog of queuedCloses.splice(0))dialog.dispatchEvent(new window.Event('close'));},
    close(){for(const instance of instances)instance.destroy();window.close();}
  };
}

test('a manual guide introduces the case and locations without changing the live exercise or completing it',()=>{
  const c=setup();try{
    const preview=c.$('#preview'),draft=c.$('#draft');draft.value='An unfinished learner draft';
    let checks=0;c.$('#check').addEventListener('click',()=>checks++);
    c.$('#guide').focus();assert.equal(c.api.start(),true);
    const dialog=c.$('.course-guide');
    assert.equal(c.api.active,true);assert.equal(dialog.open,true);assert.equal(dialog.getAttribute('aria-modal'),'true');
    assert.deepEqual(c.logs,['open','prepare:case']);assert.equal(c.document.activeElement,c.$('.course-guide-title'));
    assert.match(c.$('.course-guide-body').textContent,/A visitor needs/);assert.equal(c.$('.course-guide-position').textContent,'Step 1 of 5');
    assert.equal(c.$('[data-guide-action=back]').disabled,true);assert.equal(c.$('.course-guide-ring').hidden,true);
    for(const id of ['preview','controls','try','check']){
      c.$('[data-guide-action=next]').click();assert.equal(dialog.dataset.guideStep,id);
      assert.equal(c.$('#preview'),preview);assert.equal(c.$('#draft'),draft);assert.equal(draft.value,'An unfinished learner draft');
    }
    assert.equal(c.$('[data-guide-action=next]').textContent,'Start designing');assert.equal(c.closed.length,0);
    c.$('[data-guide-action=next]').click();
    assert.equal(c.api.active,false);assert.equal(dialog.open,false);assert.deepEqual(c.closed,[{reason:'finish',stepId:'check'}]);
    assert.equal(c.document.activeElement,c.$('#guide'));assert.equal(checks,0);assert.equal(draft.value,'An unfinished learner draft');
    assert.ok(c.focusCalls.filter(call=>call.options).every(call=>call.options.preventScroll===true));
  }finally{c.close();}
});

test('Back, Skip, Escape, and native cancellation have explicit outcomes and keep Escape local',()=>{
  const c=setup();try{
    let parentEscapes=0;c.host.addEventListener('keydown',event=>{if(event.key==='Escape')parentEscapes++;});
    c.api.start();c.$('[data-guide-action=next]').click();c.$('[data-guide-action=back]').click();
    assert.equal(c.$('.course-guide').dataset.guideStep,'case');assert.equal(c.$('[data-guide-action=back]').disabled,true);
    c.$('[data-guide-action=skip]').click();assert.equal(c.closed.at(-1).reason,'skip');
    assert.equal(c.api.start(),false);assert.equal(c.api.start({replay:true}),true);
    assert.equal(c.key(c.$('.course-guide-title'),'Escape').defaultPrevented,true);
    assert.equal(parentEscapes,0);assert.equal(c.closed.at(-1).reason,'escape');assert.equal(c.api.active,false);
    c.api.start({replay:true});
    const cancel=new c.window.Event('cancel',{bubbles:true,cancelable:true});c.$('.course-guide').dispatchEvent(cancel);
    assert.equal(cancel.defaultPrevented,true);assert.equal(c.closed.at(-1).reason,'escape');
    c.api.start({replay:true});c.api.close();assert.equal(c.closed.at(-1).reason,'close');
    assert.equal(c.closed.length,4);
  }finally{c.close();}
});

test('guide focus wraps inside its own controls and falls back to the visible opener on close',()=>{
  const c=setup({returnFocus:()=>null});try{
    c.$('#guide').focus();c.api.start();
    const first=c.$('[data-guide-action=skip]'),last=c.$('[data-guide-action=next]');
    last.focus();assert.equal(c.key(last,'Tab').defaultPrevented,true);assert.equal(c.document.activeElement,first);
    assert.equal(c.key(first,'Tab',true).defaultPrevented,true);assert.equal(c.document.activeElement,last);
    c.api.close();assert.equal(c.document.activeElement,c.$('#guide'));
    c.$('#components').hidden=true;
    const other=c.mount({guideId:'typography-practice-v1',returnFocus:()=>c.$('#components')});
    c.$('#guide').focus();other.start();other.close();assert.equal(c.document.activeElement,c.$('#guide'));
  }finally{c.close();}
});

test('seen state is per brief, survives a new document with storage, and never touches course progress',()=>{
  const storage=fakeStorage({'retouch.course.progress.v1':'preserve this progress'});
  const c=setup({storage});try{
    c.api.start();c.api.close();c.api.destroy();
    const revisit=c.mount();assert.equal(revisit.start(),false);assert.equal(revisit.start({replay:true}),true);revisit.close();
    const challenge=c.mount({guideId:'hierarchy-challenge-v1'});assert.equal(challenge.start(),true);challenge.close();
    const record=JSON.parse(storage.getItem(COURSE_GUIDE_STORAGE_KEY));
    assert.equal(record.version,1);assert.deepEqual(record.seen,['hierarchy-practice-v1','hierarchy-challenge-v1']);
    assert.equal(storage.getItem('retouch.course.progress.v1'),'preserve this progress');
    assert.ok(storage.writes.every(key=>key===COURSE_GUIDE_STORAGE_KEY));
    const fresh=setup({storage});try{assert.equal(fresh.api.start(),false);}finally{fresh.close();}
  }finally{c.close();}
});

test('blocked storage still remembers an opened guide across route remounts in the same document',()=>{
  const blocked={getItem(){throw new Error('blocked');},setItem(){throw new Error('blocked');}};
  const c=setup({storage:blocked});try{
    assert.equal(c.api.start(),true);c.api.destroy();
    const revisit=c.mount();assert.equal(revisit.start(),false,'leaving during the guide still counts as having seen it');
    assert.equal(revisit.start({replay:true}),true);revisit.close();
    const newBrief=c.mount({guideId:'spacing-practice-v1'});assert.equal(newBrief.start(),true);
  }finally{c.close();}
});

test('unusable stored records and a failed native opening do not falsely suppress a new guide',()=>{
  const storage=fakeStorage({[COURSE_GUIDE_STORAGE_KEY]:'{"version":99,"seen":["hierarchy-practice-v1"]}'});
  const c=setup({storage});try{
    c.failOpen(true);assert.equal(c.api.start(),false);assert.equal(c.api.active,false);assert.deepEqual(c.logs,[]);assert.equal(storage.writes.length,0);
    c.failOpen(false);assert.equal(c.api.start(),true);assert.equal(c.logs[0],'open');
    assert.equal(JSON.parse(storage.getItem(COURSE_GUIDE_STORAGE_KEY)).version,1);
  }finally{c.close();}
});

test('target preparation precedes measurements and unavailable targets keep the authored step readable',()=>{
  let prepared=false;
  const c=setup({prepareStep:step=>{if(step.id==='preview')prepared=true;}});try{
    c.rectangles.set(c.$('#title'),()=>{assert.equal(prepared,true);return c.rect(20,70,240,50);});
    c.api.start();c.$('[data-guide-action=next]').click();assert.equal(c.$('.course-guide-ring').hidden,false);
    c.$('#components').hidden=true;c.$('[data-guide-action=next]').click();
    assert.equal(c.$('.course-guide-ring').hidden,true);assert.equal(c.$('.course-guide-title').textContent,'Change a component');
    c.$('#try').remove();c.$('[data-guide-action=next]').click();assert.equal(c.$('.course-guide-ring').hidden,true);
    assert.equal(c.$('.course-guide-position').textContent,'Step 4 of 5');
  }finally{c.close();}
});

test('320px and 390px short viewports bound the coach and use space beside a target without scrolling the page',()=>{
  for(const width of [320,390]){
    const c=setup({width,height:480});try{
      c.document.documentElement.scrollTop=80;c.naturalHeight(700);c.api.start();
      const coach=c.$('.course-guide-coach');
      assert.equal(parseFloat(coach.style.width),width-24);assert.equal(parseFloat(coach.style.maxHeight),456);
      assert.ok(parseFloat(coach.style.top)>=12);assert.ok(parseFloat(coach.style.left)>=12);
      c.naturalHeight(240);for(let i=0;i<4;i++)c.$('[data-guide-action=next]').click();
      const box=coach.getBoundingClientRect(),ring=c.$('.course-guide-ring');
      assert.ok(box.right<=width-12);assert.ok(box.bottom<=468);assert.ok(box.bottom<parseFloat(ring.style.top),'the menu target stays below the coach');
      assert.equal(c.document.documentElement.scrollTop,80);
      c.viewport.height=340;c.viewport.offsetTop=30;c.viewport.dispatchEvent(new c.window.Event('resize'));c.flushFrames();
      assert.ok(coach.getBoundingClientRect().top>=42);assert.ok(coach.getBoundingClientRect().bottom<=358);
      assert.equal(c.document.documentElement.scrollTop,80);
    }finally{c.close();}
  }
});

test('the outline follows only the visible portion of a scrolled target and queues no idle animation',()=>{
  const c=setup();try{
    const port=c.$('#preview');port.style.overflowY='auto';c.rectangles.set(port,()=>c.rect(0,80,390,160));
    c.rectangles.set(c.$('#title'),()=>c.rect(20,60,240,60));
    c.api.start();c.$('[data-guide-action=next]').click();
    assert.equal(parseFloat(c.$('.course-guide-ring').style.top),75);assert.equal(parseFloat(c.$('.course-guide-ring').style.height),50);
    c.flushFrames();assert.equal(c.frames.size,0);
    c.rectangles.set(c.$('#title'),()=>c.rect(20,300,240,60));
    for(let i=0;i<5;i++)port.dispatchEvent(new c.window.Event('scroll'));
    assert.equal(c.frames.size,1);c.flushFrames();assert.equal(c.frames.size,0);assert.equal(c.$('.course-guide-ring').hidden,true);
  }finally{c.close();}
});

test('display:contents ancestors do not clip a visible target through an absent layout box',()=>{
  const c=setup();try{
    const title=c.$('#title'),wrapper=c.document.createElement('div');
    wrapper.style.display='contents';wrapper.style.overflow='hidden';
    title.before(wrapper);wrapper.append(title);
    c.rectangles.set(wrapper,()=>{throw new Error('A display:contents ancestor has no clipping box to measure.');});
    c.api.start();c.$('[data-guide-action=next]').click();
    const ring=c.$('.course-guide-ring');
    assert.equal(ring.hidden,false);assert.equal(parseFloat(ring.style.top),65);assert.equal(parseFloat(ring.style.width),250);
    wrapper.style.visibility='hidden';c.window.dispatchEvent(new c.window.Event('resize'));c.flushFrames();
    assert.equal(ring.hidden,true,'display:contents still respects hidden visibility');
    wrapper.style.visibility='visible';wrapper.style.display='none';c.window.dispatchEvent(new c.window.Event('resize'));c.flushFrames();
    assert.equal(ring.hidden,true,'display:none remains hidden');
    wrapper.style.display='contents';c.window.dispatchEvent(new c.window.Event('resize'));c.flushFrames();
    assert.equal(ring.hidden,false);
  }finally{c.close();}
});

test('a fixed lesson outside body flow uses the viewport instead of zero-height root overflow boxes',()=>{
  const c=setup({width:390,height:844});try{
    const {body,documentElement}=c.document;
    body.style.overflow='hidden';documentElement.style.overflow='hidden';
    c.host.style.position='fixed';c.host.style.overflow='hidden';
    const outer=c.document.createElement('div');outer.style.overflow='visible';
    c.host.before(outer);outer.append(c.host);
    c.rectangles.set(outer,()=>c.rect(0,0,390,0));
    let rootMeasurements=0;
    for(const node of [body,documentElement])c.rectangles.set(node,()=>{rootMeasurements++;return c.rect(0,0,390,0);});
    const workspace=c.$('#preview');workspace.style.overflow='hidden';
    c.rectangles.set(workspace,()=>c.rect(0,80,390,725));
    const target=c.$('#components');c.rectangles.set(target,()=>c.rect(0,547,390,240));
    c.api.start();c.$('[data-guide-action=next]').click();c.$('[data-guide-action=next]').click();
    const ring=c.$('.course-guide-ring');
    assert.equal(ring.hidden,false);assert.equal(parseFloat(ring.style.top),542);assert.equal(parseFloat(ring.style.height),250);
    assert.equal(rootMeasurements,0,'root overflow must not use body/html content height');
    c.viewport.height=700;c.viewport.dispatchEvent(new c.window.Event('resize'));c.flushFrames();
    assert.equal(ring.hidden,false);assert.ok(parseFloat(ring.style.top)+parseFloat(ring.style.height)<=696,'the visible viewport still clips the outline');
    body.style.visibility='hidden';c.window.dispatchEvent(new c.window.Event('resize'));c.flushFrames();
    assert.equal(ring.hidden,true,'ignoring root geometry does not ignore its hidden visibility');
  }finally{c.close();}
});

test('authored text is inserted safely and native delayed close events cannot close a replay',()=>{
  const c=setup({steps:[{id:'brief',title:'A <strong>plain</strong> brief',body:'Keep <img src=x> as text.'}]});try{
    c.api.start();assert.equal(c.$('.course-guide strong,.course-guide img'),null);
    assert.equal(c.$('.course-guide-title').textContent,'A <strong>plain</strong> brief');
    c.deferClose(true);c.api.close();assert.equal(c.api.start({replay:true}),true);c.flushCloses();
    assert.equal(c.api.active,true);assert.equal(c.$('.course-guide').open,true);assert.equal(c.closed.length,1);
  }finally{c.close();}
});

test('teardown releases observers, queued layout, and stale controls without disturbing the learner DOM',()=>{
  const c=setup();try{
    const preview=c.$('#preview'),draft=c.$('#draft');draft.value='Still here';
    c.api.start();const next=c.$('[data-guide-action=next]'),skip=c.$('[data-guide-action=skip]');
    assert.equal(c.frames.size,1);const count=c.logs.length;
    c.api.destroy();c.api.destroy();
    assert.equal(c.api.active,false);assert.equal(c.$('.course-guide'),null);assert.equal(c.frames.size,0);assert.ok(c.observers.every(observer=>observer.disconnected));
    next.click();skip.click();c.window.dispatchEvent(new c.window.Event('resize'));c.viewport.dispatchEvent(new c.window.Event('scroll'));c.flushFrames();
    assert.equal(c.logs.length,count);assert.equal(c.closed.length,0);assert.equal(c.api.start({replay:true}),false);
    assert.equal(c.$('#preview'),preview);assert.equal(c.$('#draft'),draft);assert.equal(draft.value,'Still here');
  }finally{c.close();}
});
