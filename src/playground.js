import {interactionDemos} from './demos/interaction-studies.js';
import {appWidgetDemos} from './demos/app-widgets.js';
import {playgroundLessons, widgetLessons} from './playground-learning.js';
import {pgIcon} from './playground-assets.js';
import {pipMarkup, bindPip} from './playground-mascot.js';
import {bindPlaygroundViewport} from './playground-viewport.js';
import {mountPipCompanion} from './playground-companion.js';
import {buildDemoDocument, demoBaseCSS, sourceAttributionHeader} from './runtime.js';
import {formatHTML, formatCSS} from './code-format.js';
import {attributionText,attributionUrl} from './attribution.js';

const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const progressKey = 'retouch.playground.tour.v2';
const large = new Set(['study-morph']);
const wide = new Set(['study-type','study-spring','study-layout','study-glass','study-dock']);
const boardOrder = ['study-morph','study-type','study-spring','study-layout','study-feedback','study-progress','study-glass','study-dock','study-stack','study-tokens'];
const ordered = [...interactionDemos].sort((a,b)=>boardOrder.indexOf(a.id)-boardOrder.indexOf(b.id));
const appOrder=['app-music','app-focus','app-activity','app-weather','app-calendar','app-meeting','app-flight','app-charging','app-connectivity','app-tasks','app-notes','app-team'];
const orderedApps=[...appWidgetDemos].sort((a,b)=>appOrder.indexOf(a.id)-appOrder.indexOf(b.id));
const allWidgets=[...ordered,...orderedApps];
const collectionFor=id=>id?.startsWith('app-')?'apps':'studies';
const sizeFor=demo=>demo.category==='apps'?demo.size:large.has(demo.id)?'large':wide.has(demo.id)?'wide':'square';

export function readTourProgress(storage) {
  try {
    const data = JSON.parse(storage.getItem(progressKey) || 'null');
    if(data?.version !== 2) return {index:0,done:false,visited:false};
    return {index:Number.isInteger(data.index)?Math.max(0,Math.min(playgroundLessons.length-1,data.index)):0,done:data.done===true,visited:data.visited===true};
  } catch { return {index:0,done:false,visited:false}; }
}

