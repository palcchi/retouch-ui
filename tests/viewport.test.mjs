import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {JSDOM} from 'jsdom';

const source=await readFile(new URL('../src/playground-viewport.js',import.meta.url),'utf8');

function fixture({withVisualViewport=true}={}){
  const dom=new JSDOM('<main><input id="outside"><button id="other">Other</button></main><dialog id="pg-inspector" open><div id="pg-inspector-body"><input id="field" value="abcdef"><textarea id="note">A note</textarea><input id="readonly" readonly><input id="range" type="range"><div id="editor" contenteditable="true" tabindex="0">Editable text</div></div></dialog>',{runScripts:'outside-only',pretendToBeVisual:true});
  const {window}=dom,document=window.document,root=document.documentElement,frames=new Map(),scrolls=[],changes=[];
  let frameId=0;
  window.innerWidth=390;window.innerHeight=800;
  window.requestAnimationFrame=callback=>{const id=++frameId;frames.set(id,callback);return id;};
  window.cancelAnimationFrame=id=>frames.delete(id);
  const viewport=new window.EventTarget();Object.assign(viewport,{width:390,height:800,offsetTop:0,scale:1});
  if(withVisualViewport)Object.defineProperty(window,'visualViewport',{value:viewport,configurable:true});
  const rect=(top,bottom)=>({left:10,right:350,top,bottom,width:340,height:bottom-top,x:10,y:top});
  document.querySelector('#pg-inspector-body').getBoundingClientRect=()=>rect(70,730);
  for(const element of document.querySelectorAll('input,textarea,[contenteditable]'))element.getBoundingClientRect=()=>rect(110,145);
  window.Element.prototype.scrollIntoView=function(options){scrolls.push({element:this,options});};
  window.eval(source.replace(/^export /gm,'')+'\nwindow.bindPlaygroundViewport=bindPlaygroundViewport;');
  const controller=new window.AbortController();
  const cleanup=window.bindPlaygroundViewport({signal:controller.signal,onKeyboardChange:(open,geometry)=>changes.push({open,...geometry})});
  const $=selector=>document.querySelector(selector);
  const flush=()=>{const queued=[...frames.values()];frames.clear();for(const callback of queued)callback(0);};
  const resize=(values={})=>{Object.assign(viewport,values);viewport.dispatchEvent(new window.Event('resize'));};
  const windowResize=(width,height)=>{window.innerWidth=width;window.innerHeight=height;window.dispatchEvent(new window.Event('resize'));};
  const property=name=>root.style.getPropertyValue('--pg-'+name);
  return {window,document,root,viewport,frames,scrolls,changes,controller,cleanup,$,flush,resize,windowResize,property,
    dispose(){cleanup();window.close();}
  };
}

test('keyboard detection uses editable focus and an unedited baseline, and dismissal restores geometry',()=>{
  const f=fixture();
  try{
    assert.equal(f.frames.size,1);f.flush();assert.equal(f.property('visual-height'),'800px');
    f.$('#field').focus();f.flush();assert.equal(f.root.classList.contains('pg-keyboard-open'),false);
    f.resize({height:480,offsetTop:20});f.viewport.dispatchEvent(new f.window.Event('scroll'));
    assert.equal(f.frames.size,1,'Viewport events share one queued animation frame.');f.flush();
    assert.equal(f.root.classList.contains('pg-keyboard-open'),true);assert.equal(f.property('visual-height'),'480px');
    assert.equal(f.property('visual-top'),'20px');assert.equal(f.property('keyboard-inset'),'320px');
    assert.deepEqual(f.changes.map(change=>change.open),[true]);
    f.$('#other').focus();f.flush();assert.equal(f.root.classList.contains('pg-keyboard-open'),false);
    f.$('#field').focus();f.flush();assert.equal(f.root.classList.contains('pg-keyboard-open'),true,'An early blur must not replace the baseline with keyboard height.');
    f.resize({height:800,offsetTop:0});f.flush();assert.equal(f.root.classList.contains('pg-keyboard-open'),false);
    assert.equal(f.property('visual-height'),'800px');assert.equal(f.property('keyboard-inset'),'0px');
    assert.equal(f.document.activeElement,f.$('#field'));
  }finally{f.dispose();}
});

