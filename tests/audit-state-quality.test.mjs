import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM,VirtualConsole} from 'jsdom';
import {stateDemos} from '../src/demos/states.js';
import {accessibilityDemos} from '../src/demos/accessibility.js';
import {qualityDemos} from '../src/demos/quality.js';
import {practiceDemos} from '../src/demos/handbook.js';

// These tests exercise real local state and lifecycle outcomes. They do not
// establish rendered layout, native touch behavior, or screen-reader support.
const examples=[...stateDemos,...accessibilityDemos,...qualityDemos,...practiceDemos];
function mount(id,{supports=true}={}){
  const demo=examples.find(item=>item.id===id),errors=[],console=new VirtualConsole();
  console.on('jsdomError',error=>errors.push(error.cause?.message||error.message));
  const dom=new JSDOM('<main id="demo-root">'+demo.html+'</main>',{url:'https://retouch.example/'+id,runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:console});
  const w=dom.window,d=w.document,timers=new Map(),frames=new Map(),queries=[],observers=[],springs=new Set(),announcements=[],blobs=new Map(),revoked=[],stored=new Map();
  let sequence=0,allowMotion=true;
  w.$=selector=>d.querySelector(selector);w.$$=selector=>[...d.querySelectorAll(selector)];
  w.setTimeout=fn=>{const key=++sequence;timers.set(key,fn);return key;};w.clearTimeout=key=>timers.delete(key);
  w.requestAnimationFrame=fn=>{const key=++sequence;frames.set(key,fn);return key;};w.cancelAnimationFrame=key=>frames.delete(key);
  w.matchMedia=media=>{const listeners=new Set(),query={media,matches:false,listeners,addEventListener(type,fn){listeners.add(fn);},removeEventListener(type,fn){listeners.delete(fn);}};queries.push(query);return query;};
  w.ResizeObserver=class{constructor(fn){this.fn=fn;this.disconnected=false;observers.push(this);}observe(target){this.target=target;}disconnect(){this.disconnected=true;}};
  w.CSS={supports:()=>supports};w.motionAllowed=()=>allowMotion;w.announce=text=>announcements.push(text);
  w.spring=options=>{const item={...options};springs.add(item);options.onUpdate(options.from);return()=>springs.delete(item);};
  w.safeStore={get:(key,fallback)=>stored.get(key)??fallback,set:(key,value)=>{stored.set(key,value);return true;}};
  w.Blob=Blob;w.URL.createObjectURL=blob=>{const url='blob:sample-'+(++sequence);blobs.set(url,blob);return url;};w.URL.revokeObjectURL=url=>revoked.push(url);
  w.HTMLAnchorElement.prototype.click=function(){};
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true;};w.HTMLDialogElement.prototype.close=function(value){if(value!==undefined)this.returnValue=value;this.open=false;this.dispatchEvent(new w.Event('close'));};
  for(const selector of ['.reduce-track','#performance-track','#responsive-sample']){const el=w.$(selector);if(el){Object.defineProperty(el,'clientWidth',{configurable:true,value:260});el.getBoundingClientRect=()=>({width:262,height:100,left:0,top:0,right:262,bottom:100});}}
  w.eval('window.__cleanup=('+demo.setup.toString()+')();');
  return{w,d,demo,errors,timers,frames,queries,observers,springs,announcements,blobs,revoked,stored,$:w.$,
    event(selector,type){w.$(selector).dispatchEvent(new w.Event(type,{bubbles:true}));},
    finishTimers(){const callbacks=[...timers.values()];timers.clear();for(const fn of callbacks)fn();},
    frame(now){const callbacks=[...frames.values()];frames.clear();for(const fn of callbacks)fn(now);},
    motion(value){allowMotion=value;},
    cleanup(){w.__cleanup?.();},
    close(){w.__cleanup?.();w.dispatchEvent(new w.Event('pagehide'));w.close();}
  };
}