/** Native widget nodes move between the board and inspector; their state stays alive. */
export function mountPlayground(container, {notify=()=>{}, settings=()=>({motion:'system'}), totalExamples=111, onToggleTheme=()=>{}}={}) {
  const abort = new AbortController();
  const signal = abort.signal;
  const $ = selector => container.querySelector(selector);
  const all = selector => [...container.querySelectorAll(selector)];
  const on = (node,event,callback,options={}) => node?.addEventListener(event,callback,{...options,signal});
  const widgetMap = new Map();
  const triedActions = new Set();
  const cleanups = [];
  let storage;try{storage=window.localStorage;}catch{}
  let progress = readTourProgress(storage);
  let currentId = null, wantedId = null, activeTab = 'preview', codeTab = 'html';
  let returnFocus = null, transition = null, moveSequence = 0, destroyed = false;
  let tourActive = false, lessonComplete = false, lessonTarget = null, coachTimer = 0;
  let closingRequested = false;
  let collection='apps';
  let companion;
  const reduced = () => settings().motion==='reduce' || matchMedia('(prefers-reduced-motion:reduce)').matches;
  const titleFor = id => widgetMap.get(id)?.demo.title || 'Component';
  const say = text => {const live=document.querySelector('#pg-inspector[open] #pg-dialog-announcement')||$('#pg-announcement');if(live)live.textContent=text;};
  const saveProgress = () => {
    try {storage?.setItem(progressKey,JSON.stringify({version:2,...progress}));}
    catch {say('Tour progress will last for this visit. Browser storage is unavailable.');}
  };
  const introLabel = () => progress.done?'Replay the tour':progress.visited?'Continue the tour':'Show me around';
  const iconButton = (name,label,attr) => '<button class="pg-icon-button" type="button" aria-label="'+escape(label)+'" '+attr+'>'+pgIcon(name)+'</button>';
  const card = (demo,index) => '<article class="pg-card'+(demo.category==='apps'?' pg-card-app pg-app-'+demo.size:large.has(demo.id)?' pg-card-large':wide.has(demo.id)?' pg-card-wide':'')+'" data-widget-id="'+demo.id+'" aria-label="'+escape(demo.title)+'">'+
    '<div class="pg-home-slot"><div class="pg-widget" data-app-widget="'+demo.id+'"></div></div>'+
    '<button class="pg-card-caption" type="button" data-inspect-widget="'+demo.id+'" aria-label="Look inside '+escape(demo.title)+'"><span class="pg-card-number">'+String(index+1).padStart(2,'0')+'</span><span class="pg-card-name">'+escape(demo.shortTitle||demo.title)+'</span>'+(demo.category==='apps'?'<span class="pg-version-count">'+(demo.variants?.length||3)+' versions</span>':'')+pgIcon('arrow-up-right')+'</button></article>';

  container.innerHTML =
    '<section class="pg-intro" aria-labelledby="pg-title"><div><div class="pg-eyebrow" id="pg-intro-eyebrow">THE WIDGET COLLECTION</div><h1 id="pg-title">Small interfaces. Many possibilities.</h1><p id="pg-intro-description">Twelve useful widgets. Three ways to make each one yours.</p></div>'+
    '<button class="pg-tour-start" id="pg-start-tour" type="button">'+pipMarkup({className:'pg-intro-pip'})+'<span><strong>'+introLabel()+'</strong><small>Learn with Pip · '+playgroundLessons.length+' little lessons</small></span>'+pgIcon('arrow-right')+'</button></section>'+
    '<div class="pg-collection-bar"><div class="pg-collections" role="tablist" aria-label="Playground collections"><button type="button" role="tab" id="pg-collection-apps" data-collection="apps" aria-controls="pg-app-board" aria-selected="true">App widgets <span>12</span></button><button type="button" role="tab" id="pg-collection-studies" data-collection="studies" aria-controls="pg-study-board" aria-selected="false" tabindex="-1">UI studies <span>10</span></button></div><p id="pg-collection-note">Same purpose. A different point of view.</p></div>'+
    '<section class="pg-app-board" id="pg-app-board" role="tabpanel" aria-labelledby="pg-collection-apps">'+orderedApps.map(card).join('')+'</section>'+
    '<section class="pg-board" id="pg-study-board" role="tabpanel" aria-labelledby="pg-collection-studies" hidden>'+ordered.map(card).join('')+'</section>'+
    '<footer class="pg-footer"><span>'+pgIcon('hand-tap')+' Try a control. Open a study. Make it yours.</span><div><a href="#/explore">Explore all '+totalExamples+' examples '+pgIcon('arrow-up-right')+'</a><a href="#/handbook">Read the handbook</a><a href="#/credits">Attribution &amp; licenses</a></div></footer>'+
    '<div id="pg-coach-home"></div><div id="pg-announcement" class="sr-only" role="status" aria-live="polite"></div>';

  const style = document.createElement('style');
  style.id = 'pg-widget-styles';
  style.textContent = allWidgets.map(d=>d.css).join('\n');
  container.prepend(style);
  for(const demo of allWidgets) {
    const home = $('[data-widget-id="'+demo.id+'"] .pg-home-slot');
    const root = home.querySelector('.pg-widget');
    root.innerHTML = demo.html;
    widgetMap.set(demo.id,{demo,root,home,article:home.parentElement});
    const cleanup = demo.setup({root,signal,announce:say});
    if(typeof cleanup==='function') cleanups.push(cleanup);
  }

  const dialog = document.createElement('dialog');
  dialog.id = 'pg-inspector';
  dialog.className = 'pg-inspector';
  dialog.setAttribute('aria-labelledby','pg-inspector-title');
  dialog.innerHTML =
    '<header class="pg-inspector-header"><div class="pg-inspector-heading"><span id="pg-inspector-eyebrow">Inside the interaction</span><h2 id="pg-inspector-title">Component</h2></div></header>'+
    '<div class="pg-inspector-body" id="pg-inspector-body"></div>'+
    '<nav class="pg-floating-nav" aria-label="Component inspector"><div class="pg-capsule" role="tablist" aria-label="Component views">'+[['preview','Preview','play'],['code','Code','code'],['guide','Design guide','book-open']].map(([id,label,icon])=>'<button type="button" role="tab" id="pg-tab-'+id+'" data-inspector-tab="'+id+'" aria-controls="pg-panel-'+id+'" aria-selected="'+(id==='preview')+'" tabindex="'+(id==='preview'?0:-1)+'">'+pgIcon(icon)+'<span>'+label+'</span></button>').join('')+'</div><span class="pg-nav-divider" aria-hidden="true"></span>'+
    iconButton(settings().theme==='dark'?'sun':'moon',settings().theme==='dark'?'Switch to light mode':'Switch to dark mode','data-inspector-theme')+
    iconButton('x','Close component','data-inspector-close')+'</nav><div id="pg-inspector-coach"></div><div id="pg-dialog-announcement" class="sr-only" role="status" aria-live="polite"></div>';
  document.body.append(dialog);

  const coach = document.createElement('aside');
  coach.className = 'pg-coach';
  coach.id = 'pg-coach';
  coach.hidden = true;
  coach.setAttribute('aria-label','Pip’s guided tour');
  $('#pg-coach-home').append(coach);
  companion=mountPipCompanion({home:container,dialog,signal,onTour:startTour,onGuide:id=>{
    if(currentId===id)setTab('guide');else requestOpen(id,companion.element.querySelector('[data-pip-toggle]'),'guide');
    dialog.querySelector('#pg-tab-guide')?.focus({preventScroll:true});
  }});
  cleanups.push(()=>companion.destroy());
  const unbindPip=bindPip(document,{signal});if(typeof unbindPip==='function')cleanups.push(unbindPip);
  const unbindViewport=bindPlaygroundViewport({signal});if(typeof unbindViewport==='function')cleanups.push(unbindViewport);

  function setTitle(id) {
    document.title = (id ? titleFor(id) : collection==='apps'?'Small interfaces. Many possibilities.':'Play with the building blocks.')+' — Retouch UI';
  }
  const collectionURL=()=>collection==='apps'?'#/playground':'#/playground?collection=studies';
  function setCollection(next,{writeURL=false}={}) {
    collection=next==='studies'?'studies':'apps';
    container.dataset.pgCollection=collection;
    $('#pg-app-board').hidden=collection!=='apps';$('#pg-study-board').hidden=collection!=='studies';
    for(const button of all('[data-collection]')){const selected=button.dataset.collection===collection;button.setAttribute('aria-selected',String(selected));button.tabIndex=selected?0:-1;}
    $('#pg-intro-eyebrow').textContent=collection==='apps'?'THE WIDGET COLLECTION':'INTERACTIVE UI STUDIES';
    $('#pg-title').textContent=collection==='apps'?'Small interfaces. Many possibilities.':'Play with the building blocks.';
    $('#pg-intro-description').textContent=collection==='apps'?'Twelve useful widgets. Three ways to make each one yours.':'Ten small experiments in motion, type, layout, and feedback.';
    $('#pg-collection-note').textContent=collection==='apps'?'Same purpose. A different point of view.':'Try the mechanism. Learn the thinking.';
    companion?.setCollection(collection);
    if(writeURL)history.replaceState(null,'',collectionURL());
    if(!currentId)setTitle(null);
  }
  for(const button of all('[data-collection]')) {
    on(button,'click',()=>{if(tourActive)stopTour(false);setCollection(button.dataset.collection,{writeURL:true});});
    on(button,'keydown',event=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      event.preventDefault();const next=event.key==='Home'?'apps':event.key==='End'?'studies':collection==='apps'?'studies':'apps';
      if(tourActive)stopTour(false);
      setCollection(next,{writeURL:true});$('#pg-collection-'+next).focus();
    });
  }
  function finishTransition(node, sequence) {
    if(sequence!==moveSequence) return;
    node?.style.removeProperty('view-transition-name');
    node?.style.removeProperty('transform-origin');
    transition=null;
  }
  function moveWidget(node, mutate, after, animate=true) {
    const sequence=++moveSequence;
    transition?.skipTransition?.();
    for(const {root} of widgetMap.values()) root.style.removeProperty('view-transition-name');
    const before=node?.getBoundingClientRect();
    const update=()=>{if(sequence!==moveSequence||destroyed)return;mutate();after?.();};
    if(!animate||reduced()||!node){update();return;}
    if(typeof document.startViewTransition==='function'&&document.visibilityState!=='hidden') {
      node.style.viewTransitionName='retouch-active-widget';
      try {
        transition=document.startViewTransition(update);
        transition.ready.catch(()=>{});
        transition.finished.catch(()=>{}).finally(()=>finishTransition(node,sequence));
        return;
      } catch {node.style.removeProperty('view-transition-name');}
    }
    update();
    const end=node.getBoundingClientRect();
    if(before?.width&&end.width&&node.animate) {
      node.style.transformOrigin='top left';
      const animation=node.animate([
        {transform:'translate('+(before.left-end.left)+'px,'+(before.top-end.top)+'px) scale('+(before.width/end.width)+','+(before.height/end.height)+')',borderRadius:'22px'},
        {transform:'none',borderRadius:'22px'}
      ],{duration:reduced()?0:420,easing:'cubic-bezier(.22,1,.36,1)'});
      animation.finished.catch(()=>{}).finally(()=>finishTransition(node,sequence));
    }
  }
  function renderAnatomy(lesson) {
    return '<div class="pg-anatomy">'+(lesson?.anatomy||[]).map((item,index)=>'<div><span>'+String(index+1).padStart(2,'0')+'</span><p><strong>'+escape(item.label)+'</strong>'+escape(item.detail)+'</p></div>').join('')+'</div>';
  }
  function renderGuide(demo, lesson) {
    const principles=lesson?.principles||demo.principles||[];
    return '<div class="pg-guide-intro"><span class="pg-eyebrow">THE DESIGN DECISIONS</span><h3>'+escape(lesson?.application?.title||'A small part of a real product')+'</h3><p>'+escape(lesson?.application?.body||demo.usage)+'</p></div>'+
      (demo.variants?.length?'<section class="pg-guide-versions"><h4>One widget, '+demo.variants.length+' points of view</h4><div>'+demo.variants.map(variant=>'<article><strong>'+escape(variant.label)+'</strong><p>'+escape(variant.description)+'</p><button type="button" data-guide-variant="'+escape(variant.id)+'">Try '+escape(variant.label)+' '+pgIcon('arrow-up-right')+'</button></article>').join('')+'</div></section>':'')+
      '<div class="pg-guide-anatomy"><h4>Inside the component</h4>'+renderAnatomy(lesson)+'</div><div class="pg-guide-columns"><section><h4>What makes it work</h4>'+principles.map(p=>typeof p==='string'?'<p>'+escape(p)+'</p>':'<div class="pg-principle"><strong>'+escape(p.title)+'</strong><p>'+escape(p.body)+'</p></div>').join('')+
      '<div class="pg-challenge"><span>'+pgIcon('sparkle')+' Try a variation</span><h4>'+escape(lesson?.challenge?.title||'Make it your own')+'</h4><p>'+escape(lesson?.challenge?.body||'Adjust one property at a time and compare the result.')+'</p></div></section>'+
      '<section><h4>Accessible by design</h4><ul>'+(lesson?.accessibility||demo.accessibility).map(v=>'<li>'+escape(v)+'</li>').join('')+'</ul><h4>Keep it responsive</h4><ul>'+(lesson?.performance||demo.performance).map(v=>'<li>'+escape(v)+'</li>').join('')+'</ul>'+
      '<h4>Explore the building blocks</h4><div class="pg-related-links">'+(lesson?.related||demo.related||[]).map(id=>'<a href="#/example/'+escape(id)+'">'+escape(id.replaceAll('-',' '))+pgIcon('arrow-up-right')+'</a>').join('')+'</div></section></div>'+
      '<div class="pg-guide-sources"><a href="'+escape(attributionUrl)+'" target="_blank" rel="noopener noreferrer">'+escape(attributionText)+' '+pgIcon('arrow-up-right')+'</a><a href="#/credits">Attribution &amp; licenses</a><a href="./docs/asset-credits.md" target="_blank" rel="noopener">Public assets and licenses '+pgIcon('arrow-up-right')+'</a><a href="https://github.com/palcchi/retouch-ui/blob/main/src/demos/'+(demo.category==='apps'?'app-widgets':'interaction-studies')+'.js" target="_blank" rel="noopener">Source on GitHub '+pgIcon('arrow-up-right')+'</a></div>';
  }
  function renderInspector(demo) {
    const lesson=widgetLessons[demo.id]||{};
    dialog.querySelector('#pg-inspector-title').textContent=demo.title;
    dialog.querySelector('#pg-inspector-eyebrow').textContent=lesson.eyebrow||'Inside the component';
    dialog.querySelector('#pg-inspector-body').innerHTML=
      '<section id="pg-panel-preview" role="tabpanel" aria-labelledby="pg-tab-preview"><div class="pg-preview-layout"><div class="pg-preview-stage" data-preview-kind="'+(demo.category==='apps'?'app':'study')+'" data-preview-size="'+sizeFor(demo)+'"><div id="pg-preview-slot"></div></div></div></section>'+
      '<section id="pg-panel-code" role="tabpanel" aria-labelledby="pg-tab-code" hidden><div class="pg-code-toolbar"><div class="pg-code-tabs" aria-label="Source format">'+[['html','HTML'],['css','CSS'],['js','JavaScript'],['complete','Full example']].map(([id,label])=>'<button type="button" data-pg-code="'+id+'" aria-pressed="'+(id===codeTab)+'">'+label+'</button>').join('')+'</div><div class="pg-code-actions"><button type="button" data-pg-download>'+pgIcon('download-simple')+'<span>Download</span></button><button type="button" data-pg-copy>'+pgIcon('copy')+'<span>Copy</span></button></div></div>'+
      '<pre class="pg-code-block" tabindex="0" aria-label="Example source"><code id="pg-code-source"></code></pre><p class="pg-code-note"><span id="pg-copy-status" role="status">The source starts from the initial example state.</span> The full example includes its behavior, typography, icons, and license. <a href="#/credits">Reuse with attribution</a>.</p></section>'+
      '<section id="pg-panel-guide" role="tabpanel" aria-labelledby="pg-tab-guide" hidden>'+renderGuide(demo,lesson)+'</section>';
    companion.setContext(demo,lesson);
    for(const button of dialog.querySelectorAll('[data-guide-variant]'))on(button,'click',()=>{
      const choice=widgetMap.get(demo.id)?.root.querySelector('[data-aw-variant-choice="'+button.dataset.guideVariant+'"]');
      choice?.click();setTab('preview');choice?.focus({preventScroll:true});
    });
    for(const button of dialog.querySelectorAll('[data-pg-code]')) on(button,'click',()=>{
      codeTab=button.dataset.pgCode;
      for(const other of dialog.querySelectorAll('[data-pg-code]'))other.setAttribute('aria-pressed',String(other===button));
      updateCode();
    });
    on(dialog.querySelector('[data-pg-copy]'),'click',copySource);
    on(dialog.querySelector('[data-pg-download]'),'click',downloadSource);
    updateCode();
  }
  function sourceFor(demo, kind=codeTab) {
    if(kind==='html')return sourceAttributionHeader('html')+'\n'+formatHTML(demo.html);
    if(kind==='css')return sourceAttributionHeader('css')+'\n/* Geist is embedded in the complete example. Public assets: docs/asset-credits.md. */\n'+formatCSS(demoBaseCSS.slice(demoBaseCSS.indexOf(':root'))+'\n'+demo.css);
    if(kind==='js')return sourceAttributionHeader('js')+'\n('+demo.setup.toString()+')();';
    return buildDemoDocument(demo,{standalone:true,...settings()});
  }
  function updateCode() {
    const demo=widgetMap.get(currentId||wantedId)?.demo;
    if(demo&&dialog.querySelector('#pg-code-source'))dialog.querySelector('#pg-code-source').textContent=sourceFor(demo);
  }
  async function copySource() {
    const demo=widgetMap.get(currentId)?.demo;if(!demo)return;
    const text=sourceFor(demo),button=dialog.querySelector('[data-pg-copy]');
    let copied=false;
    try{await navigator.clipboard.writeText(text);copied=true;}
    catch {
      const input=document.createElement('textarea');input.value=text;input.setAttribute('aria-label','Source to copy');input.style.cssText='position:fixed;opacity:0;width:1px;height:1px';
      dialog.append(input);input.select();try{copied=document.execCommand('copy');}catch{}input.remove();button?.focus({preventScroll:true});
    }
    const status=dialog.querySelector('#pg-copy-status');
    if(status)status.textContent=copied?'Copied. Ready for your project.':'Select the source and use your browser’s copy command.';
  }
  function downloadSource() {
    const demo=widgetMap.get(currentId)?.demo;if(!demo)return;
    const url=URL.createObjectURL(new Blob([sourceFor(demo,'complete')],{type:'text/html;charset=utf-8'}));
    const link=document.createElement('a');link.href=url;link.download='retouch-'+demo.id+'.html';dialog.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    dialog.querySelector('#pg-copy-status').textContent='HTML prepared. This study is ready to run.';
  }
  function setTab(next, {writeURL=true, learning=true}={}) {
    if(!['preview','code','guide'].includes(next))next='preview';
    activeTab=next;dialog.dataset.activeTab=next;
    for(const tab of dialog.querySelectorAll('[data-inspector-tab]')) {
      const selected=tab.dataset.inspectorTab===next;
      tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;
      dialog.querySelector('#pg-panel-'+tab.dataset.inspectorTab)?.toggleAttribute('hidden',!selected);
    }
    if(writeURL&&currentId)history.replaceState(history.state,'','#/playground?sample='+encodeURIComponent(currentId)+(next==='preview'?'':'&tab='+next));
    if(next==='code')updateCode();
    companion?.move(dialog.open,next);
    if(learning)completeFor({type:'tab',tab:next,id:currentId});
    if(tourActive)positionCoach();
  }
  function open(id,{initial=false,tab='preview'}={}) {
    const item=widgetMap.get(id);if(!item)return;
    if(collection!==collectionFor(id))setCollection(collectionFor(id));
    wantedId=id;closingRequested=false;
    if(currentId===id&&dialog.open){setTab(tab,{writeURL:false,learning:false});return;}
    if(currentId) {
      const old=widgetMap.get(currentId);old?.home.append(old.root);old?.article.classList.remove('pg-open');
      if(old)delete old.root.dataset.expanded;
    }
    moveWidget(item.root,()=>{
      currentId=id;
      dialog.querySelector('#pg-dialog-announcement').textContent='';
      codeTab='html';renderInspector(item.demo);
      item.article.classList.add('pg-open');
      dialog.querySelector('#pg-preview-slot').append(item.root);
      item.root.dataset.expanded='true';
      if(!dialog.open)dialog.showModal();
      document.documentElement.classList.add('pg-inspecting');
      setTab(tab,{writeURL:false,learning:false});setTitle(id);
      moveCoach();
    },()=>{
      dialog.querySelector('[data-inspector-tab="'+activeTab+'"]')?.focus({preventScroll:true});
      completeFor({type:'inspector',id});
      positionCoach();
    },!initial);
  }
  function close({animate=true,restoreFocus=true}={}) {
    wantedId=null;closingRequested=false;
    const item=widgetMap.get(currentId);
    if(!item){++moveSequence;transition?.skipTransition?.();if(dialog.open)dialog.close();return;}
    const previousId=currentId;
    moveWidget(item.root,()=>{
      item.home.append(item.root);delete item.root.dataset.expanded;
      item.article.classList.remove('pg-open');
      currentId=null;if(dialog.open)dialog.close();
      document.documentElement.classList.remove('pg-inspecting');
      setTitle(null);moveCoach();companion.setCollection(collection);
    },()=>{
      if(restoreFocus)(returnFocus?.isConnected?returnFocus:$('[data-inspect-widget="'+previousId+'"]'))?.focus({preventScroll:true});
      completeFor({type:'close',action:'inspector-close',id:previousId});
      positionCoach();
    },animate);
  }
  function requestOpen(id,opener,tab='preview') {
    if(!widgetMap.has(id))return;
    returnFocus=opener||$('[data-inspect-widget="'+id+'"]');
    if(currentId===id)return;
    history.pushState({retouchPlayground:true,retouchSample:id},'','#/playground?sample='+encodeURIComponent(id)+(tab==='preview'?'':'&tab='+tab));
    open(id,{tab});
  }
  function requestClose() {
    if(closingRequested)return;closingRequested=true;
    if(history.state?.retouchPlayground&&history.state?.retouchSample===currentId)history.back();
    else {history.replaceState(null,'',collectionURL());close();}
  }

  on(dialog,'cancel',event=>{event.preventDefault();requestClose();});
  on(dialog,'click',event=>{
    const protectedArea='a,button,input,textarea,select,.pg-widget,.pg-companion,.pg-floating-nav,.pg-inspector-heading,.pg-coach,#pg-panel-code,#pg-panel-guide';
    // A control can replace its icon before this event reaches the dialog.
    // The original dispatch path still identifies that click as inside it.
    if(event.composedPath?.().some(node=>node?.matches?.(protectedArea))||event.target?.closest?.(protectedArea))return;
    requestClose();
  });
  on(dialog.querySelector('[data-inspector-close]'),'click',requestClose);
  on(dialog.querySelector('[data-inspector-theme]'),'click',onToggleTheme);
  for(const button of dialog.querySelectorAll('[data-inspector-tab]')) {
    on(button,'click',()=>setTab(button.dataset.inspectorTab));
    on(button,'keydown',event=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      event.preventDefault();
      const tabs=[...dialog.querySelectorAll('[data-inspector-tab]')],index=tabs.indexOf(button);
      const next=event.key==='Home'?0:event.key==='End'?2:(index+(event.key==='ArrowRight'?1:2))%3;
      tabs[next].focus();setTab(tabs[next].dataset.inspectorTab);
    });
  }
  for(const {article,demo} of widgetMap.values()) {
    let pressOrigin=null;
    on(article,'pointerdown',event=>{pressOrigin={x:event.clientX,y:event.clientY};});
    on(article,'pointercancel',()=>{pressOrigin=null;});
    on(article.querySelector('[data-inspect-widget]'),'click',event=>{event.stopPropagation();requestOpen(demo.id,event.currentTarget);});
    on(article,'click',event=>{
      if(event.target.closest('button,input,textarea,select,a,label,audio,video,[contenteditable]:not([contenteditable="false"]),[role="button"],[role="slider"],[role="switch"],[role="checkbox"],[role="radio"],[role="option"],[role="tab"],[data-no-inspect]'))return;
      if(pressOrigin&&Math.hypot(event.clientX-pressOrigin.x,event.clientY-pressOrigin.y)>6){pressOrigin=null;return;}
      pressOrigin=null;
      const selection=window.getSelection();
      if(selection&&!selection.isCollapsed&&(article.contains(selection.anchorNode)||article.contains(selection.focusNode)))return;
      requestOpen(demo.id,article.querySelector('[data-inspect-widget]'));
    });
  }

  function moveCoach() {
    (dialog.open?dialog.querySelector('#pg-inspector-coach'):$('#pg-coach-home')).append(coach);
    coach.classList.toggle('pg-coach-inside',dialog.open);
    companion?.move(dialog.open,activeTab);
  }
  function lessonNow(){return playgroundLessons[progress.index];}
  function resolveTarget(step=lessonNow()) {
    if(!step)return null;
    if(step.completion?.action==='finish')return coach.querySelector('[data-tour-finish]');
    if(step.targetSelector) {
      const exact=(dialog.open?dialog:container).querySelector(step.targetSelector);
      const root=widgetMap.get(step.widgetId)?.root;
      if(exact)return exact.closest('[hidden]')||exact.disabled?root:exact;
      const localSelector=step.targetSelector.replace(/^\[data-widget-id="[^"]+"\]\s*/, '');
      const inside=root?.querySelector(localSelector);if(inside)return inside.closest('[hidden]')||inside.disabled?root:inside;
    }
    if(step.completion?.type==='tab')return dialog.querySelector('[data-inspector-tab="'+step.completion.tab+'"]');
    if(step.completion?.type==='close')return dialog.querySelector('[data-inspector-close]');
    return $('[data-inspect-widget="'+step.widgetId+'"]')||widgetMap.get(step.widgetId)?.root;
  }
  function updateSpotlight({focus=false}={}) {
    lessonTarget?.classList.remove('pg-lesson-target');
    const step=lessonNow();
    for(const {article,demo} of widgetMap.values()){
      const active=tourActive&&step?.widgetId===demo.id;
      article.classList.toggle('pg-tour-target',active);
      article.classList.toggle('pg-tour-muted',tourActive&&!dialog.open&&!active&&step?.completion?.action!=='finish');
      article.inert=tourActive&&!dialog.open&&!active&&step?.completion?.action!=='finish';
    }
    if(!tourActive){lessonTarget=null;return;}
    lessonTarget=resolveTarget();
    if(lessonTarget){
      lessonTarget.classList.add('pg-lesson-target');
      if(focus){
        lessonTarget.scrollIntoView({block:'center',inline:'nearest',behavior:reduced()?'instant':'smooth'});
        if(lessonTarget.matches('button,input,select,textarea,a,[tabindex]'))lessonTarget.focus({preventScroll:true});
      }
    }
    positionCoach();
  }
  function positionCoach() {
    if(!tourActive)return;
    clearTimeout(coachTimer);
    const place=()=>{
      if(!tourActive||destroyed)return;
      const rect=lessonTarget?.getBoundingClientRect();
      coach.classList.toggle('pg-coach-left',!dialog.open&&innerWidth>700&&!!rect&&rect.left+rect.width/2>innerWidth/2);
    };
    place();coachTimer=setTimeout(place,250);
  }
  function renderCoach() {
    const step=lessonNow();if(!step)return;
    const finish=step.completion?.action==='finish';
    coach.innerHTML='<div class="pg-coach-avatar">'+pipMarkup({className:'pg-coach-pip',label:'Pip, your guide',mood:lessonComplete?'happy':'idle'})+'</div>'+
      '<div class="pg-coach-card"><div class="pg-coach-meta"><span>A LITTLE HELP FROM PIP</span><span>'+String(progress.index+1).padStart(2,'0')+' / '+String(playgroundLessons.length).padStart(2,'0')+'</span></div>'+
      '<h3>'+escape(step.title)+'</h3><p>'+escape(lessonComplete?(step.success||'That’s it. You can keep playing or continue.'):step.message)+'</p>'+
      '<div class="pg-lesson-progress" aria-label="Lesson '+(progress.index+1)+' of '+playgroundLessons.length+'">'+playgroundLessons.map((_,index)=>'<span class="'+(index<progress.index?'complete':index===progress.index?'current':'')+'"></span>').join('')+'</div>'+
      '<div class="pg-coach-actions"><button type="button" data-tour-skip>Explore freely</button><button type="button" class="pg-coach-next" '+(finish?'data-tour-finish':'data-tour-next')+' '+(!lessonComplete&&!finish?'disabled':'')+'>'+escape(finish?'Finish tour':lessonComplete?'Continue':'Try it above')+pgIcon(finish?'check':'arrow-right')+'</button></div></div>';
    on(coach.querySelector('[data-tour-skip]'),'click',()=>stopTour(false));
    on(coach.querySelector('[data-tour-next]'),'click',nextLesson);
    on(coach.querySelector('[data-tour-finish]'),'click',()=>stopTour(true));
    coach.hidden=!tourActive;moveCoach();
    coach.dispatchEvent(new CustomEvent('retouch:pip-react',{bubbles:true,detail:{mood:lessonComplete?'celebrate':'speaking'}}));
  }
  function completeFor(event) {
    if(!tourActive||lessonComplete)return;
    const step=lessonNow(),goal=step?.completion;
    if(!goal||goal.action==='finish'||goal.type!==event.type)return;
    if(step.widgetId&&event.id!==step.widgetId)return;
    if(goal.action&&goal.action!==event.action)return;
    if(goal.action==='token-change'&&event.token!=='cobalt')return;
    if(goal.tab&&goal.tab!==event.tab)return;
    lessonComplete=true;
    renderCoach();updateSpotlight();
    say(step.success||'Lesson complete. Continue when you are ready.');
  }
  function activateLesson() {
    lessonComplete=false;
    const step=lessonNow();
    // Keep the next action reachable even if the learner inspected an earlier widget.
    if(currentId&&['widget','inspector'].includes(step.completion?.type)&&currentId!==step.widgetId){
      history.replaceState(null,'',collectionURL());close({animate:false,restoreFocus:false});
    }
    if(['tab','close'].includes(step.completion?.type)&&step.completion?.action!=='finish'&&step.widgetId&&currentId!==step.widgetId){
      history.replaceState({retouchPlayground:true,retouchSample:step.widgetId},'','#/playground?sample='+step.widgetId);
      open(step.widgetId,{initial:true});
    }
    progress.visited=true;saveProgress();
    renderCoach();updateSpotlight({focus:true});
    if(step.completion?.type==='tab'&&currentId===step.widgetId&&activeTab===step.completion.tab)completeFor({type:'tab',tab:activeTab,id:currentId});
    if(step.completion?.type==='inspector'&&currentId===step.widgetId)completeFor({type:'inspector',id:currentId});
    const root=widgetMap.get(step.widgetId)?.root,goal=step.completion;
    // Freely exploring or replaying must never leave a hidden/disabled lesson action blocking Continue.
    // Acknowledge the achieved state; do not reset the study or discard a learner's draft.
    const alreadyAchieved=goal?.type==='widget'&&(
      goal.action==='morph-open'&&['editing','created'].includes(root?.querySelector('[data-morph-state]')?.dataset.morphState)||
      goal.action==='spring-release'&&(triedActions.has(step.widgetId+':spring-release')||root?.querySelector('[data-tour="spring-release"]')?.disabled===true)||
      goal.action==='layout-change'&&root?.querySelector('[data-layout-choice="list"]')?.getAttribute('aria-pressed')==='true'
    );
    if(alreadyAchieved)completeFor({type:'widget',id:step.widgetId,action:goal.action});
    say(lessonComplete?'You have already tried this step. '+step.success:'Lesson '+(progress.index+1)+' of '+playgroundLessons.length+'. '+step.title+'. '+step.message);
  }
  function startTour() {
    if(progress.done)progress={index:0,done:false,visited:true};
    setCollection('studies',{writeURL:!currentId});
    // Resume a lesson that uses the inspector in its required context.
    tourActive=true;container.classList.add('pg-touring');document.documentElement.classList.add('pg-touring-active');
    companion.setTour(true);
    const step=lessonNow();
    if(['tab','close'].includes(step.completion?.type)&&step.completion?.action!=='finish'&&step.widgetId&&!currentId){
      history.pushState({retouchPlayground:true,retouchSample:step.widgetId},'','#/playground?sample='+step.widgetId);
      open(step.widgetId,{initial:true});
    }
    activateLesson();
  }
  function nextLesson() {
    if(!lessonComplete)return;
    if(progress.index>=playgroundLessons.length-1){stopTour(true);return;}
    progress.index++;activateLesson();
  }
  function stopTour(done=false) {
    tourActive=false;lessonComplete=false;progress.done=done;progress.visited=true;saveProgress();
    coach.hidden=true;container.classList.remove('pg-touring');updateSpotlight();
    companion.setTour(false);
    document.documentElement.classList.remove('pg-touring-active');
    $('#pg-start-tour strong').textContent=introLabel();
    if(done){say('Tour complete. You’re ready to explore.');notify('Nine little discoveries. Keep exploring.');}
    else say('Tour paused. Your place is saved.');
    const destination=dialog.open?dialog.querySelector('[data-inspector-close]'):$('#pg-start-tour');
    destination?.focus({preventScroll:true});
  }
  on($('#pg-start-tour'),'click',startTour);
  on(document,'retouch:widget-action',event=>{
    const detail=event.detail;if(!detail||!widgetMap.has(detail.id))return;
    if(!widgetMap.get(detail.id).root.contains(event.target)&&event.target!==widgetMap.get(detail.id).root)return;
    triedActions.add(detail.id+':'+detail.action);
    if(!tourActive&&(!currentId||currentId===detail.id)&&collectionFor(detail.id)===collection){
      const demo=widgetMap.get(detail.id).demo;companion.setContext(demo,widgetLessons[detail.id]||{});companion.action(detail);
    }
    completeFor({...detail,type:'widget'});
  });
  on(window,'resize',()=>{updateSpotlight();positionCoach();});
  on(window,'scroll',positionCoach,{passive:true});

  function syncRoute(params=new URLSearchParams(), {initial=false}={}) {
    const id=params.get('sample');
    if(id&&widgetMap.has(id))open(id,{initial,tab:params.get('tab')||'preview'});
    else {
      setCollection(params.get('collection'));
      if(id){history.replaceState(null,'',collectionURL());notify('That component is not in this playground.');}
      if(currentId||wantedId)close({animate:!initial});
    }
  }
  setCollection('apps');
  return {
    syncRoute,
    isOpen:()=>dialog.open,
    updateSettings(){
      const themeButton=dialog.querySelector('[data-inspector-theme]'),dark=settings().theme==='dark';
      themeButton.innerHTML=pgIcon(dark?'sun':'moon');themeButton.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
      if(reduced())transition?.skipTransition?.();
      for(const {root} of widgetMap.values())root.dispatchEvent(new CustomEvent('retouch:settings',{detail:settings()}));
    },
    destroy(){
      if(destroyed)return;
      if(tourActive){progress.visited=true;saveProgress();}
      ++moveSequence;transition?.skipTransition?.();
      destroyed=true;clearTimeout(coachTimer);abort.abort();
      for(const cleanup of cleanups){try{cleanup();}catch{}}
      tourActive=false;lessonTarget?.classList.remove('pg-lesson-target');
      container.classList.remove('pg-touring');
      for(const {root,home,article} of widgetMap.values()){
        home.append(root);delete root.dataset.expanded;root.style.removeProperty('view-transition-name');
        article.inert=false;article.classList.remove('pg-open','pg-tour-target','pg-tour-muted');
      }
      if(dialog.open)dialog.close();dialog.remove();coach.remove();style.remove();
      document.documentElement.classList.remove('pg-inspecting','pg-touring-active');
    }
  };
}
