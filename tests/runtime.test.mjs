import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {JSDOM,VirtualConsole} from 'jsdom';
import {demos,libraryDemos,byId,orderedDemos,sourceModules} from '../src/catalog.js';
import {buildDemoDocument,demoBaseCSS,demoRuntime,sourceAttributionHeader} from '../src/runtime.js';
import {renderCredits} from '../src/credits.js';
import {mountNavbarAccount,mountAcademyAccount} from '../src/academy-account.js';
import {icon,categories} from '../src/icons.js';
import {handbookTopics} from '../src/handbook-data.js';
import {formatHTML,formatCSS} from '../src/code-format.js';
import {loadLibraryPreview,mountLibraryInspector} from '../src/library-inspector.js';

// These DOM checks catch initialization and host integration failures.
// Layout, pointer physics, visual quality, and native browser accessibility
// still require rendered browser checks; unsupported APIs below are test shims.
function shims(window,{mobile=false}={}){
  const mediaQueries=new Map();
  window.matchMedia=query=>{
    if(!mediaQueries.has(query)){
      const media=new window.EventTarget();
      Object.assign(media,{matches:query.includes('reduced-motion')||(query.includes('max-width')&&mobile),media:query,setMatches(value){
        if(this.matches===value)return;
        this.matches=value;
        const event=new window.Event('change');Object.assign(event,{matches:value,media:query});this.dispatchEvent(event);
      }});
      mediaQueries.set(query,media);
    }
    return mediaQueries.get(query);
  };
  window.ResizeObserver=class{constructor(callback){this.callback=callback;}observe(target){queueMicrotask(()=>this.callback([{target,contentRect:{width:400,height:300}}]));}disconnect(){}unobserve(){}};
  window.IntersectionObserver=class{observe(){}disconnect(){}unobserve(){}};
  window.CSS={supports:()=>true,escape:value=>String(value).replace(/[^a-z0-9_-]/gi,'\\$&')};
  window.Element.prototype.animate=function(){return{finished:Promise.resolve(),cancel(){},finish(){},pause(){},play(){},playState:'finished'};};
  window.Element.prototype.scrollIntoView=function(){};
  window.Element.prototype.scrollTo=function(){};
  window.Element.prototype.setPointerCapture=function(){};
  window.Element.prototype.releasePointerCapture=function(){};
  window.Element.prototype.hasPointerCapture=()=>false;
  window.scrollTo=()=>{};
  window.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','');};
  window.HTMLDialogElement.prototype.close=function(value=''){this.returnValue=value;this.removeAttribute('open');this.dispatchEvent(new window.Event('close'));};
  window.SVGElement.prototype.getTotalLength=()=>100;
  window.SVGElement.prototype.getPointAtLength=value=>({x:value,y:value});
  window.URL.createObjectURL=()=> 'blob:retouch-test';
  window.URL.revokeObjectURL=()=>{};
  window.document.execCommand=()=>true;
  Object.defineProperty(window.navigator,'clipboard',{value:{writeText:async()=>{throw new Error('Clipboard unavailable in test');}}});
}
const tick=()=>new Promise(resolve=>setTimeout(resolve,15));
function consoleFor(errors){
  const output=new VirtualConsole();
  output.on('jsdomError',error=>{if(error.type!=='not-implemented')errors.push(error.cause?.message||error.message);});
  return output;
}

test('all standalone examples initialize in full and compact mode without script errors',async()=>{
  for(const demo of demos)for(const compact of [false,true]){
    const errors=[];
    const html=buildDemoDocument(demo,{motion:'reduce',compact}).replace(/<style>[\s\S]*?<\/style>/g,'');
    const dom=new JSDOM(html,{url:'https://retouch.example/'+demo.id,runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:consoleFor(errors),beforeParse:shims});
    try{
      await tick();
      assert.deepEqual(errors,[],demo.id+' (compact='+compact+'): '+errors.join('; '));
      assert.ok(dom.window.document.querySelector('#demo-root')?.children.length,demo.id+': missing specimen');
    }finally{dom.window.close();}
  }
});