test('async states retain recovery, reset cancels a request, and teardown cancels the owned timer',()=>{
  const h=mount('async-states');
  try{
    h.$('#async-result').value='error';h.$('#async-load').click();assert.equal(h.$('#async-stage').getAttribute('aria-busy'),'true');assert.equal(h.timers.size,1);
    h.$('#async-reset').click();assert.equal(h.timers.size,0);assert.equal(h.$('#async-stage').children.length,3);assert.equal(h.$('#async-load').disabled,false);
    h.$('#async-result').value='error';h.$('#async-load').click();h.finishTimers();assert.ok(h.$('#async-recover'));assert.match(h.$('#async-status').textContent,/error/);
    h.$('#async-recover').click();h.finishTimers();assert.equal(h.$('#async-stage').children.length,3);assert.match(h.$('#async-status').textContent,/3 sample/);
    h.$('#async-load').click();h.cleanup();assert.equal(h.timers.size,0);h.$('#async-reset').click();assert.equal(h.timers.size,0);assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('offline retry preserves both submitted and newer draft text and releases pending work',()=>{
  const h=mount('offline-retry');
  try{
    h.$('#offline-note').value='First draft';h.event('#offline-form','submit');assert.equal(h.$('#offline-form').getAttribute('aria-busy'),'true');h.finishTimers();
    assert.equal(h.$('#offline-note').value,'First draft');assert.equal(h.$('#offline-retry').hidden,false);
    h.$('#offline-switch').checked=false;h.$('#offline-retry').click();h.$('#offline-note').value='Newer draft';h.finishTimers();
    assert.equal(h.$('#offline-saved-text').textContent,'First draft');assert.equal(h.$('#offline-note').value,'Newer draft');assert.match(h.$('#offline-feedback').textContent,/newer edits/);assert.equal(h.$('#offline-form').getAttribute('aria-busy'),'false');
    h.event('#offline-form','submit');assert.equal(h.timers.size,1);h.w.dispatchEvent(new h.w.Event('pagehide'));assert.equal(h.timers.size,0);assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('reduced-motion state cancels travel immediately and geometry changes do not repeat announcements',()=>{
  const h=mount('reduced-motion');
  try{
    h.$('#reduce-run').click();assert.equal(h.springs.size,1);assert.deepEqual(h.announcements,['Task complete']);
    const query=h.queries[0];query.matches=true;for(const fn of query.listeners)fn();
    assert.equal(h.springs.size,0);assert.equal(h.$('#reduce-object').style.transform,'translateX(212px)');assert.equal(h.$('#reduce-title').textContent,'Task complete.');
    h.observers[0].fn();h.observers[0].fn();assert.deepEqual(h.announcements,['Task complete']);
    h.cleanup();assert.equal(query.listeners.size,0);assert.equal(h.observers[0].disconnected,true);h.$('#reduce-run').click();assert.equal(h.$('#reduce-title').textContent,'Task complete.');assert.equal(h.springs.size,0);assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('keyboard review resets the previous dialog result before an Escape dismissal',()=>{
  const h=mount('keyboard-focus');
  try{
    h.$('#focus-review').click();h.$('#focus-dialog').close('create');assert.match(h.$('#focus-result').textContent,/Project created/);
    h.$('#focus-review').click();h.$('#focus-dialog').close();assert.match(h.$('#focus-result').textContent,/Review closed/);assert.equal(h.d.activeElement,h.$('#focus-review'));
    h.cleanup();h.$('#focus-review').click();assert.equal(h.$('#focus-dialog').open,false);assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('the rAF lab stops on host pause, keeps truthful partial measurements, and never restarts implicitly',()=>{
  const h=mount('performance-lab');
  try{
    h.$('#performance-start').click();h.frame(0);h.frame(16);assert.equal(h.frames.size,1);
    h.d.documentElement.dataset.paused='true';h.w.dispatchEvent(new h.w.CustomEvent('retouch-visibility',{detail:{paused:true}}));
    assert.equal(h.frames.size,0);assert.equal(h.$('#performance-count').textContent,'1');assert.match(h.$('#performance-status').textContent,/partial/);assert.equal(h.$('#performance-start').disabled,false);
    h.$('#performance-start').click();assert.equal(h.frames.size,0);
    h.d.documentElement.dataset.paused='false';h.w.dispatchEvent(new h.w.CustomEvent('retouch-visibility',{detail:{paused:false}}));assert.equal(h.frames.size,0);
    h.motion(false);h.$('#performance-start').click();h.frame(100);h.frame(116);h.frame(2100);assert.equal(h.frames.size,0);assert.equal(h.$('#performance-count').textContent,'2');assert.equal(h.$('#performance-object').style.transform,'translateX(0)');assert.match(h.$('#performance-status').textContent,/remained still/);
    h.$('#performance-start').click();h.cleanup();assert.equal(h.frames.size,0);assert.ok(h.observers.every(item=>item.disconnected));h.$('#performance-start').click();assert.equal(h.frames.size,0);assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('responsive lab reports actual content breakpoints and its layout fallback honestly',()=>{
  for(const supports of [true,false]){
    const h=mount('responsive-lab',{supports});
    try{
      Object.defineProperty(h.$('#responsive-sample'),'clientWidth',{value:480});h.$('#responsive-sample').getBoundingClientRect=()=>({width:482});h.observers[0].fn();
      assert.equal(h.$('#responsive-actual').textContent,'482 px');assert.equal(h.$('#responsive-mode').textContent,supports?'Split / compact':'Automatic grid');
      h.$('#responsive-width').value='320';h.event('#responsive-width','input');assert.equal(h.$('#responsive-sample').style.width,'320px');h.$('#responsive-action').click();assert.match(h.$('#responsive-status').textContent,/sample session/);
      h.cleanup();assert.equal(h.observers[0].disconnected,true);h.$('#responsive-width').value='600';h.event('#responsive-width','input');assert.equal(h.$('#responsive-sample').style.width,'320px');assert.deepEqual(h.errors,[]);
    }finally{h.close();}
  }
});

test('manual QA exports all eight self-reported checks and releases pending object URLs on exit',async()=>{
  const h=mount('visual-qa');
  try{
    const item=h.$('[data-qa="keyboard"]');item.checked=true;item.dispatchEvent(new h.w.Event('change'));
    h.$('#qa-notes').value='390 px: focused field remains visible.';h.event('#qa-notes','change');h.$('#qa-export').click();
    const report=JSON.parse(await [...h.blobs.values()][0].text());assert.equal(report.automatedAuditPerformed,false);assert.equal(report.checks.length,8);assert.equal(report.completed,1);assert.equal(report.notes,h.$('#qa-notes').value);
    assert.equal(h.timers.size,1);h.cleanup();assert.equal(h.timers.size,0);assert.equal(h.revoked.length,1);h.$('#qa-export').click();assert.equal(h.blobs.size,1);assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('handoff export contains actual Markdown lines and disposes its download resources',async()=>{
  const h=mount('process-workbench');
  try{
    h.$('#process-download').click();const text=await [...h.blobs.values()][0].text();
    assert.ok(text.startsWith('# UI/UX handoff brief\n\n## Problem\n'));assert.ok(text.includes('\n## Delivery note\n'));assert.match(h.$('#process-status').textContent,/download requested/);
    assert.equal(h.timers.size,1);h.cleanup();assert.equal(h.timers.size,0);assert.equal(h.revoked.length,1);h.$('#process-download').click();assert.equal(h.blobs.size,1);assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('heuristic repairs preserve input, validate full email, and expose a functional scoped shortcut',()=>{
  const h=mount('heuristic-review');
  try{
    h.$('#heuristic-choice').value='prevention';h.event('#heuristic-choice','change');h.$('#heuristic-email').value='alex@';h.$('#heuristic-repair').click();assert.equal(h.$('#heuristic-email').value,'alex@');
    h.$('#heuristic-specimen .btn-primary').click();assert.equal(h.$('#heuristic-email').getAttribute('aria-invalid'),'true');assert.match(h.$('#heuristic-result').textContent,/complete email/);
    h.$('#heuristic-email').value='alex@example.com';h.$('#heuristic-specimen .btn-primary').click();assert.match(h.$('#heuristic-result').textContent,/No invitation is sent/);
    h.$('#heuristic-choice').value='efficiency';h.event('#heuristic-choice','change');h.$('#heuristic-repair').click();h.$('#heuristic-repair').focus();
    h.$('#heuristic-repair').dispatchEvent(new h.w.KeyboardEvent('keydown',{key:'k',ctrlKey:true,bubbles:true,cancelable:true}));assert.equal(h.d.activeElement,h.$('#heuristic-specimen .btn-primary'));assert.match(h.$('#heuristic-result').textContent,/clear local result/);
    h.cleanup();h.$('#heuristic-result').textContent='Disposed';h.d.dispatchEvent(new h.w.KeyboardEvent('keydown',{key:'k',ctrlKey:true,bubbles:true}));assert.equal(h.$('#heuristic-result').textContent,'Disposed');assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});
