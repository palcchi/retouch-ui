import {buildDemoDocument,demoBaseCSS,demoRuntime,sourceAttributionHeader} from './runtime.js';
import {formatHTML,formatCSS} from './code-format.js';
import {icon} from './icons.js';
import {sourceModules} from './catalog.js';
import {mountPipCompanion} from './playground-companion.js';
import {bindPip} from './playground-mascot.js';
import {bindPlaygroundViewport} from './playground-viewport.js';
import {enhanceSelect} from './ui-select.js';

const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const introduction={id:'library',title:'Your interaction library',summary:'Try a real control in any example. Open Inspect to explore the same example, its code, and the decisions behind it.',steps:['Start with the live preview. Change a value, choose an option, or complete a small task.','Choose Inspect to open the same live example. Its state stays with you.','Switch to Code for a runnable export, or Design guide to understand the pattern.']};

/**
 * Each preview is already inside its own nonmodal dialog. Promoting that SAME
 * dialog into the top layer keeps its iframe in place: no draft/timer reloads.
 */
export function mountLibraryInspector({home,byId,settings,notify,copyText,guideFor,categoryName,onClose=()=>{},onTab=()=>{},onToggleTheme=()=>{}}) {
  const document=home.ownerDocument,view=document.defaultView,abort=new view.AbortController();
  const placeholder=document.createElement('dialog');
  let active=null,disposed=false,previousOverflow='',animation=null;
  const companion=mountPipCompanion({home,dialog:placeholder,signal:abort.signal,
    onGuide:id=>{if(active&&id===active.demo.id)setTab('guide');else view.location.hash='#/handbook';},
    onTour:()=>{view.location.hash='#/handbook';}});
  companion.setContext(introduction,{coachTitle:'Learn with a real interaction.'});
  bindPip(home,{signal:abort.signal});
  bindPlaygroundViewport({document,signal:abort.signal});
  const on=(node,type,fn,signal=abort.signal)=>node.addEventListener(type,fn,{signal});
  const send=(frame,extra={})=>frame.contentWindow?.postMessage({type:'retouch-settings',...settings(),...extra},'*');
  const findDialog=id=>Array.from(home.querySelectorAll('[data-library-dialog]')).find(node=>node.dataset.libraryDialog===id);
  const allowedMotion=()=>settings().motion!=='reduce'&&!view.matchMedia('(prefers-reduced-motion:reduce)').matches;
  const codeFor=(demo,tab)=>tab==='html'?sourceAttributionHeader('html')+'\n'+formatHTML(demo.html):tab==='css'?sourceAttributionHeader('css')+'\n/* Geist font and license are included in the complete HTML export. */\n'+formatCSS(demoBaseCSS.slice(demoBaseCSS.indexOf(':root'))+'\n\n'+demo.css):tab==='js'?sourceAttributionHeader('js')+'\n('+demoRuntime.toString()+')();\n\n('+demo.setup.toString()+')();':buildDemoDocument(demo,{theme:'light',motion:'system',speed:1,standalone:true});

  function setTab(value,{route=true}={}) {
    if(!active)return;
    const previousFocus=document.activeElement;
    const tab=['preview','code','guide'].includes(value)?value:'preview';active.tab=tab;
    active.dialog.querySelectorAll('[data-tab]').forEach(button=>{const selected=button.dataset.tab===tab;button.setAttribute('aria-selected',String(selected));button.tabIndex=selected?0:-1;});
    ['preview','code','guide'].forEach(id=>active.dialog.querySelector('#panel-'+id).hidden=id!==tab);
    send(active.frame,{paused:tab!=='preview',compact:false,surface:'transparent',speed:Number(active.dialog.querySelector('#preview-speed')?.value)||1});
    companion.move(true,tab);
    if(previousFocus?.closest?.('[role="tabpanel"][hidden]')||companion.element.hidden&&companion.element.contains(previousFocus))active.dialog.querySelector('[data-tab="'+tab+'"]').focus({preventScroll:true});
    if(route)onTab(active.demo.id,tab);
  }

  function close({restoreFocus=true}={}) {
    if(!active)return;
    const current=active;active=null;animation?.cancel();animation=null;
    current.abort.abort();companion.move(false);companion.setDialog(placeholder);
    companion.setContext(introduction,{coachTitle:'What would you like to try next?'});
    current.dialog.close();
    current.dialog.classList.remove('pg-inspector');delete current.dialog.dataset.inspecting;
    current.dialog.setAttribute('aria-label','Try '+current.demo.title);current.dialog.removeAttribute('aria-labelledby');current.dialog.removeAttribute('aria-modal');
    current.body.classList.remove('pg-inspector-body');current.preview.classList.remove('pg-preview-layout');
    current.preview.hidden=false;current.preview.removeAttribute('role');current.preview.removeAttribute('aria-labelledby');current.preview.removeAttribute('id');
    current.frame.removeAttribute('id');current.frame.style.removeProperty('height');current.frame.style.removeProperty('width');
    current.chrome.forEach(node=>node.remove());
    current.dialog.setAttribute('open','');
    send(current.frame,{paused:false,compact:true,surface:'default',speed:1});
    home.querySelectorAll('iframe[data-demo]').forEach(frame=>{if(frame!==current.frame){const rect=frame.getBoundingClientRect();send(frame,{paused:rect.bottom< -160||rect.top>view.innerHeight+160});}});
    document.body.style.overflow=previousOverflow;
    if(restoreFocus&&current.trigger?.isConnected)current.trigger.focus({preventScroll:true});
  }

  function open(demo,tab='preview') {
    if(disposed)return false;
    if(active?.demo.id===demo.id){setTab(tab,{route:false});return true;}
    close({restoreFocus:false});
    const dialog=findDialog(demo.id);if(!dialog)return false;
    const frame=dialog.querySelector('iframe'),body=dialog.querySelector('.lib-dialog-body'),preview=dialog.querySelector('.lib-live-panel');
    const card=dialog.closest('.demo-card');
    const trigger=card?.contains(document.activeElement)&&document.activeElement?.matches?.('a[href^="#/example/"]')?document.activeElement:card?.querySelector('.demo-open');
    const from=frame.getBoundingClientRect(),localAbort=new view.AbortController();
    previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';
    dialog.close();dialog.classList.add('pg-inspector');dialog.dataset.inspecting='true';
    dialog.removeAttribute('aria-label');dialog.setAttribute('aria-labelledby','lib-inspector-title');dialog.setAttribute('aria-modal','true');
    body.classList.add('pg-inspector-body');preview.classList.add('pg-preview-layout');preview.id='panel-preview';preview.setAttribute('role','tabpanel');preview.setAttribute('aria-labelledby','tab-preview');
    frame.id='live-demo';frame.style.height=(demo.previewHeight||(['layouts','flows'].includes(demo.category)?660:540))+'px';
    const header=document.createElement('header');header.className='pg-inspector-header lib-inspector-header';
    header.innerHTML='<div class="pg-inspector-heading"><span>'+escape(categoryName(demo.category))+' / LIVE EXAMPLE</span><h2 id="lib-inspector-title">'+escape(demo.title)+'</h2></div><button type="button" class="icon-button" data-inspector-close aria-label="Close example">'+icon('close')+'</button>';
    const controls=document.createElement('div');controls.className='lib-preview-controls';
    controls.innerHTML='<div class="lib-setting"><span class="sr-only">Preview width</span><select id="preview-width" aria-label="Preview width"><option value="auto">Fit screen</option><option value="390">Phone · 390</option><option value="768">Tablet · 768</option><option value="1200">Desktop · 1200</option></select></div><div class="lib-setting"><select id="preview-speed" aria-label="Animation speed"><option value="0.5">Slow · 0.5×</option><option value="1" selected>Normal · 1×</option><option value="1.5">Fast · 1.5×</option><option value="2">Fast · 2×</option></select></div><button type="button" class="icon-button" id="reset-demo" aria-label="Restart example">'+icon('refresh')+'</button><a class="lib-standalone" href="./examples/'+demo.id+'.html" target="_blank" rel="noopener" aria-label="Open '+escape(demo.title)+' standalone">'+icon('external')+'</a>';
    const lesson=document.createElement('section');lesson.className='lib-try';
    lesson.innerHTML='<span class="eyebrow">LEARN BY DOING</span><p>'+escape(demo.summary)+'</p><ol>'+demo.steps.map(step=>'<li>'+escape(step)+'</li>').join('')+'</ol>';
    preview.prepend(controls);preview.append(lesson);
    const code=document.createElement('section');code.id='panel-code';code.className='lib-code-panel';code.setAttribute('role','tabpanel');code.setAttribute('aria-labelledby','tab-code');code.hidden=true;
    code.innerHTML='<div class="code-toolbar"><div class="code-tabs">'+[['complete','Full example'],['html','HTML'],['css','CSS'],['js','JavaScript']].map(([id,label])=>'<button type="button" data-code="'+id+'" aria-pressed="'+(id==='html')+'">'+label+'</button>').join('')+'</div><div class="code-actions"><a class="button" href="./examples/'+demo.id+'.html" download="retouch-'+demo.id+'.html">'+icon('download')+' HTML</a><button type="button" class="button" id="copy-code">'+icon('copy')+' Copy</button></div></div><pre class="code-block" tabindex="0"><code id="code-content"></code></pre><p class="code-hint">A complete, runnable example. <a href="#/credits">Reuse with attribution</a>. <a href="https://github.com/palcchi/retouch-ui/blob/main/src/demos/'+(demo.sourceModule||sourceModules[demo.category])+'.js" target="_blank" rel="noopener">View source '+icon('external')+'</a></p>';
    if(['theme-system','study-layout','custom-select','study-morph'].includes(demo.id))code.insertAdjacentHTML('beforeend','<a class="impl-inline-link" href="#/implementations?example='+demo.id+'">Explore this pattern in React, Vue, Svelte, Next.js, Tailwind, and native stacks '+icon('arrow')+'</a>');
    const guide=document.createElement('section');guide.id='panel-guide';guide.className='lib-guide-panel';guide.setAttribute('role','tabpanel');guide.setAttribute('aria-labelledby','tab-guide');guide.hidden=true;guide.innerHTML=guideFor(demo);
    const nav=document.createElement('nav');nav.className='pg-floating-nav';nav.setAttribute('aria-label','Example inspector');
    nav.innerHTML='<div class="pg-capsule" role="tablist" aria-label="Example and code">'+[['preview','Preview'],['code','Code'],['guide','Design guide']].map(([id,label])=>'<button type="button" role="tab" id="tab-'+id+'" data-tab="'+id+'" aria-selected="'+(id==='preview')+'" aria-controls="panel-'+id+'" tabindex="'+(id==='preview'?0:-1)+'">'+label+'</button>').join('')+'</div><button type="button" class="pg-icon-button" data-lib-theme aria-label="Switch to '+(settings().theme==='dark'?'light':'dark')+' mode">'+icon(settings().theme==='dark'?'sun':'moon')+'</button>';
    const status=document.createElement('p');status.className='lib-toast';status.dataset.libStatus='';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
    dialog.prepend(header);body.append(code,guide);dialog.append(nav,status);
    active={demo,dialog,frame,body,preview,trigger,abort:localAbort,tab,codeTab:'html',chrome:[header,controls,lesson,code,guide,nav,status]};
    const current=active;
    code.querySelector('#code-content').textContent=codeFor(demo,'html');
    on(header.querySelector('[data-inspector-close]'),'click',onClose,localAbort.signal);
    on(nav.querySelector('[data-lib-theme]'),'click',onToggleTheme,localAbort.signal);
    on(dialog,'cancel',event=>{event.preventDefault();onClose();},localAbort.signal);
    on(dialog,'close',()=>{if(active===current&&!dialog.open)onClose();},localAbort.signal);
    on(dialog,'click',event=>{if(event.target===dialog)onClose();},localAbort.signal);
    const tabs=Array.from(nav.querySelectorAll('[data-tab]'));
    tabs.forEach((button,index)=>{
      on(button,'click',()=>setTab(button.dataset.tab),localAbort.signal);
      on(button,'keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?2:(index+(event.key==='ArrowRight'?1:2))%3;tabs[next].focus();setTab(tabs[next].dataset.tab);},localAbort.signal);
    });
    code.querySelectorAll('[data-code]').forEach(button=>on(button,'click',()=>{current.codeTab=button.dataset.code;code.querySelectorAll('[data-code]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));code.querySelector('#code-content').textContent=codeFor(demo,current.codeTab);},localAbort.signal));
    on(code.querySelector('#copy-code'),'click',()=>copyText(codeFor(demo,current.codeTab)),localAbort.signal);
    const width=controls.querySelector('#preview-width'),speed=controls.querySelector('#preview-speed');
    enhanceSelect(width,{signal:localAbort.signal});enhanceSelect(speed,{signal:localAbort.signal});
    on(width,'change',()=>{frame.style.width=width.value==='auto'?'100%':width.value+'px';},localAbort.signal);
    on(speed,'change',()=>send(frame,{speed:Number(speed.value)}),localAbort.signal);
    on(controls.querySelector('#reset-demo'),'click',()=>{frame.srcdoc=buildDemoDocument(demo,{...settings(),speed:Number(speed.value),surface:'transparent'});notify('Preview restarted.');},localAbort.signal);
    on(frame,'load',()=>send(frame,{compact:false,surface:'transparent',paused:current.tab!=='preview',speed:Number(speed.value)}),localAbort.signal);
    if(!frame.srcdoc)frame.srcdoc=buildDemoDocument(demo,{...settings(),surface:'transparent'});
    dialog.showModal();home.querySelectorAll('iframe[data-demo]').forEach(other=>{if(other!==frame)send(other,{paused:true});});companion.setDialog(dialog);companion.setContext(demo);setTab(tab,{route:false});
    const to=frame.getBoundingClientRect();
    if(allowedMotion()&&from.width>0&&to.width>0&&from.bottom>0&&from.top<view.innerHeight&&frame.animate){
      animation=frame.animate([{transform:'translate('+(from.left-to.left)+'px,'+(from.top-to.top)+'px) scale('+(from.width/to.width)+','+(from.height/to.height)+')',transformOrigin:'0 0',opacity:.7},{transform:'none',transformOrigin:'0 0',opacity:1}],{duration:360,easing:'cubic-bezier(.22,1,.36,1)'});
    }
    header.querySelector('button').focus({preventScroll:true});return true;
  }

  // Embedded demos report coordinates/focus, never the contents of an input.
  // Accept only the current windows belonging to our own mounted previews.
  on(view,'message',event=>{
    const data=event.data;if(!data||!['retouch-preview-pointer','retouch-editor-focus','retouch-preview-action','retouch-preview-escape'].includes(data.type))return;
    const frame=Array.from(home.querySelectorAll('iframe[data-demo]')).find(node=>node.contentWindow===event.source);
    if(!frame||active&&active.frame!==frame)return;
    if(data.type==='retouch-preview-escape'){if(active?.tab==='preview')onClose();return;}
    const rect=frame.getBoundingClientRect();if(!rect.width||!rect.height||rect.bottom<=0||rect.top>=view.innerHeight)return;
    if(data.type==='retouch-editor-focus'){
      if(typeof data.editing==='boolean')companion.element.dispatchEvent(new view.CustomEvent('retouch:pip-editing',{bubbles:true,detail:{editing:data.editing}}));
    }else if(data.type==='retouch-preview-pointer'){
      if(data.pointerType!=='mouse'||!Number.isFinite(data.x)||!Number.isFinite(data.y)||data.x<0||data.y<0||data.x>frame.clientWidth||data.y>frame.clientHeight)return;
      companion.element.dispatchEvent(new view.CustomEvent('retouch:pip-pointer',{bubbles:true,detail:{clientX:rect.left+data.x,clientY:rect.top+data.y,pointerType:'mouse',buttons:Number.isInteger(data.buttons)&&data.buttons>=0&&data.buttons<=31?data.buttons:0,editing:data.editing===true}}));
    }else if(active?.tab==='preview')companion.action({action:'interaction'});
  });
  function destroy(){if(disposed)return;close({restoreFocus:false});disposed=true;abort.abort();}
  return {open,close,destroy,isOpen:()=>!!active,activeId:()=>active?.demo.id,setTab,has:id=>!!findDialog(id),updateSettings(){if(active){send(active.frame,{paused:active.tab!=='preview',compact:false,surface:'transparent',speed:Number(active.dialog.querySelector('#preview-speed')?.value)||1});const themeButton=active.dialog.querySelector('[data-lib-theme]');themeButton.innerHTML=icon(settings().theme==='dark'?'sun':'moon');themeButton.setAttribute('aria-label','Switch to '+(settings().theme==='dark'?'light':'dark')+' mode');}}};
}