async function createHost(hash='#/explore',mobile=false){
  const errors=[];
  const [app,content]=await Promise.all(['app.js','content.js'].map(file=>readFile(new URL('../src/'+file,import.meta.url),'utf8')));
  const dom=new JSDOM('<a class="skip-link" href="#main">Skip navigation</a><div id="app"></div><div id="site-status" role="status"></div>',{url:'https://retouch.example/'+hash,runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:consoleFor(errors)});
  const window=dom.window;shims(window,{mobile});
  Object.assign(window,{demos,libraryDemos,byId,orderedDemos,sourceModules,buildDemoDocument,demoBaseCSS,demoRuntime,icon,categories,handbookTopics,formatHTML,formatCSS,loadLibraryPreview,mountLibraryInspector,renderCredits,mountNavbarAccount,mountAcademyAccount});
  window.eval('(function(){'+content.replace(/^import .*;\s*$/mg,'').replace(/\bexport /g,'')+'\nObject.assign(window,{renderSkill,renderTokens,renderGuide,renderStacks,bindContent});})();');
  window.eval(app.replace(/^import .*;\s*$/mg,'').replace(/\bexport /g,''));
  await tick();
  return{dom,window,document:window.document,errors};
}
test('loading more examples preserves existing interactive frame nodes',async()=>{
  const {dom,document,errors}=await createHost();
  try{
    const frame=document.querySelector('.demo-cover iframe');
    frame.dataset.testState='user-interaction';
    const initial=document.querySelectorAll('.demo-card').length;
    document.querySelector('#load-more').click();
    assert.equal(document.querySelectorAll('.demo-card').length,initial+12);
    assert.equal(document.querySelector('.demo-cover iframe'),frame);
    assert.equal(frame.dataset.testState,'user-interaction');
    assert.deepEqual(errors,[]);
  }finally{dom.window.close();}
});
test('preview sizing accepts its mounted frame and current width without replacing live state',async()=>{
  const {dom,document,window,errors}=await createHost('#/category/flows');
  try{
    const frame=document.querySelector('iframe[data-demo]'),card=frame.closest('.demo-card'),child=frame.contentWindow;
    Object.defineProperty(frame,'clientWidth',{configurable:true,value:400});
    frame.dataset.testDraft='Keep this work';
    const resize=(data,source=child)=>window.dispatchEvent(new window.MessageEvent('message',{source,data:{type:'retouch-preview-resize',width:400,compact:true,...data}}));
    resize({height:680});assert.equal(card.style.getPropertyValue('--demo-height'),'680px');
    resize({height:900},window);assert.equal(card.style.getPropertyValue('--demo-height'),'680px','An unrelated sender cannot resize a preview.');
    resize({height:900,width:390});assert.equal(card.style.getPropertyValue('--demo-height'),'680px','An obsolete measurement from another width is ignored.');
    resize({height:NaN});resize({height:-1});resize({height:900,compact:false});
    assert.equal(card.style.getPropertyValue('--demo-height'),'680px');
    card.querySelector('.demo-open').click();await tick();
    assert.equal(document.querySelector('#live-demo'),frame);assert.equal(frame.contentWindow,child);
    resize({height:850,compact:false});
    assert.equal(frame.parentElement.style.getPropertyValue('--lib-content-height'),'850px');
    resize({height:120,compact:true});
    assert.equal(frame.parentElement.style.getPropertyValue('--lib-content-height'),'850px','Late gallery measurements cannot shrink the inspected view.');
    assert.equal(frame.dataset.testDraft,'Keep this work');assert.deepEqual(errors,[]);
  }finally{dom.window.close();}
});
test('mobile navigation hands focus back on the current route and search shortcut',async()=>{
  const {dom,window,document,errors}=await createHost('#/explore',true);
  try{
    document.querySelector('#menu-toggle').click();
    const link=document.querySelector('#sidebar a[data-route="explore"]');link.focus();link.click();await tick();
    assert.equal(document.querySelector('#sidebar').classList.contains('open'),false);
    assert.equal(document.activeElement.id,'main');
    document.querySelector('#menu-toggle').click();
    document.querySelector('#close-menu').dispatchEvent(new window.KeyboardEvent('keydown',{key:'k',ctrlKey:true,bubbles:true}));
    assert.equal(document.querySelector('#site-area').inert,false);
    assert.equal(document.activeElement.id,'catalog-search');
    assert.equal(document.querySelector('#open-search').getAttribute('aria-label'),'Search examples');
    assert.deepEqual(errors,[]);
  }finally{dom.window.close();}
});
test('navigation breakpoint changes transfer only focus that would become hidden or inert',async()=>{
  const {dom,window,document,errors}=await createHost('#/explore');
  try{
    const media=window.matchMedia('(max-width:900px)'),menu=document.querySelector('#menu-toggle'),sidebar=document.querySelector('#sidebar'),link=sidebar.querySelector('a[data-route="explore"]'),primary=document.querySelector('.topnav [aria-current="page"]'),search=document.querySelector('#catalog-search');
    link.focus();media.setMatches(true);
    assert.equal(sidebar.inert,true);assert.equal(document.activeElement,menu);
    media.setMatches(false);assert.equal(document.activeElement,primary);

    search.focus();media.setMatches(true);assert.equal(document.activeElement,search);media.setMatches(false);assert.equal(document.activeElement,search);
    for(const selector of ['#close-menu','.mobile-sidebar-head .brand']){
      media.setMatches(true);menu.click();document.querySelector(selector).focus();media.setMatches(false);
      assert.equal(document.activeElement,primary,selector+' transfers to the active primary destination');
      assert.equal(sidebar.classList.contains('open'),false);assert.equal(sidebar.inert,false);assert.equal(document.querySelector('.topbar').inert,false);
    }
    media.setMatches(true);menu.click();link.focus();media.setMatches(false);
    assert.equal(document.activeElement,link,'A sidebar link remains usable in the desktop library.');

    // Playground deliberately hides the desktop sidebar, unlike library pages.
    document.documentElement.dataset.page='playground';media.setMatches(true);menu.click();link.focus();media.setMatches(false);
    assert.equal(document.activeElement,primary,'The hidden Playground sidebar hands focus to the primary navigation.');
    assert.deepEqual(errors,[]);
  }finally{dom.window.close();}
});
test('shared guideline sections resolve without relying on an intercepted click',async()=>{
  const {dom,document,errors}=await createHost('#/guide?section=motion');
  try{
    assert.ok(document.querySelector('#guide-motion'));
    assert.notEqual(document.querySelector('h1')?.textContent,'Example not found.');
    assert.equal(document.querySelector('[data-scroll="guide-motion"]').getAttribute('href'),'#/guide?section=motion');
    assert.deepEqual(errors,[]);
  }finally{dom.window.close();}
});
test('clipboard fallback returns focus and reports the actual copy result',async()=>{
  const {dom,document,errors}=await createHost('#/example/spring-lab');
  try{
    document.querySelector('#tab-code').click();
    const button=document.querySelector('[data-copy-component]');button.focus();button.click();await tick();
    assert.equal(document.activeElement,button);
    assert.equal(document.querySelector('#site-status').textContent,'Copied to clipboard.');
    assert.deepEqual(errors,[]);
  }finally{dom.window.close();}
});
test('the component action copies the complete attributed standalone export',async()=>{
  const {dom,window,document,errors}=await createHost('#/example/shape-morph');
  const demo=byId.get('shape-morph');
  const copied=[];
  window.navigator.clipboard.writeText=async text=>{copied.push(text);};
  try{
    document.querySelector('#tab-code').click();
    document.querySelector('[data-copy-component]').click();await tick();
    assert.equal(copied.at(-1),buildDemoDocument(demo,{standalone:true}));
    assert.equal(document.querySelector('.lib-source-actions a[download]').getAttribute('href'),'./examples/shape-morph.html');
    assert.match(document.querySelector('#panel-code [data-source-context]').textContent,/currently ships as HTML, CSS and JavaScript/);
    assert.equal(document.querySelector('#panel-code a[href="#/implementations"]').textContent,'Explore the 4 patterns with framework implementations.');
    assert.deepEqual(errors,[]);
  }finally{dom.window.close();}
});

