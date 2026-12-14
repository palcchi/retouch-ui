import {libraryDemos, byId, orderedDemos} from './catalog.js';
import {icon, categories} from './icons.js';
import {renderSkill, renderTokens, renderGuide, renderStacks, bindContent} from './content.js';
import {handbookTopics} from './handbook-data.js';
import {mountPlayground} from './playground.js';
import {loadLibraryPreview, mountLibraryInspector} from './library-inspector.js';
import {renderCredits} from './credits.js';
import {mountStudio, studioLink} from './studio.js';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
export const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const esc = escapeHTML;
const repo = 'https://github.com/palcchi/retouch-ui';
const motionMedia = matchMedia('(prefers-reduced-motion:reduce)');
const mobileMedia = matchMedia('(max-width:900px)');
function readStore(key, fallback) {try {const v=localStorage.getItem('retouch.'+key);return v===null?fallback:JSON.parse(v);}catch{return fallback;}}
function saveStore(key, value) {try{localStorage.setItem('retouch.'+key,JSON.stringify(value));return true;}catch{notify('Changes apply to this session; browser storage is unavailable.');return false;}}
let theme=document.documentElement.dataset.theme || 'light';
let motion=readStore('v2.motion','system');
if(!['system','reduce'].includes(motion))motion='system';
const storedFavorites=readStore('favorites',[]);
const favorites=new Set(Array.isArray(storedFavorites)?storedFavorites.filter(id=>byId.has(id)):[]);
let catalogView='previews';
let query='',activeFilter='all',visibleCount=12,observer=null,currentDemo=null;
let previewSpeed=1,drawerOpen=false,toastTimer=null,lastExplore='#/explore',savedCatalog=null;
let playground=null,libraryInspector=null,contentCleanup=null,catalogTitle='Component library';
const categoryName=id=>categories.find(c=>c.id===id)?.title || id;
const countFor=id=>libraryDemos.filter(d=>d.category===id).length;
const compactTitle=demo=>demo.shortTitle || demo.title;

