import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {demoRuntime} from '../src/runtime.js';

test('offscreen springs stop scheduling frames, resume retained state, and settle reduced motion once',()=>{
  const dom=new JSDOM('<div id="demo-announcement"></div>',{runScripts:'outside-only',pretendToBeVisual:true});
  const w=dom.window,frames=new Map();let sequence=0,clock=0,completed=0,position=0;
  w.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}});
  w.requestAnimationFrame=fn=>{const id=++sequence;frames.set(id,fn);return id;};w.cancelAnimationFrame=id=>frames.delete(id);
  const advance=()=>{clock+=16;const current=[...frames.values()];frames.clear();current.forEach(fn=>fn(clock));};
  const settings=data=>w.dispatchEvent(new w.MessageEvent('message',{source:w,data:{type:'retouch-settings',...data}}));
  try{
    w.eval('('+demoRuntime.toString()+')();');
    w.spring({from:0,to:100,onUpdate:value=>position=value,onComplete:()=>completed++});advance();advance();assert.ok(position>0&&position<100);
    settings({paused:true});const held=position;assert.equal(frames.size,0);advance();assert.equal(position,held);
    settings({paused:false});assert.equal(frames.size,1);advance();advance();assert.ok(position>held);
    settings({motion:'reduce'});assert.equal(frames.size,0);assert.equal(position,100);assert.equal(completed,1);
    settings({motion:'reduce'});assert.equal(completed,1);
    settings({compact:false,surface:'transparent'});assert.equal(w.compact,false);assert.equal(w.document.documentElement.dataset.surface,'transparent');
  }finally{w.close();}
});

test('only unconsumed Escape crosses from a live preview to its parent inspector',()=>{
  const dom=new JSDOM('<button id="choice">Choose</button>',{runScripts:'outside-only',pretendToBeVisual:true});
  const w=dom.window,messages=[];w.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}});
  Object.defineProperty(w,'parent',{value:{postMessage:message=>messages.push(message)}});
  try{
    w.eval('('+demoRuntime.toString()+')();');
    const choice=w.document.querySelector('#choice');
    choice.addEventListener('keydown',event=>{if(choice.dataset.open==='true'){event.preventDefault();event.stopPropagation();} });
    choice.dataset.open='true';choice.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));assert.equal(messages.length,0);
    choice.dataset.open='false';choice.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));assert.equal(messages.length,1);assert.equal(messages[0].type,'retouch-preview-escape');
  }finally{w.close();}
});

test('an embedded popup docks help until it closes without sending field contents',async()=>{
  const dom=new JSDOM('<main id="demo-root"><button aria-haspopup="listbox" aria-expanded="false">Choose</button><input value="private draft"><input type="range"><section data-pip-protect hidden>Share actions</section><div role="dialog" hidden>Dialog actions</div></main>',{runScripts:'outside-only',pretendToBeVisual:true});
  const w=dom.window,messages=[];
  w.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}});
  Object.defineProperty(w,'parent',{value:{postMessage:message=>messages.push(message)}});
  const button=w.document.querySelector('button');button.getClientRects=()=>[{width:100,height:40}];
  const tick=()=>new Promise(resolve=>setTimeout(resolve,25));
  try{
    w.eval('('+demoRuntime.toString()+')();');
    button.setAttribute('aria-expanded','true');await tick();
    assert.deepEqual(JSON.parse(JSON.stringify(messages.at(-1))),{type:'retouch-editor-focus',editing:true});
    button.setAttribute('aria-expanded','false');await tick();
    assert.deepEqual(JSON.parse(JSON.stringify(messages.at(-1))),{type:'retouch-editor-focus',editing:false});
    for(const selector of ['[data-pip-protect]','[role="dialog"]']){
      const panel=w.document.querySelector(selector);panel.getClientRects=()=>[{width:200,height:100}];
      panel.hidden=false;await tick();assert.equal(messages.at(-1).editing,true);
      panel.hidden=true;await tick();assert.equal(messages.at(-1).editing,false);
    }
    w.document.querySelector('input[type="range"]').focus();
    assert.equal(messages.at(-1).editing,true,'Focused sliders protect their controls and labels.');
    button.focus();await tick();assert.equal(messages.at(-1).editing,false);
    w.document.querySelector('input').focus();
    assert.equal(messages.at(-1).editing,true);
    assert.equal(JSON.stringify(messages).includes('private draft'),false);
    w.dispatchEvent(new w.Event('blur'));assert.equal(messages.at(-1).editing,false);
    w.dispatchEvent(new w.PageTransitionEvent('pagehide'));
    const count=messages.length;button.setAttribute('aria-expanded','true');await tick();
    assert.equal(messages.length,count,'Disposed frames stop observing popup state.');
  }finally{w.close();}
});