test('library inspection preserves the iframe, local edits, scroll collection, and opener focus',async()=>{
  const {dom,window,document,errors}=await createHost('#/category/foundations');
  try{
    const card=document.querySelector('.demo-card'),frame=card.querySelector('iframe'),opener=card.querySelector('.demo-meta-bottom a');
    frame.srcdoc='<textarea>A draft</textarea>';
    const child=frame.contentDocument,field=child.createElement('textarea');field.value='Keep this draft';child.body.append(field);
    const context=frame.contentWindow,srcdoc=frame.srcdoc,id=frame.dataset.demo;
    opener.focus();opener.click();await tick();
    assert.equal(document.querySelector('#live-demo'),frame);assert.equal(frame.contentWindow,context);assert.equal(frame.contentDocument,child);assert.equal(field.value,'Keep this draft');
    document.querySelector('#tab-code').click();document.querySelector('#tab-guide').click();document.querySelector('#tab-preview').click();
    assert.equal(frame.srcdoc,srcdoc);assert.equal(frame.contentWindow,context);
    window.location.hash='#/category/foundations';await tick();
    assert.equal(document.querySelector('iframe[data-demo="'+id+'"]'),frame);assert.equal(field.value,'Keep this draft');assert.equal(document.activeElement,opener);
    assert.equal(card.querySelector('dialog').open,true);assert.equal(card.querySelector('dialog').hasAttribute('data-inspecting'),false);assert.equal(document.body.style.overflow,'');
    assert.deepEqual(errors,[]);
  }finally{dom.window.close();}
});

