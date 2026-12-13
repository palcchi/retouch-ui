import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {JSDOM,VirtualConsole} from 'jsdom';
import {playgroundLessons,widgetLessons} from '../src/playground-learning.js';
import {pgIcon,pgAssets} from '../src/playground-assets.js';
import {buildDemoDocument,demoBaseCSS} from '../src/runtime.js';
import {formatHTML,formatCSS} from '../src/code-format.js';

const progressKey='retouch.playground.tour.v1';
const [widgetSource,playgroundSource]=await Promise.all([
  readFile(new URL('../src/demos/app-widgets.js',import.meta.url),'utf8'),
  readFile(new URL('../src/playground.js',import.meta.url),'utf8')
]);
const plainModule=source=>source.replace(/^import [^\n]+;[\t ]*$/gm,'').replace(/^export (?=(?:const|function|class)\b)/gm,'');
const tick=()=>new Promise(resolve=>setTimeout(resolve,0));
async function waitFor(predicate,message){
  for(let attempt=0;attempt<40;attempt++){if(predicate())return;await new Promise(resolve=>setTimeout(resolve,5));}
  assert.ok(predicate(),message);
}

// Evaluate both host and widget setup functions in the browser realm. This
// keeps AbortSignal, CustomEvent, DOM globals, and listeners compatible without
// replacing application behavior. Shims cover APIs JSDOM cannot render/play.
async function createPlayground({hash='#/playground',progress,blockedAudio=false}={}){
  const errors=[],notifications=[],intervals=new Set(),timeouts=new Set();
  const virtualConsole=new VirtualConsole();
  virtualConsole.on('jsdomError',error=>{if(error.type!=='not-implemented')errors.push(error.cause?.stack||error.message);});
  const dom=new JSDOM('<main id="main" tabindex="-1"></main>',{
    url:'https://retouch.example/retouch-ui/'+hash,runScripts:'outside-only',pretendToBeVisual:true,virtualConsole
  });
  const window=dom.window,document=window.document,container=document.querySelector('#main');
  window.matchMedia=query=>({matches:query.includes('prefers-reduced-motion'),media:query,addEventListener(){},removeEventListener(){}});
  window.Element.prototype.scrollIntoView=function(){};
  window.Element.prototype.animate=function(){return{finished:Promise.resolve(),cancel(){},finish(){}};};
  window.HTMLDialogElement.prototype.showModal=function(){this.open=true;};
  window.HTMLDialogElement.prototype.close=function(value=''){this.returnValue=value;this.open=false;this.dispatchEvent(new window.Event('close'));};
  window.URL.createObjectURL=()=> 'blob:playground-test';window.URL.revokeObjectURL=()=>{};
  document.execCommand=()=>true;
  Object.defineProperty(window.navigator,'clipboard',{value:{writeText:async()=>{}}});
  window.addEventListener('error',event=>errors.push(event.error?.stack||event.message));

  const setInterval=window.setInterval.bind(window),clearInterval=window.clearInterval.bind(window);
  const setTimeout=window.setTimeout.bind(window),clearTimeout=window.clearTimeout.bind(window);
  window.setInterval=(callback,delay,...args)=>{const id=setInterval(callback,delay,...args);intervals.add(id);return id;};
  window.clearInterval=id=>{intervals.delete(id);timeouts.delete(id);clearInterval(id);};
  window.setTimeout=(callback,delay,...args)=>{
    const id=setTimeout(()=>{timeouts.delete(id);callback(...args);},delay);timeouts.add(id);return id;
  };
  window.clearTimeout=id=>{timeouts.delete(id);intervals.delete(id);clearTimeout(id);};

  const mediaState=new WeakMap();
  const state=element=>{if(!mediaState.has(element))mediaState.set(element,{paused:true,duration:NaN,playCalls:0,loadCalls:0});return mediaState.get(element);};
  Object.defineProperty(window.HTMLMediaElement.prototype,'paused',{configurable:true,get(){return state(this).paused;}});
  Object.defineProperty(window.HTMLMediaElement.prototype,'duration',{configurable:true,get(){return state(this).duration;}});
  window.HTMLMediaElement.prototype.play=function(){
    state(this).playCalls++;
    if(blockedAudio)return Promise.reject(new window.DOMException('Playback was blocked.','NotAllowedError'));
    state(this).paused=false;return Promise.resolve();
  };
  window.HTMLMediaElement.prototype.pause=function(){const changed=!state(this).paused;state(this).paused=true;if(changed)this.dispatchEvent(new window.Event('pause'));};
  window.HTMLMediaElement.prototype.load=function(){state(this).loadCalls++;state(this).paused=true;};
  if(progress!==undefined)window.localStorage.setItem(progressKey,typeof progress==='string'?progress:JSON.stringify(progress));
  Object.assign(window,{playgroundLessons,widgetLessons,pgIcon,pgAssets,buildDemoDocument,demoBaseCSS,formatHTML,formatCSS});
  try{
    window.eval('(function(){'+plainModule(widgetSource)+'\nObject.assign(window,{appWidgetDemos});})();');
    window.eval('(function(){'+plainModule(playgroundSource)+'\nObject.assign(window,{mountPlayground,readTourProgress});})();');
    const controller=window.mountPlayground(container,{notify:message=>notifications.push(message),settings:()=>({motion:'reduce'})});
    // The application router calls this public method for same-route changes.
    const sync=()=>controller.syncRoute(new window.URLSearchParams(window.location.hash.split('?')[1]||''));
    window.addEventListener('popstate',sync);window.addEventListener('hashchange',sync);
    controller.syncRoute(new window.URLSearchParams(window.location.hash.split('?')[1]||''),{initial:true});
    await tick();
    const $=selector=>document.querySelector(selector),$$=selector=>[...document.querySelectorAll(selector)];
    return {window,document,container,controller,$,$$,errors,notifications,intervals,timeouts,
      root:id=>$('[data-widget-id="'+id+'"] .pg-widget')||$('#pg-preview-slot .pg-widget[data-app-widget="'+id+'"]'),
      input(selector,value){const element=$(selector);element.value=value;element.dispatchEvent(new window.Event('input',{bubbles:true}));},
      key(selector,key){const event=new window.KeyboardEvent('keydown',{key,bubbles:true,cancelable:true});$(selector).dispatchEvent(event);return event;},
      route(query){window.history.pushState(null,'','#/playground'+(query?'?'+query:''));sync();},
      media:{state,metadata(element,duration=10.031){state(element).duration=duration;element.dispatchEvent(new window.Event('loadedmetadata'));},playing(element){state(element).paused=false;element.dispatchEvent(new window.Event('playing'));}},
      dispose(){controller.destroy();window.removeEventListener('popstate',sync);window.removeEventListener('hashchange',sync);window.close();assert.deepEqual(errors,[]);}
    };
  }catch(error){window.close();throw error;}
}

