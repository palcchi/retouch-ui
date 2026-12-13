import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {JSDOM,VirtualConsole} from 'jsdom';
import {playgroundLessons,widgetLessons} from '../src/playground-learning.js';
import {pgIcon} from '../src/playground-assets.js';
import {pipMarkup,bindPip} from '../src/playground-mascot.js';
import {bindPipFollow} from '../src/playground-follow.js';
import {buildDemoDocument,demoBaseCSS,sourceAttributionHeader} from '../src/runtime.js';
import {attributionText,attributionUrl,projectLicenseText} from '../src/attribution.js';
import {formatHTML,formatCSS} from '../src/code-format.js';

const progressKey='retouch.playground.tour.v2';
const studyIds=['study-morph','study-type','study-spring','study-layout','study-feedback','study-progress','study-glass','study-dock','study-stack','study-tokens'];
const appIds=['app-music','app-focus','app-activity','app-weather','app-calendar','app-meeting','app-flight','app-charging','app-connectivity','app-tasks','app-notes','app-team'];
const studyRoute='#/playground?collection=studies';
const [studySource,appSource,playgroundSource,viewportSource,companionSource]=await Promise.all([
  readFile(new URL('../src/demos/interaction-studies.js',import.meta.url),'utf8'),
  readFile(new URL('../src/demos/app-widgets.js',import.meta.url),'utf8'),
  readFile(new URL('../src/playground.js',import.meta.url),'utf8'),
  readFile(new URL('../src/playground-viewport.js',import.meta.url),'utf8'),
  readFile(new URL('../src/playground-companion.js',import.meta.url),'utf8')
]);
const plainModule=source=>source.replace(/^import [^\n]+;[\t ]*$/gm,'').replace(/^export (?=(?:const|function|class)\b)/gm,'');
const tick=()=>new Promise(resolve=>setTimeout(resolve,0));
async function waitFor(predicate,message){
  for(let attempt=0;attempt<40;attempt++){if(predicate())return;await new Promise(resolve=>setTimeout(resolve,5));}
  assert.ok(predicate(),message);
}