test('library coach navigation moves focus out of hidden content and preserves preview speed',async()=>{
  const {dom,document,window,errors}=await createHost('#/example/shape-morph');
  try{
    const frame=document.querySelector('#live-demo'),sent=[];
    frame.contentWindow.postMessage=message=>sent.push(message);
    const speed=document.querySelector('#preview-speed');speed.value='0.5';speed.dispatchEvent(new window.Event('change',{bubbles:true}));
    document.querySelector('[data-pip-toggle]').click();
    const guide=document.querySelector('[data-pip-guide]');guide.focus();guide.click();
    assert.equal(document.activeElement.id,'tab-guide');assert.equal(document.querySelector('.pg-companion').hidden,true);
    document.querySelector('#tab-preview').click();assert.equal(sent.at(-1).speed,.5);assert.equal(speed.value,'0.5');
    let parent=null;document.execCommand=()=>{parent=document.activeElement.closest('dialog');return !!parent;};
    document.querySelector('#tab-code').click();document.querySelector('[data-copy-component]').focus();document.querySelector('[data-copy-component]').click();await tick();
    assert.equal(parent,document.querySelector('dialog[data-inspecting]'));assert.deepEqual(errors,[]);
  }finally{dom.window.close();}
});

test('direct example links are not excluded by a restored search query',async()=>{
  const {dom,document,window,errors}=await createHost('#/category/foundations');
  try{
    const target=demos.find(d=>d.category==='foundations'&&!d.title.toLowerCase().includes('theme'));
    const search=document.querySelector('#catalog-search');search.value='theme';search.dispatchEvent(new window.Event('input',{bubbles:true}));
    window.location.hash='#/handbook';await tick();window.location.hash='#/example/'+target.id+'?tab=guide';await tick();
    assert.equal(document.querySelector('#live-demo')?.dataset.demo,target.id);assert.equal(document.querySelector('#panel-guide').hidden,false);assert.deepEqual(errors,[]);
  }finally{dom.window.close();}
});

test('a stalled preview can retry in the same frame and only reports ready after setup',async()=>{
  const {dom,document,window,errors}=await createHost('#/example/dock-magnification');
  try{
    const frame=document.querySelector('#live-demo'),stage=frame.parentElement;
    const timer=window.setTimeout.bind(window);
    let expire;
    window.setTimeout=(callback,delay,...args)=>{
      if(delay===7000){expire=callback;return 0;}
      return timer(callback,delay,...args);
    };
    document.querySelector('#reset-demo').click();
    assert.equal(stage.dataset.previewState,'loading');
    frame.dispatchEvent(new window.Event('load'));
    assert.equal(stage.dataset.previewState,'loading','An initial about:blank load does not prove setup.');
    expire();
    assert.equal(stage.dataset.previewState,'error');
    stage.querySelector('[data-preview-retry]').click();
    assert.equal(stage.dataset.previewState,'loading');
    assert.equal(document.querySelector('#live-demo'),frame);
    frame.contentDocument.documentElement.dataset.previewReady='true';
    frame.dispatchEvent(new window.Event('load'));
    assert.equal(stage.dataset.previewState,'ready');
    assert.deepEqual(errors,[]);
  }finally{dom.window.close();}
});

