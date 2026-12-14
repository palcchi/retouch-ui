import {pipMarkup} from './playground-mascot.js';

/** Recompose the existing lesson into a phone workspace without remounting it. */
export function mountCourseMobile(container,{onEdit=()=>{}}={}) {
  const document=container.ownerDocument,view=document.defaultView;
  const abort=new view.AbortController();
  const $=selector=>container.querySelector(selector);
  const workspace=$('.course-workspace'),preview=$('[data-course-preview]');
  const panels={edit:$('.course-properties'),pip:$('.course-instruction'),review:$('.course-review')};
  const query=view.matchMedia('(max-width: 740px)');
  const header=document.querySelector('.topbar');
  let active=false,disposed=false,panel='none',expanded=false,frame=0,lastHeight=0;

  const bar=document.createElement('div');
  bar.className='course-mobile-actions';bar.hidden=true;bar.setAttribute('aria-label','Lesson tools');
  bar.innerHTML='<button type="button" data-course-panel="edit" aria-controls="course-properties" aria-expanded="false">Components</button>'+
    '<button type="button" data-course-panel="pip" aria-controls="course-mobile-instruction" aria-expanded="false">'+pipMarkup({className:'course-mobile-pip'})+'<span>Pip &amp; task</span></button>';
  const editButton=bar.querySelector('[data-course-panel="edit"]'),pipButton=bar.querySelector('[data-course-panel="pip"]');
  const originalPipId=panels.pip.getAttribute('id');
  panels.pip.id='course-mobile-instruction';

  const panelHead=document.createElement('div');
  panelHead.className='course-mobile-panel-head';panelHead.hidden=true;
  panelHead.innerHTML='<h2 data-course-panel-title>Components</h2><button type="button" data-course-panel-expand aria-expanded="false" aria-label="Expand bottom panel">More room</button><button type="button" data-course-panel-close aria-label="Hide bottom panel">Hide</button>';
  const title=panelHead.querySelector('h2'),expand=panelHead.querySelector('[data-course-panel-expand]'),close=panelHead.querySelector('[data-course-panel-close]');
  workspace.append(panelHead,bar);

  // These simple controls move; the preview, inputs, renderer, and edit panels
  // keep their original DOM owner at every breakpoint.
  const mobileCheck=$('[data-course-check-inline]'),lessonMeta=$('.course-lesson-meta');
  const history=$('.course-canvas-footer > div'),footer=$('.course-footer');
  const editingBar=$('[data-course-preview] .ce-editing-bar'),device=$('.course-device'),previewToolbar=$('.course-preview-toolbar');
  const originalModeHidden=editingBar.hidden;
  const movable=[mobileCheck,lessonMeta,history,footer,editingBar,device].map(node=>{
    const marker=document.createComment('course desktop position');node.before(marker);return {node,marker};
  });
  const historyHost=document.createElement('div');historyHost.className='course-mobile-history';historyHost.hidden=true;panels.edit.append(historyHost);
  const lessonTitle=document.createElement('p');lessonTitle.className='course-mobile-lesson-title';lessonTitle.textContent=$('.course-lesson-heading h1').textContent;lessonTitle.hidden=true;panels.pip.prepend(lessonTitle);
  const settings=document.createElement('div');settings.className='course-mobile-settings';settings.hidden=true;panels.pip.append(settings);
  const originalCheckLabel=mobileCheck.innerHTML;

  function on(node,type,listener) {node?.addEventListener(type,listener,{signal:abort.signal});}
  function focus(node) {node?.focus({preventScroll:true});}
  function updatePanels() {
    container.dataset.coursePanel=panel;
    container.dataset.coursePanelExpanded=String(expanded);
    for(const [key,node] of Object.entries(panels))node.hidden=active&&key!==panel;
    bar.hidden=!active;panelHead.hidden=!active||panel==='none';
    editButton.setAttribute('aria-expanded',String(active&&panel==='edit'));
    pipButton.setAttribute('aria-expanded',String(active&&panel==='pip'));
    title.textContent=panel==='pip'?'Pip & task':panel==='review'?'Pip’s feedback':'Components';
    expand.setAttribute('aria-expanded',String(expanded));expand.textContent=expanded?'Less room':'More room';
    expand.setAttribute('aria-label',expanded?'Reduce bottom panel':'Expand bottom panel');
  }
  function setPanel(next,{focusPanel=false}={}) {
    if(disposed||!active||!['none','edit','pip','review'].includes(next))return false;
    const oldPanel=panels[panel],focused=document.activeElement;
    const hidesFocus=oldPanel&&oldPanel!==panels[next]&&oldPanel.contains(focused);
    if(next!==panel)expanded=false;
    panel=next;updatePanels();
    if(focusPanel&&panels[next]) {
      const target=next==='review'?$('[data-course-feedback]'):panels[next];
      if(target&&!target.hidden){if(!target.hasAttribute('tabindex'))target.tabIndex=-1;focus(target);}
    } else if(hidesFocus) focus(next==='pip'?pipButton:editButton);
    queueMeasure();return true;
  }
  function revealFocused() {
    const field=document.activeElement;
    if(!field||!container.contains(field)||!field.matches('input:not([type="checkbox"]):not([type="radio"]):not([type="range"]),textarea'))return;
    const port=field.closest('[data-course-preview],.course-properties,.course-instruction,.course-review');
    if(!port||port.hidden||port.clientHeight<=0)return;
    const bounds=field.getBoundingClientRect(),box=port.getBoundingClientRect();
    const sticky=port.querySelector('.ce-editing-bar,.cc-components');
    const top=box.top+port.clientTop+(sticky?.offsetHeight||0)+8,bottom=box.bottom-8;
    if(bounds.top<top)port.scrollTop-=top-bounds.top;
    else if(bounds.bottom>bottom)port.scrollTop+=bounds.bottom-bottom;
  }
  function measure() {
    frame=0;if(disposed||!active)return;
    const vv=view.visualViewport;
    // A pinch is magnification, not a keyboard or a request to reflow the editor.
    if(vv&&Math.abs((vv.scale||1)-1)>.05)return;
    const offset=vv?.offsetTop||0,visibleHeight=vv?.height||view.innerHeight;
    const headerBottom=header?.getBoundingClientRect().bottom||0;
    const top=Math.max(offset,Math.min(headerBottom,offset+visibleHeight));
    const height=Math.max(0,visibleHeight-(top-offset));
    const changed=Math.abs(lastHeight-height)>1;lastHeight=height;
    container.style.setProperty('--course-visual-top',top+'px');
    container.style.setProperty('--course-visual-height',height+'px');
    container.dataset.courseShort=String(height<480);
    if(changed)revealFocused();
  }
  function queueMeasure(){if(!disposed&&!frame)frame=view.requestAnimationFrame(measure);}
  function syncComparison(){if(!disposed)editingBar.hidden=active&&container.dataset.courseDisplay!=='work'?true:originalModeHidden;}
  function syncLayout() {
    if(disposed)return;
    const next=Boolean(query.matches);
    if(next===active){queueMeasure();return;}
    const focused=document.activeElement;
    active=next;container.dataset.courseMobile=String(active);
    document.documentElement.classList.toggle('course-mobile-active',active);
    if(active) {
      bar.append(mobileCheck);mobileCheck.textContent='Check';mobileCheck.setAttribute('aria-label','Check with Pip');
      panels.pip.append(lessonMeta,footer);historyHost.append(history);
      previewToolbar.prepend(editingBar);settings.append(device);
      historyHost.hidden=false;lessonTitle.hidden=false;settings.hidden=false;
      panel=Object.entries(panels).find(([,node])=>node.contains(focused))?.[0]||'none';
    } else {
      for(const {node,marker} of movable)marker.after(node);
      mobileCheck.innerHTML=originalCheckLabel;mobileCheck.removeAttribute('aria-label');
      historyHost.hidden=true;lessonTitle.hidden=true;settings.hidden=true;expanded=false;
      container.style.removeProperty('--course-visual-top');container.style.removeProperty('--course-visual-height');
      delete container.dataset.courseShort;
    }
    updatePanels();
    syncComparison();
    if(focused?.isConnected) {
      if(active&&focused.matches('[data-course-view]'))focus($('[data-course-view-select]'));
      else if(!active&&focused.matches('[data-course-view-select]'))focus($('[data-course-view][aria-pressed="true"]'));
      else if(!active&&(bar.contains(focused)||panelHead.contains(focused)))focus(preview.hidden?$('[data-course-view][aria-pressed="true"]'):editingBar.querySelector('.ce-mode-button[aria-pressed="true"]'));
      else if(focused!==document.activeElement)focus(focused);
    }
    if(active)measure();
  }
  on(editButton,'click',()=>{
    if(panel==='edit')setPanel('none');else {setPanel('edit');onEdit();}
  });
  on(pipButton,'click',()=>setPanel(panel==='pip'?'none':'pip',{focusPanel:panel!=='pip'}));
  const triggerFor=key=>key==='pip'?pipButton:key==='review'?mobileCheck:editButton;
  on(close,'click',()=>{const previous=panel;setPanel('none');focus(triggerFor(previous));});
  on(expand,'click',()=>{expanded=!expanded;updatePanels();queueMeasure();});
  on(container,'keydown',event=>{
    if(active&&panel!=='none'&&event.key==='Escape'&&!event.defaultPrevented){event.preventDefault();const previous=panel;setPanel('none');focus(triggerFor(previous));}
  });
  on(preview,'focusin',event=>{
    if(active&&event.target.matches('input:not([readonly]),textarea:not([readonly])'))setPanel('none');
  });
  on(view,'resize',queueMeasure);
  on(view.visualViewport,'resize',queueMeasure);on(view.visualViewport,'scroll',queueMeasure);
  const headerObserver=header&&view.ResizeObserver?new view.ResizeObserver(queueMeasure):null;
  headerObserver?.observe(header);
  query.addEventListener?.('change',syncLayout);
  syncLayout();

  function destroy() {
    if(disposed)return;disposed=true;abort.abort();query.removeEventListener?.('change',syncLayout);headerObserver?.disconnect();
    if(frame)view.cancelAnimationFrame(frame);
    for(const {node,marker} of movable){marker.after(node);marker.remove();}
    mobileCheck.innerHTML=originalCheckLabel;mobileCheck.removeAttribute('aria-label');
    editingBar.hidden=originalModeHidden;
    for(const node of Object.values(panels))node.hidden=false;
    if(originalPipId)panels.pip.id=originalPipId;else panels.pip.removeAttribute('id');
    bar.remove();panelHead.remove();historyHost.remove();lessonTitle.remove();settings.remove();
    document.documentElement.classList.remove('course-mobile-active');
    for(const key of ['courseMobile','coursePanel','coursePanelExpanded','courseShort'])delete container.dataset[key];
    container.style.removeProperty('--course-visual-top');container.style.removeProperty('--course-visual-height');
  }
  return {get active(){return active;},get panel(){return panel;},setPanel,syncComparison,refresh:queueMeasure,destroy};
}
