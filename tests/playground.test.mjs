import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {JSDOM,VirtualConsole} from 'jsdom';
import {playgroundLessons,widgetLessons} from '../src/playground-learning.js';
import {pgIcon} from '../src/playground-assets.js';
import {pipMarkup,bindPip} from '../src/playground-mascot.js';
import {buildDemoDocument,demoBaseCSS} from '../src/runtime.js';
import {formatHTML,formatCSS} from '../src/code-format.js';

const progressKey='retouch.playground.tour.v2';
const studyIds=['study-morph','study-type','study-spring','study-layout','study-feedback','study-progress','study-glass','study-dock','study-stack','study-tokens'];
const [studySource,playgroundSource,viewportSource]=await Promise.all([
  readFile(new URL('../src/demos/interaction-studies.js',import.meta.url),'utf8'),
  readFile(new URL('../src/playground.js',import.meta.url),'utf8'),
  readFile(new URL('../src/playground-viewport.js',import.meta.url),'utf8')
]);
const plainModule=source=>source.replace(/^import [^\n]+;[\t ]*$/gm,'').replace(/^export (?=(?:const|function|class)\b)/gm,'');
const tick=()=>new Promise(resolve=>setTimeout(resolve,0));
async function waitFor(predicate,message){
  for(let attempt=0;attempt<40;attempt++){if(predicate())return;await new Promise(resolve=>setTimeout(resolve,5));}
  assert.ok(predicate(),message);
}

// Evaluate setups and the host in the browser realm so AbortSignal, events,
// DOM globals, and listeners are compatible. Shims cover rendering APIs only.
async function createPlayground({hash='#/playground',progress,initialTheme='light'}={}){
  const errors=[],notifications=[],intervals=new Set(),timeouts=new Set(),frames=new Set();
  const virtualConsole=new VirtualConsole();
  virtualConsole.on('jsdomError',error=>{if(error.type!=='not-implemented')errors.push(error.cause?.stack||error.message);});
  const dom=new JSDOM('<main id="main" tabindex="-1"></main>',{
    url:'https://retouch.example/retouch-ui/'+hash,runScripts:'outside-only',pretendToBeVisual:true,virtualConsole
  });
  const window=dom.window,document=window.document,container=document.querySelector('#main');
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
  Object.assign(window,{playgroundLessons,widgetLessons,pgIcon,pipMarkup,bindPip,buildDemoDocument,demoBaseCSS,formatHTML,formatCSS});
  try{
    window.eval('(function(){'+plainModule(viewportSource)+'\nObject.assign(window,{bindPlaygroundViewport});})();');
    window.eval('(function(){'+plainModule(studySource)+'\nObject.assign(window,{interactionDemos});})();');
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

test('the pattern board uses ten native studies, Pip, footer inspect controls, and a floating dialog navbar',async()=>{
  const host=await createPlayground();
  try{
    assert.deepEqual(host.$$('[data-widget-id]').map(article=>article.dataset.widgetId),studyIds);
    assert.equal(host.$$('iframe').length,0);assert.ok(host.$('.pg-intro .pip-face'));assert.equal(host.$('.pg-intro img'),null);
    for(const id of studyIds)assert.equal(host.$('[data-inspect-widget="'+id+'"]').classList.contains('pg-card-caption'),true);
    host.$('[data-inspect-widget="study-glass"]').click();
    const dialog=host.$('#pg-inspector'),nav=host.$('.pg-floating-nav');
    assert.equal(dialog.tagName,'DIALOG');assert.equal(dialog.open,true);assert.equal(nav.closest('dialog'),dialog);
    assert.equal(nav.closest('#pg-inspector-body'),null);assert.ok(nav.querySelector('[data-inspector-close]'));
    assert.deepEqual([...nav.querySelectorAll('[role="tab"]')].map(tab=>tab.textContent.trim()),['Preview','Code','Design guide']);
    assert.ok(host.$('#pg-panel-preview .pg-explainer .pip-face'));assertActiveTab(host,'preview');
  }finally{host.dispose();}
});

test('inspecting and closing preserves the same morph editor, unsaved draft, other study state, and return focus',async()=>{
  const host=await createPlayground();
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
    assert.equal(host.document.activeElement,opener);assert.equal(host.window.location.hash,'#/playground');
  }finally{host.dispose();}
});

test('clicking replaced theme icons updates the theme while preserving the open inspector, live editor, and route',async()=>{
  const host=await createPlayground();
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
  const host=await createPlayground();
  try{
    const list=host.$('[data-layout-choice="list"]');list.click();assert.equal(list.getAttribute('aria-pressed'),'true');
    host.$('[data-type-size]').closest('label').click();host.input('[data-type-size]','64');host.input('[data-type-weight]','700');
    assert.equal(host.$('.is-type-sample').style.fontSize,'64px');assert.equal(host.$('.is-type-sample').style.fontWeight,'700');
    const cobalt=host.$('[data-token="cobalt"]');cobalt.click();assert.equal(cobalt.getAttribute('aria-pressed'),'true');
    host.$('[data-tour="morph-open"]').click();host.$('.is-compose-title').click();host.input('.is-compose-title','A local draft');
    assert.equal(host.controller.isOpen(),false);assert.equal(host.window.location.hash,'#/playground');
    host.$('[data-inspect-widget="study-morph"]').click();assert.equal(host.controller.isOpen(),true);
  }finally{host.dispose();}
});

test('text selection and dragging do not inspect a card, while an ordinary background click does',async()=>{
  const host=await createPlayground();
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
    host.$('#pg-tab-preview').click();const guideCTA=host.$('[data-show-guide]');guideCTA.focus();guideCTA.click();
    assertActiveTab(host,'guide');assert.equal(host.document.activeElement,host.$('#pg-tab-guide'));
  }finally{host.dispose();}
});