function assertActiveTab(host,name){
  const tabs=host.$$('[data-inspector-tab]');
  assert.equal(tabs.filter(tab=>tab.getAttribute('aria-selected')==='true').length,1);
  assert.equal(tabs.filter(tab=>tab.tabIndex===0).length,1);
  for(const tab of tabs){
    const selected=tab.dataset.inspectorTab===name,panel=host.document.getElementById(tab.getAttribute('aria-controls'));
    assert.equal(tab.getAttribute('aria-selected'),String(selected));
    assert.equal(tab.tabIndex,selected?0:-1);
    assert.equal(panel.hidden,!selected);
    assert.equal(panel.getAttribute('aria-labelledby'),tab.id);
    assert.equal(panel.getAttribute('role'),'tabpanel');
  }
}

test('inspecting and closing preserves the same live widget, unsaved input, checkbox state, and return focus',async()=>{
  const host=await createPlayground();
  try{
    const root=host.root('app-notes'),input=host.$('.aw-note-input'),task=host.$('[data-task="wireframes"]');
    const opener=host.$('[data-inspect-widget="app-notes"]'),home=root.parentElement;
    task.click();host.input('.aw-note-input','Keep this unsaved draft.');
    opener.click();
    assert.equal(host.controller.isOpen(),true);
    assert.equal(host.$('#pg-preview-slot .pg-widget'),root);
    assert.equal(host.$('#pg-preview-slot textarea'),input);
    assert.equal(input.value,'Keep this unsaved draft.');
    assert.equal(host.$$('[data-task="wireframes"]').length,1);
    host.input('.aw-note-input','A revision made inside the inspector.');
    host.$('[data-inspector-close]').click();
    await waitFor(()=>!host.controller.isOpen(),'Inspector closes after browser history returns.');
    assert.equal(root.parentElement,home);
    assert.equal(home.querySelector('textarea'),input);
    assert.equal(input.value,'A revision made inside the inspector.');
    assert.equal(host.$('.aw-note-status').textContent,'Unsaved changes');
    assert.equal(host.$('[data-task="wireframes"]'),task);
    assert.equal(task.checked,true);
    assert.equal(root.hasAttribute('data-expanded'),false);
    assert.equal(host.document.activeElement,opener);
    assert.equal(host.window.location.hash,'#/playground');
  }finally{host.dispose();}
});