export function notify(message) {
  const targets=[$('#site-status'),document.querySelector('dialog[data-inspecting="true"] [data-lib-status]')].filter(Boolean);
  targets.forEach(target=>{target.textContent=message;target.classList.add('visible');});
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>targets.forEach(target=>target.classList.remove('visible')),3200);
}
export async function copyText(text) {
  try{await navigator.clipboard.writeText(text);notify('Copied to clipboard.');return true;}
  catch {
    const previousFocus=document.activeElement;
    const input=document.createElement('textarea');input.value=text;input.setAttribute('aria-label','Code to copy');input.style.cssText='position:fixed;width:1px;height:1px;opacity:0';(previousFocus?.closest?.('dialog[open]')||document.body).append(input);input.select();
    let ok=false;try{ok=document.execCommand('copy');}catch{}input.remove();if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true});
    notify(ok?'Copied to clipboard.':'Copy is unavailable in this browser.');return ok;
  }
}
function settings(){return {theme,motion,speed:previewSpeed};}
function applySettings(){
  document.documentElement.dataset.theme=theme;document.documentElement.dataset.motion=motion;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#18181b':'#f4f4f5');
  const button=$('#theme-toggle');button.innerHTML=icon(theme==='dark'?'sun':'moon');button.setAttribute('aria-label',theme==='dark'?'Switch to light mode':'Switch to dark mode');
  const reduced=motion==='reduce'||motionMedia.matches;
  $('#motion-toggle').setAttribute('aria-pressed',String(reduced));$('#motion-toggle').setAttribute('aria-label',reduced?'Reduced motion is on':'Reduce motion');
  $$('iframe[data-demo]').forEach(frame=>frame.contentWindow?.postMessage({type:'retouch-settings',...settings()},'*'));
  playground?.updateSettings();libraryInspector?.updateSettings();
}
function toggleTheme(){theme=theme==='dark'?'light':'dark';try{localStorage.setItem('retouch.v2.theme',theme);}catch{}applySettings();}
function brand(){return '<a class="brand" href="#/studio" data-top="studio" aria-label="Retouch UI, home"><span>retouch<span class="brand-ui"> ui</span></span></a>';}
function shell(){
  $('#app').innerHTML=
    '<header class="topbar"><div class="topbar-inner"><button class="icon-button menu-button" id="menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="sidebar">'+icon('menu')+'</button>'+brand()+
    '<nav class="topnav" aria-label="Main sections"><a href="#/playground" data-top="playground">Playground</a><a href="#/explore" data-top="explore">Library</a><a href="#/handbook" data-top="handbook">Handbook</a><a href="#/skill" data-top="skill">Skill</a></nav>'+
    '<div class="top-actions"><button class="header-search" id="open-search" aria-label="Search examples">'+icon('search')+'<span>Search components</span><kbd>⌘ K</kbd></button><a class="icon-button" href="'+repo+'" target="_blank" rel="noopener" aria-label="GitHub repository">'+icon('github')+'</a><button class="icon-button" id="theme-toggle" aria-label="Switch to dark mode">'+icon('moon')+'</button></div></div></header>'+
    '<div class="workspace"><aside class="sidebar" id="sidebar"><div class="mobile-sidebar-head">'+brand()+'<button class="icon-button" id="close-menu" aria-label="Close navigation">'+icon('close')+'</button></div><nav aria-label="Library navigation">'+
    '<div class="sidebar-section"><a class="side-link" href="#/studio" data-route="studio">'+icon('grid')+'<span>Studio archive</span></a><a class="side-link" href="#/playground" data-route="playground"><span>Interaction playground</span></a><a class="side-link" href="#/explore" data-route="explore">'+icon('grid')+'<span>All examples</span><span class="nav-count">'+libraryDemos.length+'</span></a><a class="side-link" href="#/favorites" data-route="favorites">'+icon('bookmark')+'<span>Saved</span><span class="nav-count" id="favorite-count">'+favorites.size+'</span></a></div>'+
    '<div class="sidebar-section"><p class="nav-label">Explore</p>'+categories.map(c=>'<a class="side-link" href="#/category/'+c.id+'" data-route="category/'+c.id+'"><span>'+c.title+'</span><span class="nav-count">'+countFor(c.id)+'</span></a>').join('')+'</div>'+
    '<div class="sidebar-section"><p class="nav-label">Resources</p><a class="side-link" href="#/implementations" data-route="implementations"><span>Supported stacks</span></a><a class="side-link" href="./comparisons/workspace/"><span>Workspace demo</span></a><a class="side-link" href="./comparisons/"><span>Landing-page comparison</span></a><a class="side-link" href="#/handbook" data-route="handbook"><span>UI/UX handbook</span><span class="nav-count">43</span></a><a class="side-link" href="#/tokens" data-route="tokens"><span>Design tokens</span></a><a class="side-link" href="#/guide" data-route="guide"><span>Design guidelines</span></a><a class="side-link" href="#/skill" data-route="skill"><span>Agent skill</span>'+icon('arrow')+'</a><a class="side-link" href="#/credits" data-route="credits"><span>Credits & reuse</span></a></div></nav>'+
    '<div class="sidebar-bottom"><button id="motion-toggle" class="motion-preference" aria-pressed="false">'+icon('motion')+'<span>Reduced motion</span><span class="mini-switch" aria-hidden="true"></span></button><span class="sidebar-version">Retouch UI · 3.5</span></div></aside>'+
    '<button class="mobile-scrim" id="mobile-scrim" aria-label="Close navigation" tabindex="-1"></button><div class="site-area" id="site-area"><main class="content" id="main" tabindex="-1"></main></div></div>';
  $('#theme-toggle').onclick=toggleTheme;
  $('#motion-toggle').onclick=()=>{motion=motion==='reduce'?'system':'reduce';saveStore('v2.motion',motion);applySettings();notify(motionMedia.matches?'Motion follows your device preference.':motion==='reduce'?'Reduced motion is on.':'Motion follows your device preference.');};
  $('#menu-toggle').onclick=()=>toggleDrawer(!drawerOpen);$('#close-menu').onclick=()=>toggleDrawer(false);$('#mobile-scrim').onclick=()=>toggleDrawer(false);
  $('#open-search').onclick=focusSearch;
  $('#sidebar').addEventListener('click',event=>{const link=event.target.closest('a');if(!link||!drawerOpen)return;const same=link.getAttribute('href')===(location.hash||'#/playground');toggleDrawer(false,false);if(same)$('#main').focus({preventScroll:true});});
  $('#sidebar').addEventListener('keydown',event=>{
    if(!drawerOpen||event.key!=='Tab')return;
    const all=$$('#sidebar a, #sidebar button').filter(el=>el.offsetParent);const first=all[0],last=all.at(-1);
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  });
  applySettings();
}
function toggleDrawer(open,returnFocus=true){
  drawerOpen=open;$('#sidebar').inert=mobileMedia.matches&&!open;$('#sidebar').classList.toggle('open',open);
  $('#mobile-scrim').classList.toggle('visible',open);$('#menu-toggle').setAttribute('aria-expanded',String(open));
  $('#site-area').inert=open;$('.topbar').inert=open;document.body.style.overflow=open?'hidden':'';
  if(open)$('#close-menu').focus();else if(returnFocus)$('#menu-toggle').focus();
}
function focusSearch(){
  if(drawerOpen)toggleDrawer(false,false);
  if(!$('#catalog-search')){location.hash='#/explore';setTimeout(()=>$('#catalog-search')?.focus(),0);}
  else{$('#catalog-search').scrollIntoView({block:'center',behavior:'instant'});$('#catalog-search').focus();}
}
function footer(){return '<footer class="site-footer"><span>Built with <a href="#/credits">Retouch UI</a></span><div><a href="#/credits">Credits & reuse</a><a href="#/handbook">Handbook</a><a href="'+repo+'" target="_blank" rel="noopener">GitHub '+icon('external')+'</a></div></footer>';}
function favoriteButton(demo,detail=false){
  const saved=favorites.has(demo.id);
  return '<button class="'+(detail?'button detail-save':'icon-button demo-favorite')+'" data-favorite="'+demo.id+'" aria-label="'+(saved?'Remove ':'Save ')+esc(demo.title)+(saved?' from':' to')+' collection" aria-pressed="'+saved+'">'+icon('bookmark')+(detail?'<span>'+(saved?'Saved':'Save')+'</span>':'')+'</button>';
}
function card(demo){
  const height=demo.cardHeight||(demo.category==='apps'?(demo.size==='large'?390:292):(['flows','layouts','practice'].includes(demo.category)?390:320));
  return '<article class="demo-card"'+(demo.id==='spatial-camera'?' data-spatial-lead':'')+' style="--demo-height:'+height+'px"'+(demo.category==='apps'?' data-app-size="'+demo.size+'"':'')+'><div class="demo-cover"><dialog open class="lib-preview-dialog" data-library-dialog="'+demo.id+'" aria-label="Try '+esc(demo.title)+'"><div class="lib-dialog-body"><section class="lib-live-panel"><div class="lib-frame-stage" data-preview-state="loading"><div class="lib-preview-placeholder"><p>Loading preview…</p><button type="button" data-preview-retry hidden>Retry preview</button></div><iframe data-demo="'+demo.id+'" title="Try '+esc(demo.title)+'" sandbox="allow-scripts allow-same-origin allow-forms allow-downloads" allow="clipboard-write"></iframe></div></section></div></dialog></div><div class="demo-meta"><div class="demo-title-row"><h3><a class="demo-open" href="#/example/'+demo.id+'">'+esc(compactTitle(demo))+'</a></h3>'+favoriteButton(demo)+'</div><p class="demo-index-summary">'+esc(demo.summary)+'</p><div class="demo-meta-bottom"><span>'+categoryName(demo.category)+(demo.variants?' · '+demo.variants.length+' versions':'')+'</span><a href="#/example/'+demo.id+'" aria-label="Inspect '+esc(demo.title)+'">Inspect '+icon('arrow')+'</a></div></div></article>';
}
function hydrateFrames(){
  observer?.disconnect();
  observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    const frame=entry.target, demo=byId.get(frame.dataset.demo);
    if(frame.id==='live-demo')return;
    const visibleSettings=()=>({...settings(),compact:true,surface:'transparent',paused:!!libraryInspector?.isOpen()||!entry.isIntersecting});
    if(entry.isIntersecting&&demo&&!frame.srcdoc)loadLibraryPreview(frame,demo,visibleSettings);
    if(frame.srcdoc)frame.contentWindow?.postMessage({type:'retouch-settings',...visibleSettings()},'*');
  }),{rootMargin:'160px'});
  $$('iframe[data-demo]:not(#live-demo)').forEach(frame=>observer.observe(frame));
  bindFavorites();
}
function bindFavorites(){
  $$('[data-favorite]').forEach(button=>button.onclick=()=>{
    const id=button.dataset.favorite;favorites.has(id)?favorites.delete(id):favorites.add(id);
    saveStore('favorites',[...favorites]);$('#favorite-count').textContent=favorites.size;
    $$('[data-favorite="'+id+'"]').forEach(el=>{el.setAttribute('aria-pressed',String(favorites.has(id)));el.setAttribute('aria-label',(favorites.has(id)?'Remove ':'Save ')+byId.get(id).title+(favorites.has(id)?' from':' to')+' collection');if(el.classList.contains('detail-save'))el.innerHTML=icon('bookmark')+'<span>'+(favorites.has(id)?'Saved':'Save')+'</span>';});
    notify(favorites.has(id)?'Saved to your collection.':'Removed from your collection.');
    if(location.hash==='#/favorites'){renderCatalogCards();($('#gallery a')||$('#catalog-search')).focus();}
  });
}
function renderExplore(category='all',savedOnly=false,routeOverride){
  const route=routeOverride||location.hash||'#/explore';const restored=savedCatalog?.route===route;
  activeFilter=restored?savedCatalog.filter:category;query=restored?savedCatalog.query:'';visibleCount=restored?savedCatalog.visible:12;
  lastExplore=route;const info=categories.find(c=>c.id===category);
  const title=savedOnly?'Saved examples':info?info.title:'Component library';
  const contextLink='<a href="'+studioLink(category)+'">Studio walkthrough '+icon('arrow')+'</a>';
  const summary=savedOnly?'Pick up where you left off with the examples you bookmarked.':info?info.description:'Try working components, layouts, and interactions. Open an example for its design guide and reusable source.';
  $('#main').innerHTML='<header class="catalog-intro">'+(info?'<div class="intro-path"><a href="#/explore">Library</a></div>':'')+'<h1>'+title+'</h1><p>'+summary+'</p>'+(!savedOnly?'<div class="intro-links">'+contextLink+(!info?'<a href="#/handbook">Design handbook '+icon('arrow')+'</a><a href="./comparisons/workspace/">Working workspace demo '+icon('arrow')+'</a>':'')+'</div>':'')+'</header>'+
    '<section id="catalog" data-saved="'+savedOnly+'" data-catalog-view="'+catalogView+'"><div class="catalog-toolbar"><div class="filter-row" aria-label="Filter examples">'+(savedOnly?[['all','All saved']]:[['all','All'],...categories.filter(item=>['motion','components','layouts','flows',category].includes(item.id)).map(item=>[item.id,item.title])]).map(([id,label])=>'<button class="filter-button" data-filter="'+id+'" aria-pressed="'+(activeFilter===id)+'">'+label+'</button>').join('')+'</div><label class="search-field">'+icon('search')+'<input id="catalog-search" type="search" placeholder="Search examples..." aria-label="Search by name, category, or tag" value="'+esc(query)+'"><kbd>/</kbd></label></div><div class="catalog-result"><span id="result-count" role="status" aria-live="polite"></span><div class="catalog-view-switch" role="group" aria-label="Library view"><button type="button" data-catalog-view-choice="previews" aria-pressed="'+(catalogView==='previews')+'">Live previews</button><button type="button" data-catalog-view-choice="index" aria-pressed="'+(catalogView==='index')+'">Index</button></div></div><div id="gallery" class="demo-grid"></div><div class="load-more" id="load-more-wrap"></div></section>'+footer();
  $$('[data-catalog-view-choice]').forEach(button=>button.onclick=()=>{
    catalogView=button.dataset.catalogViewChoice;
    $('#catalog').dataset.catalogView=catalogView;
    $$('[data-catalog-view-choice]').forEach(choice=>choice.setAttribute('aria-pressed',String(choice===button)));
  });
  $('#catalog-search').oninput=event=>{query=event.target.value;visibleCount=12;renderCatalogCards();};
  $$('[data-filter]').forEach(button=>button.onclick=()=>{
    if(category!=='all'&&!savedOnly){savedCatalog=null;location.hash=button.dataset.filter==='all'?'#/explore':'#/category/'+button.dataset.filter;return;}
    activeFilter=button.dataset.filter;visibleCount=12;$$('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',String(el===button)));renderCatalogCards();
  });
  libraryInspector=mountLibraryInspector({home:$('#main'),byId,settings,notify,copyText,guideFor,categoryName,onToggleTheme:toggleTheme,onClose:()=>{
    if(history.state?.retouchInspector?.returnTo===lastExplore)history.back();
    else{history.replaceState(null,'',lastExplore);renderRoute({focus:true});}
  },onTab:(id,tab)=>history.replaceState(history.state,'','#/example/'+id+(tab==='preview'?'':'?tab='+tab))});
  catalogTitle=title;renderCatalogCards();
}
function renderCatalogCards({pinnedDemo}={}){
  const savedOnly=$('#catalog').dataset.saved==='true';
  const lower=query.trim().toLowerCase();
  const candidates=savedOnly?[...favorites].map(id=>byId.get(id)).filter(Boolean):libraryDemos;
  const list=orderedDemos(candidates.filter(d=>(activeFilter==='all'||d.category===activeFilter)&&(!lower||[d.title,d.summary,d.category,...d.tags].join(' ').toLowerCase().includes(lower))));
  $('#gallery').dataset.appsOnly=String(list.length>0&&list.every(d=>d.category==='apps'));
  $('#result-count').textContent=list.length+' example'+(list.length===1?'':'s');
  if(!list.length){
    $('#gallery').classList.add('empty-gallery');
    $('#gallery').innerHTML='<div class="empty-state">'+icon('search')+'<h2>'+(savedOnly&&!lower?'No saved examples yet.':'No examples found.')+'</h2><p>'+(savedOnly&&!lower?'Use the bookmark icon on any example to save it here.':'Try another name or category.')+'</p><button class="button" id="reset-search">Clear filters</button></div>';
    if(savedOnly&&!favorites.size){$('#reset-search').textContent='Browse examples';$('#reset-search').onclick=()=>{location.hash='#/explore';};}else $('#reset-search').onclick=()=>{query='';activeFilter=lastExplore.startsWith('#/category/')?lastExplore.split('/')[2]:'all';$('#catalog-search').value='';$$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===activeFilter)));renderCatalogCards();$('#catalog-search').focus();};
  }else{$('#gallery').classList.remove('empty-gallery');$('#gallery').innerHTML=list.slice(0,visibleCount).map(card).join('');}
  if(pinnedDemo&&!libraryInspector.has(pinnedDemo.id)){
    $('#gallery').insertAdjacentHTML('afterbegin',card(pinnedDemo));
    $('#gallery').firstElementChild.dataset.pinnedExample='';
  }
  $('#load-more-wrap').innerHTML=visibleCount<list.length?'<button class="button" id="load-more">Show more examples '+icon('arrow')+'</button>':'';
  if($('#load-more'))$('#load-more').onclick=()=>{
    const firstNew=visibleCount;visibleCount=Math.min(list.length,visibleCount+12);
    $('#gallery').insertAdjacentHTML('beforeend',list.slice(firstNew,visibleCount).map(card).join(''));
    if(visibleCount>=list.length)$('#load-more-wrap').replaceChildren();
    hydrateFrames();
    const next=$$('.demo-card')[firstNew];
    if(next){next.querySelector('.demo-open')?.focus({preventScroll:true});next.scrollIntoView({block:'start',behavior:'instant'});}
  };
  hydrateFrames();
}
function renderExample(demo,tab='preview'){
  renderExplore(demo.category,false,'#/category/'+demo.category);
  if(!libraryInspector.has(demo.id)){query='';activeFilter=demo.category;$('#catalog-search').value='';renderCatalogCards({pinnedDemo:demo});}
  currentDemo=demo;libraryInspector.open(demo,tab);
}
function guideFor(demo){
  return '<a class="button library-studio-link" href="'+studioLink(demo.category)+'">Try this category in Studio '+icon('arrow')+'</a>'+ '<div class="guide-grid"><section class="guide-block"><h2>Design decisions</h2><p>'+esc(demo.usage)+'</p>'+demo.principles.map(p=>'<h3>'+esc(p.title)+'</h3><p>'+esc(p.body)+'</p>').join('')+'</section><div><section class="guide-block"><h2>Accessibility</h2><ul>'+demo.accessibility.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul></section><section class="guide-block"><h2>Performance</h2><ul>'+demo.performance.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul></section></div></div><div class="source-links"><h2>References</h2>'+demo.sources.map(url=>'<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(new URL(url).hostname+new URL(url).pathname)+' '+icon('external')+'</a>').join('')+'</div>';
}
function renderHandbook(){
  const topicId=new URLSearchParams((location.hash.split('?')[1]||'')).get('topic');
  const selected=handbookTopics.find(t=>t.id===topicId);
  $('#main').innerHTML='<header class="catalog-intro"><div class="intro-path">Resources / Handbook</div><h1>The UI/UX handbook.</h1><p>43 topics, connected to working examples and practical design decisions.</p><div class="intro-links"><a href="#/guide">Read the design guidelines '+icon('arrow')+'</a><a href="#/skill">Use as an agent skill '+icon('arrow')+'</a></div></header>'+
    '<label class="search-field handbook-search">'+icon('search')+'<input id="handbook-search" type="search" placeholder="Search topics..." aria-label="Search handbook topics"></label><div class="handbook-layout"><nav class="handbook-index" aria-label="43 handbook topics">'+handbookTopics.map(topic=>'<a href="#/handbook?topic='+topic.id+'" data-topic-link="'+topic.id+'"'+(selected?.id===topic.id?' aria-current="page"':'')+'><span>'+topic.id+'</span>'+esc(topic.title)+'</a>').join('')+'</nav><div id="handbook-topics">'+(selected?[selected]:handbookTopics).map(topicMarkup).join('')+'</div></div>'+footer();
  $('#handbook-search').oninput=event=>{
    const term=event.target.value.toLowerCase().trim();
    const results=handbookTopics.filter(topic=>[topic.title,topic.summary,...(topic.concepts||[])].join(' ').toLowerCase().includes(term));
    $('#handbook-topics').innerHTML=results.length?results.map(topicMarkup).join(''):'<p class="empty-state">No matching topics.</p>';
    $$('[data-topic-link]').forEach(link=>link.hidden=!results.some(topic=>topic.id===link.dataset.topicLink));
  };
}
function topicMarkup(topic){
  const list=(topic.demos||[]).map(id=>byId.get(id)).filter(Boolean);
  return '<section class="handbook-topic" id="topic-'+topic.id+'"><span class="topic-number">'+topic.id+'</span><h2>'+esc(topic.title)+'</h2><p>'+esc(topic.summary)+'</p>'+(topic.concepts?.length?'<p class="topic-concepts">'+topic.concepts.map(esc).join(' · ')+'</p>':'')+'<div class="topic-examples">'+list.map(d=>'<a href="#/example/'+d.id+'">'+icon('play')+'<span>'+esc(d.title)+'</span>'+icon('arrow')+'</a>').join('')+'</div>'+(topic.coverage?'<p class="coverage-note">'+esc(topic.coverage)+'</p>':'')+(topic.sources?.length?'<div class="topic-references">'+topic.sources.slice(0,3).map(url=>'<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(new URL(url).hostname)+' '+icon('external')+'</a>').join('')+'</div>':'')+'</section>';
}
function renderRoute({focus=false}={}){
  const route=location.hash.slice(1)||'/studio';
  const parts=route.split('?')[0].split('/').filter(Boolean),[page,id]=parts;
  const params=new URLSearchParams(route.split('?')[1]||'');
  $$('[data-route]').forEach(link=>{const active=link.dataset.route===parts.join('/')||(page==='example'&&link.dataset.route==='category/'+byId.get(id)?.category)||(!page&&link.dataset.route==='playground');link.classList.toggle('active',active);active?link.setAttribute('aria-current','page'):link.removeAttribute('aria-current');});
  $$('[data-top]').forEach(link=>{const selected=link.dataset.top===(page==='studio'?'studio':page==='playground'?'playground':['skill','implementations'].includes(page)?'skill':['handbook','guide','tokens','credits'].includes(page)?'handbook':'explore');link.classList.toggle('active',selected);selected?link.setAttribute('aria-current','page'):link.removeAttribute('aria-current');});
  if(page==='playground'&&playground){playground.syncRoute(params);return;}
  if(libraryInspector&&$('#catalog')){
    if(page==='example'&&byId.has(id)&&libraryInspector.has(id)){
      if(!libraryInspector.isOpen())history.replaceState({...(history.state||{}),retouchInspector:{returnTo:lastExplore}},'',location.href);
      currentDemo=byId.get(id);libraryInspector.open(currentDemo,params.get('tab')||'preview');
      document.documentElement.dataset.page='example';document.title=currentDemo.title+' — Retouch UI';return;
    }
    if((location.hash||'#/explore')===lastExplore){
      libraryInspector.close();currentDemo=null;
      const pinned=$('[data-pinned-example]');
      if(pinned){pinned.remove();$('#catalog-search').focus({preventScroll:true});}
      document.documentElement.dataset.page=page;document.title=catalogTitle+' — Retouch UI';return;
    }
  }
  if($('#catalog'))savedCatalog={route:lastExplore,query,filter:activeFilter,visible:visibleCount,scroll:window.scrollY};
  contentCleanup?.();contentCleanup=null;observer?.disconnect();if(drawerOpen)toggleDrawer(false,false);
  playground?.destroy();playground=null;libraryInspector?.destroy();libraryInspector=null;currentDemo=null;
  document.documentElement.dataset.page=page||'playground';
  let title='Component library';
  if(page==='playground'){playground=mountPlayground($('#main'),{notify,settings,totalExamples:libraryDemos.length,onToggleTheme:toggleTheme});title='Interaction playground';}
  else if(page==='studio'){contentCleanup=mountStudio($('#main'),{params,byId});$('#main').insertAdjacentHTML('beforeend',footer());title='Studio archive';}
  else if(page==='implementations'){$('#main').innerHTML=renderStacks()+footer();title='Supported stacks';}
  else if(page==='example'&&byId.has(id)){renderExample(byId.get(id),params.get('tab')||'preview');title=byId.get(id).title;}
  else if(page==='category'&&categories.some(c=>c.id===id)){renderExplore(id);title=categoryName(id);}
  else if(page==='favorites'){renderExplore('all',true);title='Saved collection';}
  else if(page==='handbook'){renderHandbook();title='UI/UX handbook';}
  else if(page==='credits'){$('#main').innerHTML=renderCredits()+footer();contentCleanup=bindContent({copyText,notify});title='Credits & reuse';}
  else if(['skill','tokens','guide'].includes(page)){$('#main').innerHTML=({skill:renderSkill,tokens:renderTokens,guide:renderGuide}[page])()+footer();contentCleanup=bindContent({copyText,notify});title={skill:'Retouch UI skill',tokens:'Design tokens',guide:'Design guidelines'}[page];}
  else if(page==='explore'||!page)renderExplore();
  else{$('#main').innerHTML='<div class="empty-state"><h1>Example not found.</h1><a class="button" href="#/explore">Back to the library</a></div>'+footer();title='Not found';}
  document.title=title+' — Retouch UI';
  if(focus&&!libraryInspector?.isOpen()){window.scrollTo({top:$('#catalog')&&savedCatalog?.route===(location.hash||'#/explore')?savedCatalog.scroll:0,behavior:'instant'});$('#main').focus({preventScroll:true});}
  applySettings();
  if(page==='playground')playground.syncRoute(params,{initial:true});
  if(page==='guide'){
    const section=new URLSearchParams(location.hash.split('?')[1]||'').get('section');
    const target=section&&document.getElementById('guide-'+section);
    if(target)requestAnimationFrame(()=>{target.tabIndex=-1;target.scrollIntoView({block:'start',behavior:'instant'});if(focus)target.focus({preventScroll:true});});
  }
}
shell();$('#sidebar').inert=mobileMedia.matches;renderRoute();
$('.skip-link').onclick=event=>{event.preventDefault();$('#main').focus();$('#main').scrollIntoView({behavior:'instant'});};
mobileMedia.addEventListener('change',()=>{
  const focused=document.activeElement,sidebar=$('#sidebar'),focusInSidebar=sidebar.contains(focused);
  const mobile=mobileMedia.matches;
  const desktopHidesFocus=!mobile&&(focused===$('#menu-toggle')||focused?.closest?.('.mobile-sidebar-head')||(focusInSidebar&&['playground','studio'].includes(document.documentElement.dataset.page)));
  if(drawerOpen&&!mobile)toggleDrawer(false,false);
  sidebar.inert=mobile&&!drawerOpen;
  if(sidebar.inert&&focusInSidebar)$('#menu-toggle').focus({preventScroll:true});
  else if(desktopHidesFocus)($('.topnav [aria-current="page"]')||$('.topnav a.active')||$('#main')).focus({preventScroll:true});
});
addEventListener('hashchange',()=>renderRoute({focus:true}));
addEventListener('keydown',event=>{
  if(event.key==='Escape'&&drawerOpen){toggleDrawer(false);return;}
  if(playground?.isOpen()||libraryInspector?.isOpen())return;
  if(event.target.closest('input,textarea,select,[contenteditable="true"]'))return;
  if(event.key==='/'||((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k')){event.preventDefault();focusSearch();}
});
motionMedia.addEventListener('change',applySettings);