// Evaluate setups and the host in the browser realm so AbortSignal, events,
// DOM globals, and listeners are compatible. Shims cover rendering APIs only.
async function createPlayground({hash='#/playground',progress,initialTheme='light',width=1024}={}){
  const errors=[],notifications=[],intervals=new Set(),timeouts=new Set(),frames=new Set();
  const virtualConsole=new VirtualConsole();
  virtualConsole.on('jsdomError',error=>{if(error.type!=='not-implemented')errors.push(error.cause?.stack||error.message);});
  const dom=new JSDOM('<main id="main" tabindex="-1"></main>',{
    url:'https://retouch.example/retouch-ui/'+hash,runScripts:'outside-only',pretendToBeVisual:true,virtualConsole
  });
  const window=dom.window,document=window.document,container=document.querySelector('#main');
  Object.defineProperty(window,'innerWidth',{configurable:true,writable:true,value:width});
  const settings={motion:'reduce',theme:initialTheme},themeChanges=[];
  document.documentElement.dataset.theme=settings.theme;
  window.matchMedia=query=>({matches:query.includes('prefers-reduced-motion'),media:query,addEventListener(){},removeEventListener(){}});
  window.ResizeObserver=class{observe(){}unobserve(){}disconnect(){}};
  window.IntersectionObserver=class{observe(){}unobserve(){}disconnect(){}};
  window.CSS={supports:()=>true,escape:value=>String(value)};
  window.Element.prototype.scrollIntoView=function(){};
  window.Element.prototype.animate=function(){return{finished:Promise.resolve(),cancel(){},finish(){}};};
  window.Element.prototype.getAnimations=function(){return[];};
  window.Element.prototype.setPointerCapture=function(){};
  window.Element.prototype.releasePointerCapture=function(){};
  window.Element.prototype.hasPointerCapture=function(){return false;};
  window.HTMLDialogElement.prototype.showModal=function(){this.open=true;};
  window.HTMLDialogElement.prototype.close=function(value=''){this.returnValue=value;this.open=false;this.dispatchEvent(new window.Event('close'));};
  window.URL.createObjectURL=()=> 'blob:playground-test';window.URL.revokeObjectURL=()=>{};
  document.execCommand=()=>true;
  Object.defineProperty(window.navigator,'clipboard',{value:{writeText:async()=>{}}});
  window.addEventListener('error',event=>errors.push(event.error?.stack||event.message));

  const setInterval=window.setInterval.bind(window),clearInterval=window.clearInterval.bind(window);
  const setTimeout=window.setTimeout.bind(window),clearTimeout=window.clearTimeout.bind(window);
  const requestFrame=window.requestAnimationFrame.bind(window),cancelFrame=window.cancelAnimationFrame.bind(window);
  window.setInterval=(callback,delay,...args)=>{const id=setInterval(callback,delay,...args);intervals.add(id);return id;};
  window.clearInterval=id=>{intervals.delete(id);timeouts.delete(id);clearInterval(id);};
  window.setTimeout=(callback,delay,...args)=>{const id=setTimeout(()=>{timeouts.delete(id);callback(...args);},delay);timeouts.add(id);return id;};
  window.clearTimeout=id=>{timeouts.delete(id);intervals.delete(id);clearTimeout(id);};
  window.requestAnimationFrame=callback=>{const id=requestFrame(now=>{frames.delete(id);callback(now);});frames.add(id);return id;};
  window.cancelAnimationFrame=id=>{frames.delete(id);cancelFrame(id);};
  if(progress!==undefined)window.localStorage.setItem(progressKey,typeof progress==='string'?progress:JSON.stringify(progress));
  Object.assign(window,{playgroundLessons,widgetLessons,pgIcon,pipMarkup,bindPip,bindPipFollow,buildDemoDocument,demoBaseCSS,sourceAttributionHeader,attributionText,attributionUrl,formatHTML,formatCSS});
  try{
    window.eval('(function(){'+plainModule(viewportSource)+'\nObject.assign(window,{bindPlaygroundViewport});})();');
    window.eval('(function(){'+plainModule(studySource)+'\nObject.assign(window,{interactionDemos});})();');
    window.eval('(function(){'+plainModule(appSource)+'\nObject.assign(window,{appWidgetDemos});})();');
    window.eval('(function(){'+plainModule(companionSource)+'\nObject.assign(window,{mountPipCompanion});})();');
    window.eval('(function(){'+plainModule(playgroundSource)+'\nObject.assign(window,{mountPlayground,readTourProgress});})();');
    const controller=window.mountPlayground(container,{
      notify:message=>notifications.push(message),settings:()=>settings,
      onToggleTheme(){
        settings.theme=settings.theme==='dark'?'light':'dark';
        document.documentElement.dataset.theme=settings.theme;themeChanges.push(settings.theme);
        controller.updateSettings();
      }
    });
    // The real application router calls this method for same-route changes.
    const sync=()=>controller.syncRoute(new window.URLSearchParams(window.location.hash.split('?')[1]||''));
    window.addEventListener('popstate',sync);window.addEventListener('hashchange',sync);
    controller.syncRoute(new window.URLSearchParams(window.location.hash.split('?')[1]||''),{initial:true});
    await tick();
    const $=selector=>document.querySelector(selector),$$=selector=>[...document.querySelectorAll(selector)];
    return {window,document,container,controller,$,$$,errors,notifications,intervals,timeouts,frames,settings,themeChanges,
      root:id=>$('.pg-widget[data-app-widget="'+id+'"]'),
      input(selector,value){const element=$(selector);element.value=value;element.dispatchEvent(new window.Event('input',{bubbles:true}));},
      key(selector,key){const event=new window.KeyboardEvent('keydown',{key,bubbles:true,cancelable:true});$(selector).dispatchEvent(event);return event;},
      route(query){window.history.pushState(null,'','#/playground'+(query?'?'+query:''));sync();},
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
    assert.equal(tab.getAttribute('aria-selected'),String(selected));assert.equal(tab.tabIndex,selected?0:-1);
    assert.equal(panel.hidden,!selected);assert.equal(panel.getAttribute('aria-labelledby'),tab.id);assert.equal(panel.getAttribute('role'),'tabpanel');
  }
}

test('Pip is original circle-and-eye markup with decorative and labeled semantics',()=>{
  const dom=new JSDOM(pipMarkup()+pipMarkup({label:'Pip, your guide',mood:'happy'})+pipMarkup({className:'demo" onmouseover="bad',label:'A "friendly" guide <Pip>',mood:'unknown'}));
  try{
    const faces=[...dom.window.document.querySelectorAll('.pip-face')];
    assert.equal(faces.length,3);assert.equal(dom.window.document.querySelectorAll('.pip-eye').length,6);
    assert.equal(dom.window.document.querySelector('img,svg,canvas'),null);
    assert.equal(faces[0].getAttribute('aria-hidden'),'true');assert.equal(faces[0].hasAttribute('role'),false);
    assert.equal(faces[1].getAttribute('role'),'img');assert.equal(faces[1].getAttribute('aria-label'),'Pip, your guide');
    assert.equal(faces[1].hasAttribute('aria-hidden'),false);assert.equal(faces[1].dataset.pipMood,'happy');
    assert.equal(faces[2].getAttribute('aria-label'),'A "friendly" guide <Pip>');assert.equal(faces[2].dataset.pipMood,'idle');
    assert.equal(faces[2].hasAttribute('onmouseover'),false);
  }finally{dom.window.close();}
});

test('Pip gaze is bounded and event-driven, honors reduced motion, and cleans up dynamic faces',()=>{
  const dom=new JSDOM('<main>'+pipMarkup()+'</main>'),window=dom.window,document=window.document;
  const listeners=new Set(),media={matches:false,addEventListener(_,fn){listeners.add(fn);},removeEventListener(_,fn){listeners.delete(fn);}};
  window.matchMedia=()=>media;
  window.requestAnimationFrame=()=>{throw new Error('Pip must not schedule animation frames.');};
  window.setInterval=()=>{throw new Error('Pip must not schedule an idle loop.');};
  const rect=()=>({left:0,top:0,width:44,height:44});
  const face=document.querySelector('.pip-face');face.getBoundingClientRect=rect;
  const controller=new window.AbortController(),cleanup=bindPip(document,{signal:controller.signal});
  const move=(target=document,pointerType='mouse')=>{const event=new window.MouseEvent('pointermove',{bubbles:true,clientX:200,clientY:22});Object.defineProperty(event,'pointerType',{value:pointerType});target.dispatchEvent(event);};
  try{
    move();assert.equal(face.style.getPropertyValue('--pip-look-x'),'2.64px');assert.equal(face.style.getPropertyValue('--pip-look-y'),'0.00px');
    media.matches=true;for(const listener of listeners)listener();move();assert.equal(face.style.getPropertyValue('--pip-look-x'),'');
    media.matches=false;document.documentElement.dataset.motion='reduce';move();assert.equal(face.style.getPropertyValue('--pip-look-x'),'');
    delete document.documentElement.dataset.motion;move();assert.equal(face.style.getPropertyValue('--pip-look-x'),'2.64px');
    document.querySelector('main').insertAdjacentHTML('beforeend',pipMarkup({mood:'curious'}));
    const added=document.querySelector('.pip-face:last-child');added.getBoundingClientRect=rect;move();assert.equal(added.style.getPropertyValue('--pip-look-x'),'2.64px');
    document.dispatchEvent(new window.MouseEvent('pointerout',{bubbles:true}));assert.equal(face.style.getPropertyValue('--pip-look-x'),'');assert.equal(added.style.getPropertyValue('--pip-look-x'),'');
    move(document,'touch');assert.equal(face.style.getPropertyValue('--pip-look-x'),'');
    move();controller.abort();assert.equal(listeners.size,0);assert.equal(face.style.getPropertyValue('--pip-look-x'),'');
    move();assert.equal(face.style.getPropertyValue('--pip-look-x'),'');cleanup();cleanup();
  }finally{cleanup();window.close();}
});

test('the playground defaults to twelve app widgets while retaining ten native studies and a floating inspector',async()=>{
  const host=await createPlayground();
  try{
    assert.deepEqual(host.$$('#pg-app-board [data-widget-id]').map(article=>article.dataset.widgetId),appIds);
    assert.deepEqual(host.$$('#pg-study-board [data-widget-id]').map(article=>article.dataset.widgetId),studyIds);
    assert.equal(host.$$('[data-widget-id]').length,22);
    assert.equal(host.$('#pg-app-board').hidden,false);assert.equal(host.$('#pg-study-board').hidden,true);
    assert.equal(host.$$('iframe').length,0);assert.ok(host.$('.pg-intro .pip-face'));assert.equal(host.$('.pg-intro img'),null);
    for(const id of [...studyIds,...appIds])assert.equal(host.$('[data-inspect-widget="'+id+'"]').classList.contains('pg-card-caption'),true);
    const companion=host.$('.pg-companion');assert.equal(companion.parentElement,host.container);
    host.$('#pg-collection-studies').click();
    host.$('[data-inspect-widget="study-glass"]').click();
    const dialog=host.$('#pg-inspector'),nav=host.$('.pg-floating-nav');
    assert.equal(dialog.tagName,'DIALOG');assert.equal(dialog.open,true);assert.equal(nav.closest('dialog'),dialog);
    assert.equal(nav.closest('#pg-inspector-body'),null);assert.ok(nav.querySelector('[data-inspector-close]'));
    assert.deepEqual([...nav.querySelectorAll('[role="tab"]')].map(tab=>tab.textContent.trim()),['Preview','Code','Design guide']);
    assert.equal(host.$('#pg-inspector .pg-companion'),companion);assert.ok(companion.querySelector('.pip-face'));assertActiveTab(host,'preview');
  }finally{host.dispose();}
});

test('collection tabs expose matching panels, keyboard selection, and replace-only routes',async()=>{
  const host=await createPlayground();
  try{
    const length=host.window.history.length;
    function assertCollection(name){
      assert.equal(host.container.dataset.pgCollection,name);
      assert.equal(host.$('#pg-app-board').hidden,name!=='apps');
      assert.equal(host.$('#pg-study-board').hidden,name!=='studies');
      for(const tab of host.$$('[data-collection]')){
        const selected=tab.dataset.collection===name,panel=host.document.getElementById(tab.getAttribute('aria-controls'));
        assert.equal(tab.getAttribute('aria-selected'),String(selected));assert.equal(tab.tabIndex,selected?0:-1);
        assert.equal(panel.getAttribute('role'),'tabpanel');assert.equal(panel.getAttribute('aria-labelledby'),tab.id);
      }
    }
    assertCollection('apps');
    assert.equal(host.key('#pg-collection-apps','ArrowRight').defaultPrevented,true);assertCollection('studies');
    assert.equal(host.window.location.hash,studyRoute);assert.equal(host.document.activeElement.id,'pg-collection-studies');
    host.key('#pg-collection-studies','Home');assertCollection('apps');assert.equal(host.window.location.hash,'#/playground');
    host.key('#pg-collection-apps','End');assertCollection('studies');
    host.key('#pg-collection-studies','ArrowLeft');assertCollection('apps');
    assert.equal(host.key('#pg-collection-apps','a').defaultPrevented,false);
    assert.equal(host.window.history.length,length);
    host.route('collection=studies');assertCollection('studies');assert.match(host.document.title,/Play with the building blocks/);
    host.route('collection=unknown');assertCollection('apps');
  }finally{host.dispose();}
});

test('app versions retain note drafts and task state across inspection, code, guide, theme, and collection changes',async()=>{
  const host=await createPlayground();
  try{
    const note=host.root('app-notes'),noteHome=note.parentElement,input=note.querySelector('.aw-note-input');
    const tasks=host.root('app-tasks'),checkbox=tasks.querySelector('[data-task="wireframes"]');
    host.input('.aw-note-input','A draft carried through every view.');checkbox.click();
    assert.equal(checkbox.checked,true);
    const choices=[...note.querySelectorAll('[data-aw-variant-choice]')];assert.equal(choices.length,3);
    const taskChoices=[...tasks.querySelectorAll('[data-aw-variant-choice]')];assert.equal(taskChoices.length,3);
    taskChoices[2].click();choices[1].focus();choices[1].click();
    const selected=choices[1].dataset.awVariantChoice;
    assert.equal(note.querySelector('[data-app-widget]').dataset.awVariant,selected);
    assert.equal(input.value,'A draft carried through every view.');assert.equal(host.document.activeElement,choices[1]);
    assert.equal(host.controller.isOpen(),false,'Changing a version operates the widget without inspecting it.');
    host.$('[data-inspect-widget="app-notes"]').click();
    assert.equal(host.$('#pg-preview-slot .pg-widget'),note);assert.equal(note.querySelector('.aw-note-input'),input);
    host.$('#pg-tab-code').click();assert.match(host.$('#pg-code-source').textContent,/data-aw-variant-choice/);
    host.$('#pg-tab-guide').click();const guideChoices=host.$$('[data-guide-variant]');assert.equal(guideChoices.length,3);
    guideChoices[2].click();assertActiveTab(host,'preview');
    assert.equal(host.document.activeElement,choices[2]);assert.equal(choices[2].getAttribute('aria-pressed'),'true');
    assert.equal(note.querySelector('.aw-note-input'),input);assert.equal(input.value,'A draft carried through every view.');
    host.$('[data-inspector-theme] svg').dispatchEvent(new host.window.MouseEvent('click',{bubbles:true,cancelable:true,composed:true}));
    assert.equal(host.controller.isOpen(),true);assert.equal(host.settings.theme,'dark');
    assert.equal(note.querySelector('[data-app-widget]').dataset.awVariant,choices[2].dataset.awVariantChoice);
    host.$('[data-inspector-close]').click();await waitFor(()=>!host.controller.isOpen(),'App inspector returns to its board.');
    assert.equal(note.parentElement,noteHome);assert.equal(host.window.location.hash,'#/playground');
    host.$('#pg-collection-studies').click();host.$('#pg-collection-apps').click();
    assert.equal(host.root('app-notes'),note);assert.equal(note.querySelector('.aw-note-input'),input);assert.equal(input.value,'A draft carried through every view.');
    assert.equal(host.root('app-tasks'),tasks);assert.equal(tasks.querySelector('[data-task="wireframes"]'),checkbox);assert.equal(checkbox.checked,true);
    assert.equal(taskChoices[2].getAttribute('aria-pressed'),'true');
    assert.equal(host.window.localStorage.getItem('retouch.app.notes.v1'),null,'Inspection and version changes do not silently save an unsaved draft.');
  }finally{host.dispose();}
});

test('Pip chat minimizes, reopens, changes context, and opens the guide without dismissing the inspector',async()=>{
  const host=await createPlayground();
  try{
    const companion=host.$('.pg-companion'),toggle=host.$('[data-pip-toggle]'),tip=host.$('#pg-pip-tip');
    assert.equal(toggle.getAttribute('aria-controls'),tip.id);assert.equal(toggle.getAttribute('aria-expanded'),'true');
    const next=host.$('[data-pip-next]'),first=host.$('[data-pip-title]').textContent;next.focus();next.click();
    assert.notEqual(host.$('[data-pip-title]').textContent,first);assert.equal(host.document.activeElement,next);
    host.$('[data-pip-hide] svg').dispatchEvent(new host.window.MouseEvent('click',{bubbles:true,cancelable:true,composed:true}));
    assert.equal(tip.hidden,true);assert.equal(toggle.getAttribute('aria-expanded'),'false');assert.equal(host.document.activeElement,toggle);
    host.input('.aw-note-input','Keep the floating guide out of my way.');const save=host.$('.aw-note-save');save.focus();save.click();
    assert.equal(host.document.activeElement,save);assert.equal(tip.hidden,true,'A contextual update respects a dismissed tip.');
    assert.match(host.$('[data-pip-topic]').textContent,/NOTE/i);
    host.$('[data-inspect-widget="app-notes"]').click();
    assert.equal(companion.parentElement,host.$('#pg-inspector'));assert.equal(tip.hidden,true);assert.equal(companion.hidden,false);
    toggle.focus();toggle.click();assert.equal(tip.hidden,false);assert.equal(host.document.activeElement,toggle);
    const escape=host.key('[data-pip-toggle]','Escape');assert.equal(escape.defaultPrevented,true);assert.equal(tip.hidden,true);assert.equal(host.controller.isOpen(),true);
    toggle.click();const guide=host.$('[data-pip-guide]');guide.focus();
    guide.querySelector('svg').dispatchEvent(new host.window.MouseEvent('click',{bubbles:true,cancelable:true,composed:true}));
    assertActiveTab(host,'guide');assert.equal(host.controller.isOpen(),true);assert.equal(host.document.activeElement,host.$('#pg-tab-guide'));
    assert.equal(companion.hidden,true);host.$('#pg-tab-preview').click();assert.equal(companion.hidden,false);
    assert.equal(host.$('.pg-companion'),companion);assert.equal(host.$('.aw-note-input').value,'Keep the floating guide out of my way.');
  }finally{host.dispose();}
});

test('phone-sized companions start minimized and contextual updates do not take focus or expand the tip',async()=>{
  const host=await createPlayground({width:390});
  try{
    const toggle=host.$('[data-pip-toggle]'),tip=host.$('#pg-pip-tip');
    assert.equal(tip.hidden,true);assert.equal(toggle.getAttribute('aria-expanded'),'false');
    host.input('.aw-note-input','A quiet guide on a small screen.');const save=host.$('.aw-note-save');save.focus();save.click();
    assert.equal(host.document.activeElement,save);assert.equal(tip.hidden,true);assert.equal(host.controller.isOpen(),false);
    toggle.focus();toggle.click();assert.equal(tip.hidden,false);assert.equal(host.document.activeElement,toggle);
    host.$('[data-pip-guide]').click();assertActiveTab(host,'guide');assert.equal(host.$('#pg-preview-slot .pg-widget'),host.root('app-notes'));
    assert.equal(host.document.activeElement,host.$('#pg-tab-guide'));
  }finally{host.dispose();}
});

test('background app completion preserves the inspected Pip context and the hidden collection stays quiet',async()=>{
  const host=await createPlayground({hash:'#/playground?sample=app-notes'});
  try{
    const focus=host.root('app-focus'),notes=host.root('app-notes'),input=notes.querySelector('.aw-note-input');
    const content=()=>({topic:host.$('[data-pip-topic]').textContent,title:host.$('[data-pip-title]').textContent,message:host.$('[data-pip-message]').textContent});
    // Model the real timer's asynchronous completion event at the host boundary.
    const completeFocus=()=>focus.dispatchEvent(new host.window.CustomEvent('retouch:widget-action',{
      bubbles:true,detail:{id:'app-focus',action:'focus-complete',remaining:0}
    }));
    host.input('.aw-note-input','Keep this note and its explanation together.');input.focus();
    const inspected=content(),route=host.window.location.hash;
    completeFocus();
    assert.deepEqual(content(),inspected);assert.equal(host.controller.isOpen(),true);
    assert.equal(host.$('#pg-preview-slot .pg-widget'),notes);assert.equal(host.window.location.hash,route);
    assert.equal(host.document.activeElement,input);assert.equal(input.value,'Keep this note and its explanation together.');

    const choice=notes.querySelectorAll('[data-aw-variant-choice]')[1];choice.focus();choice.click();
    const version=host.window.appWidgetDemos.find(demo=>demo.id==='app-notes').variants.find(variant=>variant.id===choice.dataset.awVariantChoice);
    assert.equal(host.$('[data-pip-title]').textContent,version.label+' version');
    assert.equal(host.$('[data-pip-message]').textContent,version.description);
    assert.equal(host.document.activeElement,choice);assert.equal(host.controller.isOpen(),true);

    host.$('[data-inspector-close]').click();await waitFor(()=>!host.controller.isOpen(),'Return to the collection before selecting studies.');
    const studies=host.$('#pg-collection-studies');studies.focus();studies.click();
    assert.equal(host.container.dataset.pgCollection,'studies');const introduction=content();
    completeFocus();
    assert.deepEqual(content(),introduction);assert.equal(host.controller.isOpen(),false);
    assert.equal(host.document.activeElement,studies);assert.equal(host.window.location.hash,studyRoute);
  }finally{host.dispose();}
});

test('inspecting and closing preserves the same morph editor, unsaved draft, other study state, and return focus',async()=>{
  const host=await createPlayground({hash:studyRoute});
  try{
    const root=host.root('study-morph'),input=root.querySelector('.is-compose-title'),home=root.parentElement;
    const opener=host.$('[data-inspect-widget="study-morph"]'),size=host.$('[data-type-size]');
    host.input('[data-type-size]','72');root.querySelector('[data-tour="morph-open"]').click();
    host.input('.is-compose-title','Keep this unsaved draft.');opener.click();
    assert.equal(host.controller.isOpen(),true);assert.equal(host.$('#pg-preview-slot .pg-widget'),root);
    assert.equal(host.$('#pg-preview-slot .is-compose-title'),input);assert.equal(input.value,'Keep this unsaved draft.');
    host.input('.is-compose-title','A revision made inside the inspector.');host.$('[data-inspector-close]').click();
    await waitFor(()=>!host.controller.isOpen(),'Inspector closes after history returns.');
    assert.equal(root.parentElement,home);assert.equal(home.querySelector('.is-compose-title'),input);
    assert.equal(input.value,'A revision made inside the inspector.');assert.equal(root.querySelector('.is-morph-editor').hidden,false);
    assert.equal(host.$('[data-type-size]'),size);assert.equal(size.value,'72');assert.equal(root.hasAttribute('data-expanded'),false);
    assert.equal(host.document.activeElement,opener);assert.equal(host.window.location.hash,studyRoute);
  }finally{host.dispose();}
});

test('clicking replaced theme icons updates the theme while preserving the open inspector, live editor, and route',async()=>{
  const host=await createPlayground({hash:studyRoute});
  try{
    const root=host.root('study-morph'),input=host.$('.is-compose-title'),note=host.$('.is-compose-note');
    host.$('[data-tour="morph-open"]').click();host.input('.is-compose-title','Preserve this composition');host.input('.is-compose-note','The theme is a preference, not a new editor.');
    host.$('[data-inspect-widget="study-morph"]').click();
    const theme=host.$('[data-inspector-theme]'),heading=host.$('#pg-inspector-title'),title=heading.textContent;
    const settingsEvents=[];root.addEventListener('retouch:settings',event=>settingsEvents.push(event.detail.theme));
    let navigationRequests=0;const historyBack=host.window.history.back.bind(host.window.history);
    host.window.history.back=()=>{navigationRequests++;historyBack();};
    assert.equal(theme.closest('.pg-floating-nav')!==null,true);assert.equal(theme.getAttribute('aria-label'),'Switch to dark mode');
    assert.match(theme.querySelector('use').getAttribute('href'),/#ph-moon$/);
    const initialHash=host.window.location.hash,moon=theme.querySelector('use');theme.focus();
    moon.dispatchEvent(new host.window.MouseEvent('click',{bubbles:true,cancelable:true,composed:true}));
    assert.equal(moon.isConnected,false,'The actual nested click target is replaced during the same dispatch.');
    assert.equal(navigationRequests,0,'A detached icon target must not request backdrop dismissal.');
    assert.equal(host.settings.theme,'dark');assert.equal(host.document.documentElement.dataset.theme,'dark');
    assert.equal(theme.getAttribute('aria-label'),'Switch to light mode');assert.match(theme.querySelector('use').getAttribute('href'),/#ph-sun$/);
    assert.equal(host.controller.isOpen(),true);assert.equal(host.document.activeElement,theme);assert.equal(host.window.location.hash,initialHash);
    assert.equal(host.$('#pg-preview-slot .pg-widget'),root);assert.equal(host.$('.is-compose-title'),input);assert.equal(input.value,'Preserve this composition');
    assert.equal(host.$('.is-compose-note'),note);assert.equal(note.value,'The theme is a preference, not a new editor.');
    assert.equal(host.$('#pg-inspector-title'),heading);assert.equal(heading.textContent,title);assertActiveTab(host,'preview');
    host.$('#pg-tab-guide').click();const guideHash=host.window.location.hash,sun=theme.querySelector('svg');
    sun.dispatchEvent(new host.window.MouseEvent('click',{bubbles:true,cancelable:true,composed:true}));
    assert.equal(sun.isConnected,false);assert.equal(navigationRequests,0);
    assert.equal(host.settings.theme,'light');assert.equal(theme.getAttribute('aria-label'),'Switch to dark mode');
    assert.match(theme.querySelector('use').getAttribute('href'),/#ph-moon$/);assertActiveTab(host,'guide');
    assert.equal(host.window.location.hash,guideHash);assert.equal(host.$('#pg-preview-slot .pg-widget'),root);assert.equal(input.value,'Preserve this composition');
    assert.deepEqual(host.themeChanges,['dark','light']);assert.deepEqual(settingsEvents,['dark','light']);
  }finally{host.dispose();}
});

test('native controls and labels operate their studies without opening the inspector',async()=>{
  const host=await createPlayground({hash:studyRoute});
  try{
    const list=host.$('[data-layout-choice="list"]');list.click();assert.equal(list.getAttribute('aria-pressed'),'true');
    host.$('[data-type-size]').closest('label').click();host.input('[data-type-size]','64');host.input('[data-type-weight]','700');
    assert.equal(host.$('.is-type-sample').style.fontSize,'64px');assert.equal(host.$('.is-type-sample').style.fontWeight,'700');
    const cobalt=host.$('[data-token="cobalt"]');cobalt.click();assert.equal(cobalt.getAttribute('aria-pressed'),'true');
    host.$('[data-tour="morph-open"]').click();host.$('.is-compose-title').click();host.input('.is-compose-title','A local draft');
    assert.equal(host.controller.isOpen(),false);assert.equal(host.window.location.hash,studyRoute);
    host.$('[data-inspect-widget="study-morph"]').click();assert.equal(host.controller.isOpen(),true);
  }finally{host.dispose();}
});

test('text selection and dragging do not inspect a card, while an ordinary background click does',async()=>{
  const host=await createPlayground({hash:studyRoute});
  try{
    const specimen=host.$('.is-type-sample'),range=host.document.createRange(),selection=host.window.getSelection();
    range.selectNodeContents(specimen);selection.addRange(range);specimen.click();assert.equal(host.controller.isOpen(),false);selection.removeAllRanges();
    specimen.dispatchEvent(new host.window.MouseEvent('pointerdown',{bubbles:true,clientX:10,clientY:10}));
    specimen.dispatchEvent(new host.window.MouseEvent('click',{bubbles:true,clientX:40,clientY:10}));assert.equal(host.controller.isOpen(),false);
    specimen.dispatchEvent(new host.window.MouseEvent('pointerdown',{bubbles:true,clientX:10,clientY:10}));
    specimen.dispatchEvent(new host.window.MouseEvent('click',{bubbles:true,clientX:11,clientY:10}));
    assert.equal(host.controller.isOpen(),true);assert.equal(host.$('#pg-preview-slot .pg-widget').dataset.appWidget,'study-type');
  }finally{host.dispose();}
});

test('floating tabs support keyboard navigation, ARIA panels, focus, and replace-only URL updates',async()=>{
  const host=await createPlayground({hash:'#/playground?sample=study-glass&tab=guide'});
  try{
    assert.equal(host.controller.isOpen(),true);assertActiveTab(host,'guide');const historyLength=host.window.history.length;
    assert.equal(host.key('#pg-tab-guide','ArrowRight').defaultPrevented,true);assertActiveTab(host,'preview');assert.equal(host.document.activeElement.id,'pg-tab-preview');
    host.key('#pg-tab-preview','ArrowRight');assertActiveTab(host,'code');assert.equal(host.window.location.hash,'#/playground?sample=study-glass&tab=code');
    host.key('#pg-tab-code','End');assertActiveTab(host,'guide');host.key('#pg-tab-guide','Home');assertActiveTab(host,'preview');
    host.key('#pg-tab-preview','ArrowLeft');assertActiveTab(host,'guide');assert.equal(host.key('#pg-tab-guide','a').defaultPrevented,false);
    assert.equal(host.window.history.length,historyLength);
    host.$('#pg-tab-preview').click();const guideCTA=host.$('[data-pip-guide]');guideCTA.focus();guideCTA.click();
    assertActiveTab(host,'guide');assert.equal(host.document.activeElement,host.$('#pg-tab-guide'));
  }finally{host.dispose();}
});

test('blank inspector space dismisses while component, chat bubble, navbar, and reading panels stay interactive',async()=>{
  const host=await createPlayground({hash:'#/playground?sample=study-glass'});
  try{
    const root=host.root('study-glass'),home=host.$('[data-widget-id="study-glass"] .pg-home-slot');
    host.$('[data-glass-mode="clear"]').click();assert.equal(host.controller.isOpen(),true);
    assert.equal(host.$('[data-glass-mode="clear"]').getAttribute('aria-pressed'),'true');
    host.$('.pg-chat-bubble').click();host.$('.pg-floating-nav').click();assert.equal(host.controller.isOpen(),true);
    host.$('#pg-tab-code').click();host.$('#pg-panel-code').click();assert.equal(host.controller.isOpen(),true);
    host.$('#pg-tab-guide').click();host.$('#pg-panel-guide').click();assert.equal(host.controller.isOpen(),true);
    host.$('#pg-tab-preview').click();host.$('#pg-inspector-body').click();
    await waitFor(()=>!host.controller.isOpen(),'Clicking blank inspector space dismisses.');
    assert.equal(root.parentElement,home);assert.equal(root.querySelector('[data-glass-mode="clear"]').getAttribute('aria-pressed'),'true');
    assert.equal(host.window.location.hash,studyRoute);
    host.route('sample=study-glass');host.$('#pg-inspector').click();assert.equal(host.controller.isOpen(),false);
  }finally{host.dispose();}
});

test('tour gates on the expected study and action without advancing until Continue is chosen',async()=>{
  const host=await createPlayground();
  try{
    host.$('#pg-start-tour').click();assert.equal(host.$('[data-tour-next]').disabled,true);
    assert.equal(host.container.dataset.pgCollection,'studies');assert.equal(host.window.location.hash,studyRoute);
    assert.equal(host.$('#pg-app-board').hidden,true);assert.equal(host.$('#pg-study-board').hidden,false);
    assert.equal(host.$('.pg-companion').hidden,true,'The tour coach is the only active bubble during lessons.');
    const emit=(root,detail)=>root.dispatchEvent(new host.window.CustomEvent('retouch:widget-action',{bubbles:true,detail}));
    emit(host.root('study-spring'),{id:'study-morph',action:'morph-open'});assert.equal(host.$('[data-tour-next]').disabled,true);
    emit(host.root('study-morph'),{id:'study-morph',action:'morph-close'});assert.equal(host.$('[data-tour-next]').disabled,true);
    host.$('[data-tour="morph-open"]').click();assert.equal(host.$('[data-tour-next]').disabled,false);
    assert.equal(host.$('.pg-lesson-progress').getAttribute('aria-label'),'Lesson 1 of 9');
    host.$('[data-tour-next]').click();assert.equal(host.$('[data-tour-next]').disabled,true);
    host.$('[data-tour="layout-change"]').click();assert.equal(host.$('[data-tour-next]').disabled,true);
    host.$('[data-tour="spring-release"]').click();assert.equal(host.$('[data-tour-next]').disabled,false);
    assert.equal(host.$('.pg-lesson-progress').getAttribute('aria-label'),'Lesson 2 of 9');
  }finally{host.dispose();}
});

test('keyboard collection changes pause a tour before hiding its required study',async()=>{
  const host=await createPlayground();
  try{
    host.$('#pg-start-tour').click();
    assert.equal(host.$('#pg-coach').hidden,false);assert.equal(host.$('.pg-companion').hidden,true);
    host.$('#pg-collection-studies').focus();host.key('#pg-collection-studies','Home');
    assert.equal(host.container.dataset.pgCollection,'apps');assert.equal(host.window.location.hash,'#/playground');
    assert.equal(host.document.activeElement,host.$('#pg-collection-apps'));
    assert.equal(host.$('#pg-coach').hidden,true,'Leaving the tour collection must pause the coach.');
    assert.equal(host.$('.pg-companion').hidden,false);
    assert.equal(host.$$('[data-widget-id]').some(article=>article.inert),false);
    assert.equal(host.$('.pg-lesson-target'),null);
    assert.deepEqual(JSON.parse(host.window.localStorage.getItem(progressKey)),{version:2,index:0,done:false,visited:true});
  }finally{host.dispose();}
});

test('continuing a morph lesson inside its inspector returns to the spring control on the board',async()=>{
  const host=await createPlayground();
  try{
    host.$('#pg-start-tour').click();const morph=host.root('study-morph'),home=morph.parentElement;
    host.$('[data-inspect-widget="study-morph"]').click();host.$('[data-tour="morph-open"]').click();
    assert.equal(host.$('[data-tour-next]').disabled,false);host.$('[data-tour-next]').click();
    assert.equal(host.controller.isOpen(),false);assert.equal(morph.parentElement,home);
    assert.equal(host.$('#pg-coach').parentElement,host.$('#pg-coach-home'));
    assert.equal(host.document.activeElement,host.$('[data-tour="spring-release"]'));
    assert.equal(host.$('[data-widget-id="study-spring"]').inert,false);assert.equal(host.window.location.hash,studyRoute);
    assert.equal(host.$('[data-tour-next]').disabled,true);host.$('[data-tour="spring-release"]').click();assert.equal(host.$('[data-tour-next]').disabled,false);
  }finally{host.dispose();}
});

test('skipping persists version-two progress and resuming restores the needed inspector context',async()=>{
  let saved;const host=await createPlayground({progress:{version:2,index:4,done:false,visited:true}});
  try{
    host.$('#pg-start-tour').click();assert.equal(host.controller.isOpen(),true);assertActiveTab(host,'preview');
    assert.equal(host.$('#pg-preview-slot .pg-widget').dataset.appWidget,'study-glass');assert.equal(host.document.activeElement,host.$('#pg-tab-code'));
    assert.equal(host.$('[data-tour-next]').disabled,true);host.$('#pg-tab-code').click();host.$('[data-tour-next]').click();host.$('[data-tour-skip]').click();
    saved=JSON.parse(host.window.localStorage.getItem(progressKey));assert.deepEqual(saved,{version:2,index:5,done:false,visited:true});
    assert.equal(host.$('#pg-coach').hidden,true);assert.equal(host.container.classList.contains('pg-touring'),false);
    assert.equal(host.$$('[data-widget-id]').some(article=>article.inert),false);assert.equal(host.document.activeElement,host.$('[data-inspector-close]'));
  }finally{host.dispose();}
  const resumed=await createPlayground({progress:saved});
  try{
    resumed.$('#pg-start-tour').click();assert.equal(resumed.controller.isOpen(),true);assertActiveTab(resumed,'preview');
    assert.equal(resumed.document.activeElement,resumed.$('#pg-tab-guide'));assert.equal(resumed.$('[data-tour-next]').disabled,true);
    assert.equal(resumed.$('.pg-lesson-progress').getAttribute('aria-label'),'Lesson 6 of 9');
  }finally{resumed.dispose();}
});

test('the full nine-lesson tour uses real controls, requires Cobalt, and records replayable completion',async()=>{
  const host=await createPlayground();
  try{
    const advance=()=>{assert.equal(host.$('[data-tour-next]').disabled,false);host.$('[data-tour-next]').click();};
    host.$('#pg-start-tour').click();host.$('[data-tour="morph-open"]').click();advance();
    host.$('[data-tour="spring-release"]').click();advance();host.$('[data-tour="layout-change"]').click();advance();
    host.$('[data-inspect-widget="study-glass"]').click();advance();host.$('#pg-tab-code').click();advance();host.$('#pg-tab-guide').click();advance();
    host.$('[data-inspector-close]').click();await waitFor(()=>!host.controller.isOpen(),'Tour returns to the board.');advance();
    host.$('[data-token="lime"]').click();assert.equal(host.$('[data-tour-next]').disabled,true);
    host.$('[data-token="cobalt"]').click();advance();assert.ok(host.$('[data-tour-finish]'));host.$('[data-tour-finish]').click();
    assert.deepEqual(JSON.parse(host.window.localStorage.getItem(progressKey)),{version:2,index:8,done:true,visited:true});
    assert.equal(host.$('#pg-coach').hidden,true);assert.equal(host.$$('[data-widget-id]').some(article=>article.inert),false);
    assert.equal(host.$('#pg-start-tour strong').textContent,'Replay the tour');assert.equal(host.document.activeElement,host.$('#pg-start-tour'));
    host.$('#pg-start-tour').click();assert.equal(host.$('.pg-lesson-progress').getAttribute('aria-label'),'Lesson 1 of 9');assert.equal(host.$('[data-tour-next]').disabled,false);
  }finally{host.dispose();}
});

test('preplayed studies and Replay acknowledge achieved states without hiding targets or erasing drafts',async()=>{
  for(const progress of [undefined,{version:2,index:8,done:true,visited:true}]){
    const host=await createPlayground({progress,hash:studyRoute});
    try{
      host.$('[data-tour="morph-open"]').click();host.input('.is-compose-title','Keep this existing composition.');
      host.$('[data-tour="spring-release"]').click();host.$('[data-layout-choice="list"]').click();
      const title=host.$('.is-compose-title'),layoutItems=host.$$('.is-layout-items > li');
      host.$('#pg-start-tour').click();
      for(const [index,id] of ['study-morph','study-spring','study-layout'].entries()){
        assert.equal(host.$('.pg-lesson-progress').getAttribute('aria-label'),'Lesson '+(index+1)+' of 9');
        assert.equal(host.$('[data-tour-next]').disabled,false,'The prior result should unlock Continue.');
        const target=host.$('.pg-lesson-target');assert.ok(target,'A study remains highlighted.');
        assert.equal(target.closest('[hidden]'),null);assert.notEqual(target.disabled,true);
        assert.ok(host.root(id)===target||host.root(id).contains(target));
        assert.equal(host.$('.is-compose-title'),title);assert.equal(title.value,'Keep this existing composition.');
        host.$('[data-tour-next]').click();
      }
      assert.equal(host.$('.pg-lesson-progress').getAttribute('aria-label'),'Lesson 4 of 9');
      assert.equal(host.$('[data-tour-next]').disabled,true,'Inspection still requires its own action.');
      assert.equal(host.$('[data-tour="spring-release"]').disabled,true,'Acknowledgment does not rearm the spring.');
      assert.equal(host.$('[data-layout-choice="list"]').getAttribute('aria-pressed'),'true');
      assert.deepEqual(host.$$('.is-layout-items > li'),layoutItems);assert.equal(host.controller.isOpen(),false);
    }finally{host.dispose();}
  }
});

test('app sample links open directly and invalid links recover while preserving previously mounted widgets',async()=>{
  const host=await createPlayground({hash:'#/playground?sample=app-weather'});
  try{
    assert.equal(host.controller.isOpen(),true);assert.equal(host.window.location.hash,'#/playground?sample=app-weather');assert.equal(host.notifications.length,0);
    assert.equal(host.container.dataset.pgCollection,'apps');assert.equal(host.$('#pg-preview-slot .pg-widget'),host.root('app-weather'));
    const weather=host.root('app-weather'),weatherHome=host.$('[data-widget-id="app-weather"] .pg-home-slot');
    host.$('[data-weather-day="1"]').click();
    const glass=host.root('study-glass'),home=glass.parentElement;
    host.route('sample=study-glass&tab=guide');assertActiveTab(host,'guide');host.$('#pg-tab-preview').click();host.$('[data-glass-mode="clear"]').click();
    assert.equal(host.container.dataset.pgCollection,'studies');assert.equal(weather.parentElement,weatherHome);
    assert.equal(weather.querySelector('[data-weather-day="1"]').getAttribute('aria-pressed'),'true');
    host.route('sample=study-type');assert.equal(glass.parentElement,home);assert.equal(glass.hasAttribute('data-expanded'),false);
    assert.equal(glass.querySelector('[data-glass-mode="clear"]').getAttribute('aria-pressed'),'true');assert.equal(host.$('#pg-preview-slot .pg-widget').dataset.appWidget,'study-type');
    host.route('sample=missing-study');assert.equal(host.controller.isOpen(),false);assert.equal(host.window.location.hash,'#/playground');
    assert.equal(host.$$('.pg-home-slot > .pg-widget').length,22);assert.equal(host.$$('.pg-widget[data-expanded]').length,0);
    assert.equal(host.notifications.length,1);assert.equal(host.container.dataset.pgCollection,'apps');
  }finally{host.dispose();}
});

test('destroy releases pending save work, tour timers, study listeners, and transient inspector state',async()=>{
  const host=await createPlayground();
  try{
    const focus=host.$('[data-tour="focus-start"]'),task=host.$('[data-task="wireframes"]'),companion=host.$('.pg-companion');
    focus.click();assert.ok(host.intervals.size>0,'The app timer is running before teardown.');
    host.$('#pg-collection-studies').click();
    host.$('[data-feedback-save]').click();assert.equal(host.$('[data-feedback-save]').getAttribute('aria-busy'),'true');assert.ok(host.timeouts.size>0);
    const trigger=host.$('[data-tour="morph-open"]'),morph=host.root('study-morph'),home=morph.parentElement;
    host.$('#pg-start-tour').click();host.route('sample=study-glass');host.controller.destroy();host.controller.destroy();
    assert.equal(host.intervals.size,0);assert.equal(host.timeouts.size,0);assert.equal(host.frames.size,0);
    assert.equal(host.$('#pg-inspector'),null);assert.equal(host.$('#pg-coach'),null);assert.equal(host.$('#pg-widget-styles'),null);
    assert.equal(host.$('.pg-companion'),null);assert.equal(companion.isConnected,false);
    assert.equal(host.document.documentElement.classList.contains('pg-inspecting'),false);assert.equal(host.document.documentElement.classList.contains('pg-touring-active'),false);
    assert.equal(host.container.classList.contains('pg-touring'),false);assert.equal(host.$$('[data-widget-id]').some(article=>article.inert),false);
    assert.equal(host.$$('.pg-widget[data-expanded]').length,0);assert.equal(morph.parentElement,home);
    assert.equal(host.$$('.pg-home-slot > .pg-widget').length,22);
    trigger.click();assert.equal(trigger.getAttribute('aria-expanded'),'false');
    focus.click();assert.equal(host.intervals.size,0,'A detached app listener cannot restart a timer.');
    const count=host.$('.aw-task-count').textContent;task.click();assert.equal(host.$('.aw-task-count').textContent,count,'Task listeners have been removed.');
  }finally{host.dispose();}
});

test('tour hydration handles malformed, blocked, outdated, and out-of-range progress',async()=>{
  const host=await createPlayground();
  try{
    const read=value=>JSON.parse(JSON.stringify(host.window.readTourProgress({getItem:()=>value})));
    const empty={index:0,done:false,visited:false};
    assert.deepEqual(read('{broken'),empty);assert.deepEqual(read('null'),empty);
    assert.deepEqual(read(JSON.stringify({version:1,index:6,done:true,visited:true})),empty);
    assert.deepEqual(read(JSON.stringify({version:2,index:-2,done:1,visited:'yes'})),empty);
    assert.deepEqual(read(JSON.stringify({version:2,index:999,done:true,visited:true})),{index:8,done:true,visited:true});
    assert.deepEqual(JSON.parse(JSON.stringify(host.window.readTourProgress({getItem(){throw new Error('Blocked');}}))),empty);
  }finally{host.dispose();}
});

test('Playground copy and download source retain attribution across every format',async()=>{
  const host=await createPlayground({hash:studyRoute}),copied=[];
  try{
    host.window.navigator.clipboard.writeText=async text=>copied.push(text);
    host.$('[data-inspect-widget="study-morph"]').click();
    await waitFor(()=>host.$('#pg-inspector').open,'The component inspector should open.');
    host.$('#pg-tab-code').click();
    const demo=host.window.interactionDemos.find(item=>item.id==='study-morph');
    const expected={
      html:sourceAttributionHeader('html')+'\n'+formatHTML(demo.html),
      css:sourceAttributionHeader('css')+'\n/* Geist is embedded in the complete example. Public assets: docs/asset-credits.md. */\n'+formatCSS(demoBaseCSS.slice(demoBaseCSS.indexOf(':root'))+'\n'+demo.css),
      js:sourceAttributionHeader('js')+'\n('+demo.setup.toString()+')();',
      complete:buildDemoDocument(demo,{standalone:true,...host.settings})
    };
    for(const format of ['html','css','js','complete']){
      host.$('[data-pg-code="'+format+'"]').click();assert.equal(host.$('#pg-code-source').textContent,expected[format]);
      host.$('[data-pg-copy]').click();await tick();assert.equal(copied.at(-1),expected[format]);
    }
    assert.ok(copied.at(-1).includes(projectLicenseText));assert.match(copied.at(-1),/<footer class="retouch-attribution"/);
    let downloaded;
    host.window.Blob=Blob;host.window.URL.createObjectURL=blob=>{downloaded=blob;return 'blob:attributed-export';};host.window.HTMLAnchorElement.prototype.click=function(){};
    host.$('[data-pg-download]').click();assert.equal(await downloaded.text(),expected.complete,'Download and Full example carry identical attributed source.');
    host.$('#pg-tab-guide').click();assert.equal(host.$('.pg-guide-sources a[href="'+attributionUrl+'"]').textContent.trim().startsWith(attributionText),true);
    assert.ok(host.$('.pg-guide-sources a[href="#/credits"]'));assert.ok(host.$('.pg-footer a[href="#/credits"]'));assert.deepEqual(host.errors,[]);
  }finally{host.dispose();}
});