test('native controls and task-label text operate without opening the inspector',async()=>{
  const host=await createPlayground();
  try{
    host.$('.aw-task-list label span').click();
    assert.equal(host.$('[data-task="wireframes"]').checked,true);
    assert.equal(host.controller.isOpen(),false,'Clicking a checkbox label must not inspect the card.');
    host.$('[data-tour="wifi-toggle"]').click();
    assert.equal(host.$('[data-tour="wifi-toggle"]').getAttribute('aria-checked'),'true');
    host.$('.aw-wifi-open svg').dispatchEvent(new host.window.MouseEvent('click',{bubbles:true}));
    assert.equal(host.$('.aw-wifi-networks').hidden,false);
    host.$('.aw-wifi-close').click();
    host.$('.aw-note-input').click();host.input('.aw-note-input','Native editing stays on the board.');
    const select=host.$('.aw-focus-duration');select.click();select.value='1';select.dispatchEvent(new host.window.Event('change',{bubbles:true}));
    assert.equal(host.$('.aw-focus-time').textContent,'01:00');
    host.media.metadata(host.$('audio'));host.$('.aw-audio-seek').click();
    assert.equal(host.controller.isOpen(),false);
    assert.equal(host.window.location.hash,'#/playground');
    host.$('[data-inspect-widget="app-connectivity"]').click();
    assert.equal(host.controller.isOpen(),true,'The explicit inspect control still opens a component.');
  }finally{host.dispose();}
});

test('text selection and dragging do not inspect a card, while a plain background click does',async()=>{
  const host=await createPlayground();
  try{
    const card=host.$('[data-widget-id="app-flight"]'),label=host.$('.aw-flight-label');
    const range=host.document.createRange();range.selectNodeContents(label);
    const selection=host.window.getSelection();selection.addRange(range);
    label.dispatchEvent(new host.window.MouseEvent('click',{bubbles:true,clientX:20,clientY:20}));
    assert.equal(host.controller.isOpen(),false,'Selecting readable card text must not open the inspector.');
    selection.removeAllRanges();
    card.dispatchEvent(new host.window.MouseEvent('pointerdown',{bubbles:true,clientX:10,clientY:10}));
    card.dispatchEvent(new host.window.MouseEvent('click',{bubbles:true,clientX:40,clientY:10}));
    assert.equal(host.controller.isOpen(),false,'A drag must not become a card click.');
    card.dispatchEvent(new host.window.MouseEvent('pointerdown',{bubbles:true,clientX:10,clientY:10}));
    card.dispatchEvent(new host.window.MouseEvent('click',{bubbles:true,clientX:11,clientY:10}));
    assert.equal(host.$('#pg-preview-slot .pg-widget').dataset.appWidget,'app-flight');
  }finally{host.dispose();}
});