test('blank inspector space dismisses while component, explanation, navbar, and reading panels stay interactive',async()=>{
  const host=await createPlayground({hash:'#/playground?sample=study-glass'});
  try{
    const root=host.root('study-glass'),home=host.$('[data-widget-id="study-glass"] .pg-home-slot');
    host.$('[data-glass-mode="clear"]').click();assert.equal(host.controller.isOpen(),true);
    assert.equal(host.$('[data-glass-mode="clear"]').getAttribute('aria-pressed'),'true');
    host.$('.pg-explainer').click();host.$('.pg-floating-nav').click();assert.equal(host.controller.isOpen(),true);
    host.$('#pg-tab-code').click();host.$('#pg-panel-code').click();assert.equal(host.controller.isOpen(),true);
    host.$('#pg-tab-guide').click();host.$('#pg-panel-guide').click();assert.equal(host.controller.isOpen(),true);
    host.$('#pg-tab-preview').click();host.$('#pg-inspector-body').click();
    await waitFor(()=>!host.controller.isOpen(),'Clicking blank inspector space dismisses.');
    assert.equal(root.parentElement,home);assert.equal(root.querySelector('[data-glass-mode="clear"]').getAttribute('aria-pressed'),'true');
    assert.equal(host.window.location.hash,'#/playground');
    host.route('sample=study-glass');host.$('#pg-inspector').click();assert.equal(host.controller.isOpen(),false);
  }finally{host.dispose();}
});

test('tour gates on the expected study and action without advancing until Continue is chosen',async()=>{
  const host=await createPlayground();
  try{
    host.$('#pg-start-tour').click();assert.equal(host.$('[data-tour-next]').disabled,true);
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

test('continuing a morph lesson inside its inspector returns to the spring control on the board',async()=>{
  const host=await createPlayground();
  try{
    host.$('#pg-start-tour').click();const morph=host.root('study-morph'),home=morph.parentElement;
    host.$('[data-inspect-widget="study-morph"]').click();host.$('[data-tour="morph-open"]').click();
    assert.equal(host.$('[data-tour-next]').disabled,false);host.$('[data-tour-next]').click();
    assert.equal(host.controller.isOpen(),false);assert.equal(morph.parentElement,home);
    assert.equal(host.$('#pg-coach').parentElement,host.$('#pg-coach-home'));
    assert.equal(host.document.activeElement,host.$('[data-tour="spring-release"]'));
    assert.equal(host.$('[data-widget-id="study-spring"]').inert,false);assert.equal(host.window.location.hash,'#/playground');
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
    const host=await createPlayground({progress});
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

test('invalid and legacy sample links recover while switching studies returns the previous live node',async()=>{
  const host=await createPlayground({hash:'#/playground?sample=app-weather'});
  try{
    assert.equal(host.controller.isOpen(),false);assert.equal(host.window.location.hash,'#/playground');assert.equal(host.notifications.length,1);
    const glass=host.root('study-glass'),home=glass.parentElement;
    host.route('sample=study-glass&tab=guide');assertActiveTab(host,'guide');host.$('#pg-tab-preview').click();host.$('[data-glass-mode="clear"]').click();
    host.route('sample=study-type');assert.equal(glass.parentElement,home);assert.equal(glass.hasAttribute('data-expanded'),false);
    assert.equal(glass.querySelector('[data-glass-mode="clear"]').getAttribute('aria-pressed'),'true');assert.equal(host.$('#pg-preview-slot .pg-widget').dataset.appWidget,'study-type');
    host.route('sample=missing-study');assert.equal(host.controller.isOpen(),false);assert.equal(host.window.location.hash,'#/playground');
    assert.equal(host.$$('.pg-home-slot > .pg-widget').length,10);assert.equal(host.$$('.pg-widget[data-expanded]').length,0);
  }finally{host.dispose();}
});

test('destroy releases pending save work, tour timers, study listeners, and transient inspector state',async()=>{
  const host=await createPlayground();
  try{
    host.$('[data-feedback-save]').click();assert.equal(host.$('[data-feedback-save]').getAttribute('aria-busy'),'true');assert.ok(host.timeouts.size>0);
    const trigger=host.$('[data-tour="morph-open"]'),morph=host.root('study-morph'),home=morph.parentElement;
    host.$('#pg-start-tour').click();host.route('sample=study-glass');host.controller.destroy();host.controller.destroy();
    assert.equal(host.intervals.size,0);assert.equal(host.timeouts.size,0);assert.equal(host.frames.size,0);
    assert.equal(host.$('#pg-inspector'),null);assert.equal(host.$('#pg-coach'),null);assert.equal(host.$('#pg-widget-styles'),null);
    assert.equal(host.document.documentElement.classList.contains('pg-inspecting'),false);assert.equal(host.document.documentElement.classList.contains('pg-touring-active'),false);
    assert.equal(host.container.classList.contains('pg-touring'),false);assert.equal(host.$$('[data-widget-id]').some(article=>article.inert),false);
    assert.equal(host.$$('.pg-widget[data-expanded]').length,0);assert.equal(morph.parentElement,home);
    trigger.click();assert.equal(trigger.getAttribute('aria-expanded'),'false');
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