test('pinch zoom preserves unzoomed geometry and existing keyboard treatment without forced scrolling',()=>{
  const f=fixture();
  try{
    f.flush();f.resize({scale:2,height:400,width:195,offsetTop:90});f.flush();
    assert.equal(f.property('visual-height'),'800px');assert.equal(f.property('visual-top'),'0px');
    assert.equal(f.root.classList.contains('pg-keyboard-open'),false);assert.equal(f.scrolls.length,0);
    f.resize({scale:1,height:800,width:390,offsetTop:0});f.flush();f.$('#field').focus();f.flush();
    f.resize({height:480,offsetTop:12});f.flush();assert.equal(f.root.classList.contains('pg-keyboard-open'),true);
    f.$('#field').getBoundingClientRect=()=>({top:700,bottom:740,width:100,height:40});
    f.resize({scale:2,height:240,width:195,offsetTop:80});f.viewport.dispatchEvent(new f.window.Event('scroll'));f.flush();
    assert.equal(f.property('visual-height'),'480px');assert.equal(f.property('visual-top'),'12px');
    assert.equal(f.property('keyboard-inset'),'320px');assert.equal(f.root.classList.contains('pg-keyboard-open'),true);
    assert.equal(f.scrolls.length,0);assert.equal(f.document.activeElement,f.$('#field'));
    f.$('#other').focus();f.flush();assert.equal(f.root.classList.contains('pg-keyboard-open'),false);
    assert.equal(f.property('keyboard-inset'),'0px');assert.equal(f.property('visual-height'),'480px');
    f.resize({scale:1,height:800,width:390,offsetTop:0});f.flush();assert.equal(f.property('visual-height'),'800px');
  }finally{f.dispose();}
});

test('only a clipped inspector editor is revealed after viewport events, without focus, caret, or scroll loops',()=>{
  const f=fixture();
  try{
    f.flush();f.$('#outside').focus();f.flush();f.resize({height:480});f.flush();assert.equal(f.scrolls.length,0);
    const field=f.$('#field');field.focus();field.setSelectionRange(2,4);f.flush();assert.equal(f.scrolls.length,0,'Focus alone does not force scrolling.');
    f.viewport.dispatchEvent(new f.window.Event('scroll'));f.flush();assert.equal(f.scrolls.length,0,'An already-visible editor needs no scrolling.');
    field.getBoundingClientRect=()=>({top:650,bottom:690,width:100,height:40});f.resize({height:460});f.flush();
    assert.equal(f.scrolls.length,1);assert.equal(f.scrolls[0].element,field);
    assert.deepEqual({...f.scrolls[0].options},{block:'nearest',inline:'nearest',behavior:'instant'});
    assert.equal(f.document.activeElement,field);assert.equal(field.selectionStart,2);assert.equal(field.selectionEnd,4);
    f.viewport.dispatchEvent(new f.window.Event('scroll'));f.flush();assert.equal(f.scrolls.length,1,'The resulting viewport scroll must not retrigger the same reveal.');
  }finally{f.dispose();}
});

test('small height changes, noneditable controls, desktop width, and orientation changes do not mimic a keyboard',()=>{
  const f=fixture();
  try{
    f.flush();f.$('#field').focus();f.flush();f.resize({height:700});f.flush();assert.equal(f.root.classList.contains('pg-keyboard-open'),false);
    f.$('#readonly').focus();f.resize({height:450});f.flush();assert.equal(f.root.classList.contains('pg-keyboard-open'),false);
    f.$('#range').focus();f.resize({height:300});f.flush();assert.equal(f.root.classList.contains('pg-keyboard-open'),false);
    f.resize({height:800});f.flush();f.$('#field').focus();f.flush();f.resize({height:480});f.flush();assert.equal(f.root.classList.contains('pg-keyboard-open'),true);
    f.resize({width:844,height:390});f.windowResize(844,390);f.flush();assert.equal(f.root.classList.contains('pg-keyboard-open'),false,'A landscape viewport must not use a portrait baseline.');
    f.$('#other').focus();f.flush();f.$('#editor').focus();f.flush();f.resize({height:250});f.flush();assert.equal(f.root.classList.contains('pg-keyboard-open'),true,'Contenteditable text can open a keyboard.');
    f.resize({width:1200,height:200});f.windowResize(1200,800);f.flush();assert.equal(f.root.classList.contains('pg-keyboard-open'),false);
  }finally{f.dispose();}
});