test('capsule tabs support keyboard navigation, ARIA panels, focus, and replace-only URL updates',async()=>{
  const host=await createPlayground({hash:'#/playground?sample=app-weather&tab=guide'});
  try{
    assert.equal(host.controller.isOpen(),true);assertActiveTab(host,'guide');
    const length=host.window.history.length;
    assert.equal(host.key('#pg-tab-guide','ArrowRight').defaultPrevented,true);
    assertActiveTab(host,'preview');assert.equal(host.document.activeElement.id,'pg-tab-preview');
    assert.equal(host.window.location.hash,'#/playground?sample=app-weather');
    host.key('#pg-tab-preview','ArrowRight');assertActiveTab(host,'code');
    assert.equal(host.window.location.hash,'#/playground?sample=app-weather&tab=code');
    host.key('#pg-tab-code','End');assertActiveTab(host,'guide');
    host.key('#pg-tab-guide','Home');assertActiveTab(host,'preview');
    host.key('#pg-tab-preview','ArrowLeft');assertActiveTab(host,'guide');
    assert.equal(host.window.history.length,length,'Tab changes must not add history entries.');
    assert.equal(host.key('#pg-tab-guide','a').defaultPrevented,false);
    host.key('#pg-tab-guide','Home');host.$('[data-show-guide]').click();
    assertActiveTab(host,'guide');
    assert.equal(host.document.activeElement.id,'pg-tab-guide','The preview CTA must not leave focus in the hidden preview panel.');
  }finally{host.dispose();}
});

test('tour gates on the correct widget, action, resulting state, and actual media playing event',async()=>{
  const host=await createPlayground();
  try{
    const wifi=host.$('[data-tour="wifi-toggle"]');wifi.click();
    host.$('#pg-start-tour').click();
    const next=()=>host.$('[data-tour-next]');
    assert.equal(next().disabled,true);
    host.root('app-music').dispatchEvent(new host.window.CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:'app-connectivity',action:'wifi-toggle',enabled:true}}));
    assert.equal(next().disabled,true,'An action dispatched by another widget cannot complete this lesson.');
    host.root('app-connectivity').dispatchEvent(new host.window.CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:'app-connectivity',action:'network-open'}}));
    assert.equal(next().disabled,true,'A different action cannot complete this lesson.');
    wifi.click();assert.equal(wifi.getAttribute('aria-checked'),'false');
    assert.equal(next().disabled,true,'Turning Wi-Fi off must not claim that it is on.');
    wifi.click();assert.equal(next().disabled,false);
    assert.equal(host.$('.pg-lesson-progress').getAttribute('aria-label'),'Lesson 1 of '+playgroundLessons.length);
    next().click();assert.equal(next().disabled,true);
    const audio=host.$('audio');host.$('[data-tour="music-play"]').click();await tick();
    assert.equal(host.media.state(audio).playCalls,1);
    assert.equal(next().disabled,true,'A play request or resolved play promise is not the playing event.');
    host.media.playing(audio);assert.equal(next().disabled,false);
    assert.equal(host.$('.pg-lesson-progress').getAttribute('aria-label'),'Lesson 2 of '+playgroundLessons.length,'Completion unlocks Continue without advancing automatically.');
  }finally{host.dispose();}
});

test('failed audio playback keeps the lesson locked and reports a recoverable state',async()=>{
  const host=await createPlayground({progress:{version:1,index:1,done:false,visited:true},blockedAudio:true});
  try{
    host.$('#pg-start-tour').click();host.$('[data-tour="music-play"]').click();await tick();
    assert.equal(host.$('[data-tour-next]').disabled,true);
    assert.equal(host.$('[data-tour="music-play"]').disabled,false);
    assert.match(host.$('.aw-music-status').textContent,/Unable to play/);
    assert.equal(host.$('[data-tour="music-play"]').getAttribute('aria-label'),'Play sample melody');
  }finally{host.dispose();}
});