test('a spatial study still opens from a historical direct link and closes to the full catalog',async()=>{
  const {dom,document,errors}=await createHost('#/example/spatial-camera');
  try{
    assert.equal(document.querySelector('#live-demo').dataset.demo,'spatial-camera');
    assert.ok(document.querySelector('[data-pinned-example]'));
    document.querySelector('[data-inspector-close]').click();
    assert.equal(document.querySelector('[data-pinned-example]'),null);
    assert.equal(document.activeElement.id,'catalog-search');
    assert.deepEqual(errors,[]);
  }finally{dom.window.close();}
});


test('Supported stacks is a resource page without a second component gallery',async()=>{
  const {dom,document,errors}=await createHost('#/implementations?target=vue&example=study-morph&tab=code');
  try{
    assert.equal(document.querySelector('#main h1')?.textContent,'Supported stacks');
    assert.equal(document.querySelector('#main iframe'),null);
    assert.match(document.querySelector('#main').textContent,/SwiftUI/);
    assert.equal(document.querySelector('[data-top=skill]').getAttribute('aria-current'),'page');
    assert.deepEqual(errors,[]);
  }finally{dom.window.close();}
});

test('the home route lists the complete original collection and search finds formerly hidden examples',async()=>{
  const {dom,document,window,errors}=await createHost('');
  try{
    assert.equal(document.documentElement.dataset.page,'explore');
    assert.equal(document.querySelector('#result-count').textContent,'112 examples');
    const expected=new Set(libraryDemos.map(demo=>demo.id));
    assert.equal(expected.size,112);
    while(document.querySelector('#load-more'))document.querySelector('#load-more').click();
    assert.deepEqual(new Set([...document.querySelectorAll('#gallery iframe')].map(frame=>frame.dataset.demo)),expected);
    for(const id of ['confetti-burst','study-dock','writing-metrics-lab']){
      const search=document.querySelector('#catalog-search');
      search.value=byId.get(id).title;
      search.dispatchEvent(new window.Event('input',{bubbles:true}));
      assert.ok(document.querySelector('#gallery iframe[data-demo="'+id+'"]'),id);
    }
    assert.deepEqual(errors,[]);
  }finally{dom.window.close();}
});

test('preview animation speed updates in place and a hidden browser tab keeps playback paused',()=>{
  const dom=new JSDOM('<!doctype html><html data-paused="true"><body><div></div></body></html>',{runScripts:'outside-only',pretendToBeVisual:true});
  const {window}=dom;
  try{
    shims(window);
    window.matchMedia('(prefers-reduced-motion: reduce)').setMatches(false);
    let hidden=false;
    Object.defineProperty(window.document,'hidden',{get:()=>hidden});
    window.eval('('+demoRuntime.toString()+')()');
    const element=window.document.querySelector('body div'),rates=[];
    function animation(){
      return {playState:'running',finished:new Promise(()=>{}),currentTime:112,
        pause(){this.playState='paused';},play(){this.playState='running';},
        updatePlaybackRate(rate){rates.push(rate);},cancel(){this.playState='idle';},finish(){this.playState='finished';}};
    }
    element.animate=animation;
    const active=window.animate(element,[],{duration:300});
    assert.equal(active.playState,'paused');
    function settings(data){
      window.dispatchEvent(new window.MessageEvent('message',{source:window,data:{type:'retouch-settings',...data}}));
    }
    function tabVisibility(isHidden){
      hidden=isHidden;
      window.document.dispatchEvent(new window.Event('visibilitychange'));
    }
    tabVisibility(true);
    settings({speed:2,paused:false});
    assert.equal(active.playState,'paused');
    assert.equal(active.currentTime,112);
    assert.deepEqual(rates,[2]);
    tabVisibility(false);
    assert.equal(active.playState,'running');
    active.pause();
    settings({paused:true});
    settings({paused:false});
    assert.equal(active.playState,'paused','An authored pause stays in effect.');
    settings({motion:'reduce'});
    assert.equal(active.playState,'finished');
  }finally{dom.window.close();}
});