test('without visualViewport the helper uses window height and handles keyboard dismissal',()=>{
  const f=fixture({withVisualViewport:false});
  try{
    f.flush();assert.equal(f.property('visual-height'),'800px');f.$('#note').focus();f.flush();
    f.windowResize(390,470);f.flush();assert.equal(f.property('visual-height'),'470px');
    assert.equal(f.property('visual-top'),'0px');assert.equal(f.property('keyboard-inset'),'330px');assert.equal(f.root.classList.contains('pg-keyboard-open'),true);
    f.windowResize(390,800);f.flush();assert.equal(f.root.classList.contains('pg-keyboard-open'),false);assert.equal(f.document.activeElement,f.$('#note'));
  }finally{f.dispose();}
});

test('abort and repeated cleanup cancel pending frames and release listeners, variables, and keyboard state',()=>{
  const f=fixture();
  try{
    f.flush();f.$('#field').focus();f.resize({height:480});f.flush();assert.equal(f.root.classList.contains('pg-keyboard-open'),true);
    f.resize({height:450});assert.equal(f.frames.size,1);const notifications=f.changes.length;
    f.controller.abort();assert.equal(f.frames.size,0);f.cleanup();f.cleanup();
    assert.equal(f.root.classList.contains('pg-keyboard-open'),false);
    for(const property of ['visual-height','visual-top','keyboard-inset'])assert.equal(f.property(property),'');
    f.resize({height:800});f.viewport.dispatchEvent(new f.window.Event('scroll'));f.windowResize(390,800);f.$('#other').focus();
    assert.equal(f.frames.size,0);assert.equal(f.changes.length,notifications);
    const alreadyAborted=new f.window.AbortController();alreadyAborted.abort();
    f.window.bindPlaygroundViewport({signal:alreadyAborted.signal})();assert.equal(f.frames.size,0);
  }finally{f.dispose();}
});

test('editable focus inside a known preview iframe gets keyboard geometry without reading or replacing its draft',()=>{
  const f=fixture();
  try{
    f.flush();const frame=f.document.createElement('iframe');frame.dataset.demo='form-fields';f.$('#pg-inspector-body').append(frame);
    const field=frame.contentDocument.createElement('textarea');field.value='A preserved draft';frame.contentDocument.body.append(field);
    frame.getBoundingClientRect=()=>({top:100,bottom:700,left:0,right:390,width:390,height:600});field.getBoundingClientRect=()=>({top:500,bottom:550,width:200,height:50});
    const scrolls=[];field.scrollIntoView=options=>scrolls.push(options);field.focus();field.setSelectionRange(2,5);
    f.window.dispatchEvent(new f.window.MessageEvent('message',{source:frame.contentWindow,data:{type:'retouch-editor-focus',editing:true}}));f.flush();
    f.resize({height:480});f.flush();assert.equal(f.root.classList.contains('pg-keyboard-open'),true);assert.equal(scrolls.length,1);
    assert.equal(frame.contentDocument.activeElement,field);assert.equal(field.value,'A preserved draft');assert.equal(field.selectionStart,2);assert.equal(field.selectionEnd,5);
    f.resize({scale:2,height:240});f.flush();assert.equal(scrolls.length,1);assert.equal(f.property('visual-height'),'480px');
  }finally{f.dispose();}
});