test('continuing a lesson completed inside its inspector returns to the next board control',async()=>{
  const host=await createPlayground();
  try{
    const wifiRoot=host.root('app-connectivity'),home=wifiRoot.parentElement;
    host.$('#pg-start-tour').click();
    host.$('[data-inspect-widget="app-connectivity"]').click();
    assert.equal(host.controller.isOpen(),true);
    assert.equal(host.$('#pg-inspector-coach > #pg-coach')!==null,true);
    host.$('[data-tour="wifi-toggle"]').click();
    assert.equal(host.$('[data-tour-next]').disabled,false);
    host.$('[data-tour-next]').click();
    await waitFor(()=>!host.controller.isOpen(),'The Audio lesson must expose its board control rather than leave Wi-Fi modal.');
    assert.equal(wifiRoot.parentElement,home);
    assert.equal(wifiRoot.querySelector('[data-tour="wifi-toggle"]').getAttribute('aria-checked'),'true');
    assert.equal(host.$('#pg-coach-home > #pg-coach')!==null,true);
    assert.equal(host.document.activeElement,host.$('[data-tour="music-play"]'));
    assert.equal(host.$('[data-widget-id="app-music"]').inert,false);
    assert.equal(host.window.location.hash,'#/playground');
    assert.equal(host.$('.pg-lesson-progress').getAttribute('aria-label'),'Lesson 2 of '+playgroundLessons.length);
    assert.equal(host.$('[data-tour-next]').disabled,true);
    host.$('[data-tour="music-play"]').click();await tick();host.media.playing(host.$('audio'));
    assert.equal(host.$('[data-tour-next]').disabled,false,'The newly exposed board action completes its own lesson.');
  }finally{host.dispose();}
});

test('skipping saves the lesson and resuming restores its inspector context',async()=>{
  const host=await createPlayground({progress:{version:1,index:3,done:false,visited:true}});
  let saved;
  try{
    assert.equal(host.$('#pg-start-tour strong').textContent,'Continue the tour');
    host.$('#pg-start-tour').click();
    assert.equal(host.$('#pg-preview-slot .pg-widget').dataset.appWidget,'app-weather');
    assert.equal(host.document.activeElement.id,'pg-tab-code');
    assert.equal(host.$('[data-tour-next]').disabled,true);
    host.$('#pg-tab-code').click();host.$('[data-tour-next]').click();
    host.$('[data-tour-skip]').click();
    saved=host.window.localStorage.getItem(progressKey);
    assert.deepEqual(JSON.parse(saved),{version:1,index:4,done:false,visited:true});
    assert.equal(host.$('#pg-coach').hidden,true);
    assert.equal(host.container.classList.contains('pg-touring'),false);
    assert.equal(host.$$('[data-widget-id]').some(card=>card.inert),false);
    assert.equal(host.document.activeElement,host.$('[data-inspector-close]'));
  }finally{host.dispose();}
  const resumed=await createPlayground({progress:saved});
  try{
    resumed.$('#pg-start-tour').click();
    assert.equal(resumed.$('#pg-preview-slot .pg-widget').dataset.appWidget,'app-weather');
    assert.equal(resumed.document.activeElement.id,'pg-tab-guide');
    assert.equal(resumed.$('.pg-lesson-progress').getAttribute('aria-label'),'Lesson 5 of '+playgroundLessons.length);
    assert.equal(resumed.$('[data-tour-next]').disabled,true);
  }finally{resumed.dispose();}
});

test('the complete tour advances through real controls and records a replayable completion',async()=>{
  const host=await createPlayground();
  try{
    const next=()=>{assert.equal(host.$('[data-tour-next]').disabled,false);host.$('[data-tour-next]').click();};
    host.$('#pg-start-tour').click();
    host.$('[data-tour="wifi-toggle"]').click();next();
    host.$('[data-tour="music-play"]').click();await tick();host.media.playing(host.$('audio'));next();
    host.$('[data-inspect-widget="app-weather"]').click();next();
    host.$('#pg-tab-code').click();next();host.$('#pg-tab-guide').click();next();
    host.$('[data-inspector-close]').click();await waitFor(()=>!host.controller.isOpen(),'Tour close action returns to the board.');next();
    const complete=host.$('[data-tour="calendar-complete"]');
    // A selected day may already be complete: only the positive state unlocks.
    if(complete.getAttribute('aria-pressed')==='true'){complete.click();assert.equal(host.$('[data-tour-next]').disabled,true);}
    complete.click();next();
    host.$('[data-tour="focus-start"]').click();next();
    host.$('[data-tour-finish]').click();
    const progress=JSON.parse(host.window.localStorage.getItem(progressKey));
    assert.equal(progress.done,true);assert.equal(progress.index,playgroundLessons.length-1);
    assert.equal(host.$('#pg-start-tour strong').textContent,'Replay the tour');
    assert.equal(host.$('#pg-coach').hidden,true);
    assert.equal(host.$$('[data-widget-id]').some(card=>card.inert),false);
    host.$('#pg-start-tour').click();
    assert.equal(host.$('.pg-lesson-progress').getAttribute('aria-label'),'Lesson 1 of '+playgroundLessons.length);
    assert.equal(host.$('[data-tour-next]').disabled,true);
  }finally{host.dispose();}
});

