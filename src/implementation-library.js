import {implementationPatterns as patterns,implementationTargets as targets,implementationPatternById,implementationTargetById,implementationPreviewURL,implementationAssetURL,implementationRoute} from './implementation-targets.js';
import {icon} from './icons.js';
import {enhanceSelect} from './ui-select.js';
import {mountPipCompanion} from './playground-companion.js';
import {bindPip} from './playground-mascot.js';
import {bindPlaygroundViewport} from './playground-viewport.js';

const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const introduction={id:'implementations',title:'Same principles. Your stack.',summary:'Choose a framework, try one of four real implementations, and inspect the exact source behind it.',steps:['Choose the stack you use.','Try a live web example, or open the native source and setup instructions.','Use Code to copy a file or download the complete project.']};
const repo='https://github.com/palcchi/retouch-ui/tree/main/implementations/';

/** Each compiled preview stays in its original dialog and keeps its framework state. */
export function mountImplementationLibrary(home,{settings,notify,copyText,onToggleTheme}) {
  const document=home.ownerDocument,view=document.defaultView,abort=new view.AbortController();
  const boards=new Map(),sources=new Map();
  const version=document.querySelector('meta[name="retouch-build"]')?.content;
  const previewURL=(target,id)=>implementationPreviewURL(target,id,version);
  const assetURL=url=>implementationAssetURL(url,version);
  let selected='react-ts',active=null,disposed=false,previousOverflow='',animation=null,lastSeenRoute=null;
  const on=(node,event,fn,signal=abort.signal)=>node.addEventListener(event,fn,{signal});
  const placeholder=document.createElement('dialog');
  home.innerHTML='<header class="prose-head impl-head"><span class="eyebrow">FRAMEWORK IMPLEMENTATIONS</span><h1>Good interaction.<br>In your language.</h1><p>Four complete patterns, rebuilt in nine stacks. Explore the interaction first, then take the actual source and a complete starter project.</p><div class="impl-facts"><span>5 web targets</span><span>4 native targets</span><span>36 implementations</span></div></header><div class="impl-toolbar"><div><label for="implementation-target">Your stack</label><select id="implementation-target">'+targets.map(target=>'<option value="'+target.id+'">'+target.label+(target.family==='native'?' · native':'')+'</option>').join('')+'</select></div><p data-impl-description></p><a class="text-link" href="./comparisons/">See the landing-page comparison '+icon('arrow')+'</a></div><p class="impl-coverage">This is a focused cross-stack collection. The <a href="#/explore">112-example library</a> remains available in HTML, CSS, and JavaScript.</p><div data-implementation-boards></div><footer class="site-footer"><span>Built with <a href="#/credits">Retouch UI</a></span><div><a href="#/skill">Install the skill</a><a href="#/credits">Credits & reuse</a></div></footer>';
  const selector=home.querySelector('#implementation-target');
  const selectorUI=enhanceSelect(selector,{signal:abort.signal});
  const companion=mountPipCompanion({home,dialog:placeholder,signal:abort.signal,onGuide:()=>{if(active)setTab('guide');else view.location.hash='#/skill';},onTour:()=>{view.location.hash='#/skill';}});
  companion.setContext(introduction,{coachTitle:'Choose the stack you already use.'});
  home.classList.add('impl-home');
  // The floating board coach needs real scroll room below the final cards.
  // Keep that room stable while it temporarily moves into an inspector.
  const updateBoardClearance=()=>{
    if(disposed||companion.element.parentElement!==home)return;
    const bounds=companion.element.getBoundingClientRect();if(!bounds.height)return;
    const resolvedBottom=Number.parseFloat(view.getComputedStyle(companion.element).bottom);
    const bottom=Number.isFinite(resolvedBottom)?Math.max(0,resolvedBottom):Math.max(0,view.innerHeight-bounds.bottom);
    const value=Math.ceil(bounds.height+bottom+24)+'px';
    if(home.style.getPropertyValue('--impl-coach-clearance')!==value)home.style.setProperty('--impl-coach-clearance',value);
  };
  const coachResize=view.ResizeObserver?new view.ResizeObserver(updateBoardClearance):null;
  coachResize?.observe(companion.element);on(view,'resize',updateBoardClearance);updateBoardClearance();
  abort.signal.addEventListener('abort',()=>{coachResize?.disconnect();home.classList.remove('impl-home');home.style.removeProperty('--impl-coach-clearance');},{once:true});
  bindPip(home,{signal:abort.signal});bindPlaygroundViewport({document,signal:abort.signal});
  const send=(frame,extra={})=>frame?.contentWindow?.postMessage({type:'retouch-settings',...settings(),...extra},view.location.origin);
  const route=(id,tab='preview')=>implementationRoute(selected,id,tab);
  const ownedRoute=hash=>{
    const [pathname,query='']=String(hash).split('?');if(pathname!=='#/implementations')return null;
    const params=new URLSearchParams(query),target=implementationTargetById.has(params.get('target'))?params.get('target'):'react-ts';
    return {hash,target,example:params.get('example')||null};
  };

  async function sourceFor(id){
    if(!sources.has(id))sources.set(id,view.fetch(assetURL('./implementations/'+id+'/source.json'),{signal:abort.signal}).then(response=>{if(!response.ok)throw new Error('Source is unavailable.');return response.json();}).then(data=>{
      if(data?.target!==id||!Array.isArray(data.files)||!Array.isArray(data.demos))throw new Error('Source package is incomplete.');
      const paths=new Set(data.files.filter(file=>typeof file?.path==='string'&&typeof file.content==='string').map(file=>file.path));
      if(!paths.size||patterns.some(pattern=>{const demo=data.demos.find(item=>item?.id===pattern.id);return !demo||!Array.isArray(demo.files)||!demo.files.length||!paths.has(demo.entry)||demo.files.some(file=>!paths.has(file));}))throw new Error('Source package is incomplete.');
      return data;
    }).catch(error=>{sources.delete(id);throw error;}));
    return sources.get(id);
  }
  function makeBoard(target){
    const board=document.createElement('section');board.className='demo-grid impl-grid';board.dataset.implementationBoard=target.id;
    board.setAttribute('aria-label',target.label+' implementations');
    board.innerHTML=patterns.map(pattern=>{
      const url=previewURL(target.id,pattern.id);
      const preview=url?'<iframe data-implementation="'+target.id+'" data-pattern="'+pattern.id+'" src="'+url+'" loading="lazy" title="'+esc(target.label+' · '+pattern.short)+'" sandbox="allow-scripts allow-same-origin allow-forms allow-downloads" allow="clipboard-write"></iframe>':'<div class="impl-native"><span class="eyebrow">'+esc(target.language)+'</span><div><span class="impl-native-number">'+String(patterns.indexOf(pattern)+1).padStart(2,'0')+'</span><h3>'+esc(pattern.short)+'</h3><p>'+esc(pattern.summary)+'</p></div><span class="impl-native-note">Native source · run in platform tools</span></div>';
      return '<article class="demo-card impl-card"><div class="demo-cover" style="--demo-height:420px"><dialog open class="lib-preview-dialog impl-dialog" data-implementation-dialog="'+pattern.id+'" aria-label="'+esc(target.label+' '+pattern.short)+'"><div class="lib-dialog-body"><section class="lib-live-panel"><div class="lib-frame-stage">'+preview+'</div></section></div></dialog></div><div class="demo-meta"><div class="demo-title-row"><h3><a class="demo-open" href="'+implementationRoute(target.id,pattern.id)+'">'+esc(pattern.title)+'</a></h3></div><div class="demo-meta-bottom"><span>'+esc(pattern.category)+' · '+esc(target.label)+'</span><a href="'+implementationRoute(target.id,pattern.id)+'" aria-label="Inspect '+esc(target.label+' '+pattern.short)+'">Inspect '+icon('arrow')+'</a></div></div></article>';
    }).join('');
    home.querySelector('[data-implementation-boards]').append(board);boards.set(target.id,board);
    board.querySelectorAll('iframe').forEach(frame=>on(frame,'load',()=>send(frame,{paused:selected!==target.id||!!active&&(active.frame!==frame||active.tab!=='preview')})));
    return board;
  }
  function chooseTarget(id){
    const target=implementationTargetById.get(id)||targets[0];
    if(selected!==target.id)close({restoreFocus:false});
    selected=target.id;selector.value=selected;selectorUI.refresh();
    for(const [key,board] of boards){board.hidden=key!==selected;board.querySelectorAll('iframe').forEach(frame=>send(frame,{paused:key!==selected||!!active&&(active.frame!==frame||active.tab!=='preview')}));}
    const board=boards.get(selected)||makeBoard(target);board.hidden=false;
    home.querySelector('[data-impl-description]').textContent=target.detail;
  }
  on(selector,'change',()=>{view.location.hash=implementationRoute(selector.value);});

  function setTab(value,{routeChange=true}={}){
    if(!active)return;
    const tab=['preview','code','guide'].includes(value)?value:'preview',current=active,focused=document.activeElement;
    current.tab=tab;
    current.nav.querySelectorAll('[data-impl-tab]').forEach(button=>{const chosen=button.dataset.implTab===tab;button.setAttribute('aria-selected',String(chosen));button.tabIndex=chosen?0:-1;});
    ['preview','code','guide'].forEach(name=>current[name].hidden=name!==tab);
    send(current.frame,{paused:tab!=='preview'});companion.move(true,tab);
    if(focused&&current.dialog.contains(focused)&&focused.closest('[hidden]'))current.nav.querySelector('[data-impl-tab="'+tab+'"]').focus({preventScroll:true});
    if(tab!=='preview')loadSource(current);
    if(routeChange)view.history.replaceState(view.history.state,'',route(current.pattern.id,tab));
  }
  function close({restoreFocus=true}={}){
    if(!active)return;const current=active;active=null;animation?.cancel();animation=null;current.abort.abort();
    companion.move(false);companion.setDialog(placeholder);companion.setContext(introduction);
    updateBoardClearance();
    current.dialog.close();current.dialog.classList.remove('pg-inspector');delete current.dialog.dataset.inspecting;current.dialog.removeAttribute('aria-modal');current.dialog.removeAttribute('aria-labelledby');
    current.body.classList.remove('pg-inspector-body');current.preview.classList.remove('pg-preview-layout');current.preview.hidden=false;current.preview.removeAttribute('role');current.preview.removeAttribute('id');current.preview.removeAttribute('aria-labelledby');
    current.frame?.style.removeProperty('height');current.frame?.style.removeProperty('width');current.chrome.forEach(node=>node.remove());current.dialog.setAttribute('open','');
    document.body.style.overflow=previousOverflow;
    boards.get(selected)?.querySelectorAll('iframe').forEach(frame=>send(frame,{paused:false}));
    if(restoreFocus&&current.trigger?.isConnected)current.trigger.focus({preventScroll:true});
  }
  const requestClose=()=>{
    if(!active)return;
    const returnTo=view.history.state?.retouchImplementationInspector?.returnTo,board=ownedRoute(returnTo);
    if(board&&!board.example){view.history.back();return;}
    // A direct link has no proven board entry behind it. Replace this entry so
    // Back still belongs to the page that led here, then update without a hash event.
    const state={...(view.history.state||{})};delete state.retouchImplementationInspector;
    const hash=route(null);view.history.replaceState(Object.keys(state).length?state:null,'',hash);
    syncRoute(new URLSearchParams(hash.split('?')[1]));
  };
  function open(pattern,tab){
    if(active?.pattern.id===pattern.id&&active.target.id===selected){setTab(tab,{routeChange:false});return;}
    close({restoreFocus:false});const target=implementationTargetById.get(selected),board=boards.get(selected),dialog=board.querySelector('[data-implementation-dialog="'+pattern.id+'"]');
    const body=dialog.querySelector('.lib-dialog-body'),preview=dialog.querySelector('.lib-live-panel'),frame=dialog.querySelector('iframe'),from=dialog.getBoundingClientRect(),localAbort=new view.AbortController();
    const card=dialog.closest('.demo-card'),focused=document.activeElement,trigger=card.contains(focused)&&focused.matches('a[href]')?focused:card.querySelector('.demo-open'),uid='impl-'+target.id+'-'+pattern.id;
    previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';dialog.close();dialog.classList.add('pg-inspector');dialog.dataset.inspecting='true';dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-labelledby',uid+'-title');
    body.classList.add('pg-inspector-body');preview.classList.add('pg-preview-layout');preview.id=uid+'-preview';preview.setAttribute('role','tabpanel');preview.setAttribute('aria-labelledby',uid+'-tab-preview');
    if(frame)frame.style.height='600px';
    const header=document.createElement('header');header.className='pg-inspector-header lib-inspector-header';header.innerHTML='<div class="pg-inspector-heading"><span>'+esc(target.label)+' / '+esc(pattern.category)+'</span><h2 id="'+uid+'-title">'+esc(pattern.title)+'</h2></div><button class="icon-button" type="button" data-impl-close aria-label="Close implementation">'+icon('close')+'</button>';
    const controls=document.createElement('div');controls.className='lib-preview-controls';
    controls.innerHTML=frame?'<select aria-label="Preview width"><option value="auto">Fit screen</option><option value="390">Phone · 390</option><option value="768">Tablet · 768</option><option value="1200">Desktop · 1200</option></select><button type="button" class="icon-button" data-impl-restart aria-label="Restart implementation">'+icon('refresh')+'</button><a class="lib-standalone" href="'+previewURL(selected,pattern.id)+'" target="_blank" rel="noopener" aria-label="Open implementation standalone">'+icon('external')+'</a>':'<a class="button" href="'+assetURL('./downloads/retouch-'+selected+'.zip')+'" download>'+icon('download')+' Complete native project</a>';
    const lesson=document.createElement('section');lesson.className='lib-try';lesson.innerHTML='<span class="eyebrow">'+(frame?'LEARN BY DOING':'RUN IN YOUR PLATFORM TOOLS')+'</span><p>'+esc(pattern.summary)+'</p><ol>'+pattern.steps.map(step=>'<li>'+esc(step)+'</li>').join('')+'</ol>'+(frame?'':'<p class="impl-limit">A browser cannot render this native implementation. Open Code for the actual '+esc(target.language)+' files, or Design guide for setup and validation status.</p>');
    preview.prepend(controls);preview.append(lesson);
    const panels={};for(const name of ['code','guide']){const panel=document.createElement('section');panel.id=uid+'-'+name;panel.className='lib-'+name+'-panel impl-'+name;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',uid+'-tab-'+name);panel.hidden=true;panel.innerHTML='<p role="status">Loading the actual project source…</p>';body.append(panel);panels[name]=panel;}
    const nav=document.createElement('nav');nav.className='pg-floating-nav';nav.setAttribute('aria-label','Implementation tools');nav.innerHTML='<div class="pg-capsule" role="tablist" aria-label="Implementation view">'+[['preview','Preview'],['code','Code'],['guide','Design guide']].map(([name,label])=>'<button type="button" id="'+uid+'-tab-'+name+'" role="tab" aria-controls="'+uid+'-'+name+'" data-impl-tab="'+name+'">'+label+'</button>').join('')+'</div><button class="pg-icon-button" data-impl-theme aria-label="Switch color theme">'+icon(settings().theme==='dark'?'sun':'moon')+'</button>';
    const status=document.createElement('p');status.className='lib-toast';status.dataset.libStatus='';status.setAttribute('role','status');
    dialog.prepend(header);dialog.append(nav,status);
    active={pattern,target,dialog,body,preview,frame,trigger,header,nav,...panels,abort:localAbort,tab,loaded:false,loading:false,chrome:[header,controls,lesson,...Object.values(panels),nav,status]};const current=active;
    on(header.querySelector('button'),'click',requestClose,localAbort.signal);on(nav.querySelector('[data-impl-theme]'),'click',onToggleTheme,localAbort.signal);
    on(dialog,'cancel',event=>{event.preventDefault();requestClose();},localAbort.signal);on(dialog,'click',event=>{if(event.target===dialog)requestClose();},localAbort.signal);
    const tabs=[...nav.querySelectorAll('[data-impl-tab]')];tabs.forEach((button,index)=>{on(button,'click',()=>setTab(button.dataset.implTab),localAbort.signal);on(button,'keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?2:(index+(event.key==='ArrowRight'?1:2))%3;tabs[next].focus();setTab(tabs[next].dataset.implTab);},localAbort.signal);});
    if(frame){const width=controls.querySelector('select');enhanceSelect(width,{signal:localAbort.signal});on(width,'change',()=>{frame.style.width=width.value==='auto'?'100%':width.value+'px';},localAbort.signal);on(controls.querySelector('[data-impl-restart]'),'click',()=>{frame.src=previewURL(selected,pattern.id);notify('Implementation restarted.');},localAbort.signal);}
    dialog.showModal();boards.get(selected).querySelectorAll('iframe').forEach(other=>send(other,{paused:other!==frame}));companion.setDialog(dialog);companion.setContext(pattern);setTab(tab,{routeChange:false});
    const to=preview.getBoundingClientRect();if(current.tab==='preview'&&to.width>0&&from.width>0&&settings().motion!=='reduce'&&!view.matchMedia('(prefers-reduced-motion:reduce)').matches&&from.bottom>0&&from.top<view.innerHeight&&preview.animate)animation=preview.animate([{transform:'translate('+(from.left-to.left)+'px,'+(from.top-to.top)+'px) scale('+(from.width/to.width)+')',transformOrigin:'0 0',opacity:.65},{transform:'none',transformOrigin:'0 0',opacity:1}],{duration:340,easing:'cubic-bezier(.22,1,.36,1)'});
    header.querySelector('button').focus({preventScroll:true});
  }
  async function loadSource(current){
    if(current.loaded||current.loading)return;current.loading=true;
    const paneHasFocus=()=>current.code.contains(document.activeElement)||current.guide.contains(document.activeElement);
    const restorePaneFocus=()=>{const pane=current[current.tab],control=pane?.querySelector('[role="combobox"],button:not([disabled]),a[href],pre[tabindex]');(control||current.nav.querySelector('[data-impl-tab="'+current.tab+'"]'))?.focus({preventScroll:true});};
    try{
      const data=await sourceFor(current.target.id);if(disposed||active!==current)return;
      const retainedFocus=paneHasFocus();
      const demo=data.demos.find(item=>item.id===current.pattern.id),entries=data.files.filter(file=>typeof file.path==='string'&&typeof file.content==='string');
      if(!demo||!entries.length)throw new Error('This implementation has no published source files.');
      const ordered=[...entries].sort((a,b)=>Number(!demo.files.includes(a.path))-Number(!demo.files.includes(b.path))||a.path.localeCompare(b.path));
      current.code.innerHTML='<div class="code-toolbar"><div class="impl-file-select"><label class="sr-only" for="impl-source-file">Project file</label><select id="impl-source-file">'+ordered.map(file=>'<option value="'+esc(file.path)+'">'+esc(file.path)+'</option>').join('')+'</select></div><div class="code-actions"><a class="button" href="'+esc(assetURL(data.download))+'" download>'+icon('download')+' Project ZIP</a><button type="button" class="button" data-impl-copy>'+icon('copy')+' Copy file</button></div></div><pre class="code-block" tabindex="0"><code></code></pre><p class="code-hint">These are the files used to build this implementation. The ZIP includes setup, dependencies, source, and license. <a href="'+repo+current.target.id+'" target="_blank" rel="noopener">View project on GitHub '+icon('external')+'</a></p>';
      const fileSelect=current.code.querySelector('select'),code=current.code.querySelector('code');fileSelect.value=entries.some(file=>file.path===demo.entry)?demo.entry:ordered[0].path;
      const displayFile=()=>{code.textContent=entries.find(file=>file.path===fileSelect.value)?.content||'';};displayFile();enhanceSelect(fileSelect,{signal:current.abort.signal});on(fileSelect,'change',displayFile,current.abort.signal);on(current.code.querySelector('[data-impl-copy]'),'click',()=>copyText(code.textContent),current.abort.signal);
      const commands=data.commands||{};const validation=data.validation||{status:'Source provided',details:'Check the README and validation notes for this platform.'};
      current.guide.innerHTML='<div class="impl-guide-intro"><span class="eyebrow">'+esc(current.target.language)+'</span><h2>'+esc(current.pattern.short)+'</h2><p>'+esc(demo.description||current.pattern.summary)+'</p></div><div class="guide-grid"><section class="guide-block"><h3>The interaction contract</h3><ol>'+current.pattern.steps.map(step=>'<li>'+esc(step)+'</li>').join('')+'</ol><p>Keep focus, draft values, and committed state stable while the presentation changes. Use the platform’s native semantics and reduced-motion preference.</p></section><section class="guide-block"><h3>Run the complete project</h3><p>Download the ZIP, extract it, and open its README for platform prerequisites.</p><pre class="impl-commands">'+esc([commands.install,commands.check,commands.run].filter(Boolean).join('\n'))+'</pre><a class="button" href="'+esc(assetURL(data.download))+'" download>'+icon('download')+' Download '+esc(current.target.label)+'</a></section><section class="guide-block"><h3>Validation status</h3><p><strong>'+esc(validation.status)+'</strong></p><p>'+esc(typeof validation.details==='string'?validation.details:JSON.stringify(validation.details))+'</p><p>Compiling code and checking a browser preview do not replace real-device or assistive-technology testing.</p></section><section class="guide-block"><h3>Reuse with a clear source</h3><p>Retain the included LICENSE and NOTICE. Copied or adapted Retouch UI material carries a readable linked product credit.</p><a class="text-link" href="#/credits">Credits & reuse '+icon('arrow')+'</a><br><a class="text-link" href="#/skill">Use this with your AI agent '+icon('arrow')+'</a></section></div>';
      current.loaded=true;
      if(retainedFocus)restorePaneFocus();
    }catch(error){if(disposed||active!==current||error.name==='AbortError')return;const retainedFocus=paneHasFocus();for(const pane of [current.code,current.guide]){pane.innerHTML='<div class="empty-state"><h3>The source could not load.</h3><p>Check your connection and try again. You can also open the project on GitHub.</p><button type="button" class="button">Try again</button><a class="text-link" href="'+repo+current.target.id+'" target="_blank" rel="noopener">Open source '+icon('external')+'</a></div>';on(pane.querySelector('button'),'click',()=>loadSource(current),current.abort.signal);}if(retainedFocus)restorePaneFocus();}
    finally{current.loading=false;}
  }
  function syncRoute(params){
    if(disposed)return;
    const incoming=ownedRoute(view.location.hash),previous=lastSeenRoute;
    lastSeenRoute=incoming;
    chooseTarget(params.get('target'));
    const pattern=implementationPatternById.get(params.get('example'));
    if(pattern&&incoming?.example===pattern.id&&incoming.target===selected&&previous&&!previous.example&&previous.target===selected&&previous.hash!==incoming.hash){
      view.history.replaceState({...(view.history.state||{}),retouchImplementationInspector:{returnTo:previous.hash}},'',view.location.href);
    }
    if(pattern)open(pattern,params.get('tab')||'preview');else close();
  }
  on(view,'message',event=>{
    const data=event.data;if(!data||event.origin!==view.location.origin||!['retouch-preview-ready','retouch-preview-pointer','retouch-editor-focus','retouch-preview-action','retouch-preview-escape'].includes(data.type))return;
    const frame=[...home.querySelectorAll('iframe[data-implementation]')].find(node=>node.contentWindow===event.source);
    if(frame&&data.type==='retouch-preview-ready'){send(frame,{paused:frame.dataset.implementation!==selected||!!active&&(active.frame!==frame||active.tab!=='preview')});return;}
    if(!frame||frame.closest('[data-implementation-board]')?.hidden||active&&frame!==active.frame)return;
    if(data.type==='retouch-preview-escape'){if(active?.tab==='preview')requestClose();return;}
    const rect=frame.getBoundingClientRect();if(!rect.width||!rect.height||rect.bottom<=0||rect.top>=view.innerHeight)return;
    if(data.type==='retouch-editor-focus'&&typeof data.editing==='boolean')companion.element.dispatchEvent(new view.CustomEvent('retouch:pip-editing',{bubbles:true,detail:{editing:data.editing}}));
    else if(data.type==='retouch-preview-pointer'&&data.pointerType==='mouse'&&Number.isFinite(data.x)&&Number.isFinite(data.y)&&data.x>=0&&data.y>=0&&data.x<=frame.clientWidth&&data.y<=frame.clientHeight)companion.element.dispatchEvent(new view.CustomEvent('retouch:pip-pointer',{bubbles:true,detail:{clientX:rect.left+data.x,clientY:rect.top+data.y,pointerType:'mouse',buttons:Number.isInteger(data.buttons)&&data.buttons>=0&&data.buttons<=31?data.buttons:0,editing:data.editing===true}}));
    else if(data.type==='retouch-preview-action'&&active?.tab==='preview')companion.action({action:'interaction'});
  });
  function updateSettings(){for(const [id,board] of boards)board.querySelectorAll('iframe').forEach(frame=>send(frame,{paused:id!==selected||!!active&&(active.frame!==frame||active.tab!=='preview')}));if(active)active.nav.querySelector('[data-impl-theme]').innerHTML=icon(settings().theme==='dark'?'sun':'moon');}
  return {syncRoute,updateSettings,isOpen:()=>!!active,destroy(){if(disposed)return;close({restoreFocus:false});disposed=true;abort.abort();}};
}