test('invalid deep links recover to the board and switching samples returns the previous live node',async()=>{
  const host=await createPlayground({hash:'#/playground?sample=missing-widget'});
  try{
    assert.equal(host.controller.isOpen(),false);
    assert.equal(host.window.location.hash,'#/playground');
    assert.match(host.notifications[0],/not in this playground/);
    const weather=host.root('app-weather'),home=weather.parentElement;
    host.route('sample=app-weather&tab=guide');assertActiveTab(host,'guide');
    host.$('[data-weather-day="2"]').click();
    host.route('sample=app-notes');
    assert.equal(weather.parentElement,home);
    assert.equal(weather.hasAttribute('data-expanded'),false,'A returned widget must lose inspector-only state.');
    assert.equal(weather.querySelector('[data-weather-day="2"]').getAttribute('aria-pressed'),'true');
    assert.equal(host.$('#pg-preview-slot .pg-widget').dataset.appWidget,'app-notes');
    host.route('sample=not-real&tab=code');
    assert.equal(host.controller.isOpen(),false);
    assert.equal(host.window.location.hash,'#/playground');
    assert.equal(host.$$('.pg-home-slot > .pg-widget').length,12);
    assert.equal(host.$$('.pg-widget[data-expanded]').length,0);
  }finally{host.dispose();}
});

test('destroying an active inspector and tour releases listeners, media, timers, and transient host state',async()=>{
  const host=await createPlayground();
  try{
    const wifi=host.$('[data-tour="wifi-toggle"]'),audio=host.$('audio');
    host.$('[data-tour="focus-start"]').click();assert.ok(host.intervals.size>0);
    host.$('#pg-start-tour').click();assert.ok(host.timeouts.size>0);
    host.route('sample=app-weather');assert.equal(host.controller.isOpen(),true);
    host.controller.destroy();host.controller.destroy();
    assert.equal(host.intervals.size,0);assert.equal(host.timeouts.size,0);
    assert.equal(host.$('#pg-inspector'),null);assert.equal(host.$('#pg-coach'),null);assert.equal(host.$('#pg-widget-styles'),null);
    assert.equal(host.document.documentElement.classList.contains('pg-inspecting'),false);
    assert.equal(host.container.classList.contains('pg-touring'),false);
    assert.equal(host.$$('[data-widget-id]').some(card=>card.inert),false);
    assert.equal(audio.hasAttribute('src'),false);assert.equal(host.media.state(audio).loadCalls,1);
    const value=wifi.getAttribute('aria-checked');wifi.click();assert.equal(wifi.getAttribute('aria-checked'),value,'Disposed controls no longer invoke widget listeners.');
  }finally{host.dispose();}
});

test('tour progress hydration handles malformed, blocked, outdated, and out-of-range storage',async()=>{
  const host=await createPlayground();
  try{
    const read=value=>JSON.parse(JSON.stringify(host.window.readTourProgress({getItem:()=>value})));
    for(const value of ['{broken','null','{"version":2,"index":4}'])assert.deepEqual(read(value),{index:0,done:false,visited:false});
    assert.deepEqual(read('{"version":1,"index":-20,"done":"true","visited":1}'),{index:0,done:false,visited:false});
    assert.deepEqual(read('{"version":1,"index":999,"done":true,"visited":true}'),{index:playgroundLessons.length-1,done:true,visited:true});
    assert.deepEqual(JSON.parse(JSON.stringify(host.window.readTourProgress({getItem(){throw new Error('Blocked');}}))),{index:0,done:false,visited:false});
  }finally{host.dispose();}
});
