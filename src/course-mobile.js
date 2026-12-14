import {pipMarkup} from './playground-mascot.js';
import {icon} from './icons.js';

/** Keep one focused lesson workspace at every width without remounting its work. */
export function mountCourseMobile(container,{onEdit=()=>{}}={}) {
  const document=container.ownerDocument,view=document.defaultView;
  const abort=new view.AbortController();
  const $=selector=>container.querySelector(selector);
  const workspace=$('.course-workspace'),canvas=$('.course-canvas'),preview=$('[data-course-preview]');
  const panels={edit:$('.course-properties'),pip:$('.course-instruction'),review:$('.course-review')};
  const query=view.matchMedia('(max-width: 740px)');
  const comparisonQuery=view.matchMedia('(min-width: 1100px)');
  let compact=Boolean(query.matches),comparisonTabs=Boolean(comparisonQuery.matches),disposed=false,panel=compact?'none':'edit',expanded=false,frame=0,lastHeight=0;

  const bar=document.createElement('div');
  bar.className='course-mobile-actions';bar.setAttribute('role','group');bar.setAttribute('aria-label','Lesson tools');
  bar.innerHTML='<button type="button" data-course-panel="edit" aria-label="Edit components" aria-controls="course-properties" aria-expanded="false">'+icon('components')+'<span>Edit</span></button>'+
    '<button type="button" data-course-panel="pip" aria-label="Pip &amp; task" aria-controls="course-mobile-instruction" aria-expanded="false">'+pipMarkup({className:'course-mobile-pip'})+'<span>Pip</span></button>';
  const editButton=bar.querySelector('[data-course-panel="edit"]'),pipButton=bar.querySelector('[data-course-panel="pip"]');
  const originalPipId=panels.pip.getAttribute('id');
  panels.pip.id='course-mobile-instruction';

  const panelHead=document.createElement('div');
  panelHead.className='course-mobile-panel-head';panelHead.hidden=true;
  panelHead.innerHTML='<h2 data-course-panel-title>Components</h2><button type="button" data-course-panel-expand aria-expanded="false" aria-label="Expand panel">More room</button><button type="button" data-course-panel-close aria-label="Hide panel">Hide</button>';
  const title=panelHead.querySelector('h2'),expand=panelHead.querySelector('[data-course-panel-expand]'),close=panelHead.querySelector('[data-course-panel-close]');
  workspace.append(panelHead,bar);

  // Move chrome once. The preview, inputs, renderer, and edit panels retain
  // their owners; every original location is restored only during cleanup.
  const mobileCheck=$('[data-course-check-inline]'),lessonMeta=$('.course-lesson-meta');
  const history=$('.course-canvas-footer > div'),footer=$('.course-footer');
  const editingBar=$('[data-course-preview] .ce-editing-bar'),device=$('.course-device'),previewToolbar=$('.course-preview-toolbar');
  const originalModeHidden=editingBar.hidden;
  const movable=[mobileCheck,lessonMeta,history,footer,editingBar,device].map(node=>{
    const marker=document.createComment('course desktop position');node.before(marker);return {node,marker};
  });
  const historyHost=document.createElement('div');historyHost.className='course-mobile-history';historyHost.hidden=true;panels.edit.append(historyHost);
  const options=$('[data-course-options]');
  const settings=document.createElement('div');settings.className='course-mobile-settings';settings.hidden=true;options.append(settings);
  const originalCheckLabel=mobileCheck.innerHTML;
  const originalCheckName=mobileCheck.getAttribute('aria-label');
  const originalPanelVisibility=new Map(Object.values(panels).map(node=>[node,node.hidden]));

  container.dataset.courseFocus='true';
  document.documentElement.classList.add('course-focus-active');
  bar.append(mobileCheck);mobileCheck.innerHTML=icon('check')+'<span>Check</span>';mobileCheck.setAttribute('aria-label','Check with Pip');
  options.append(lessonMeta,footer);historyHost.append(history);
  previewToolbar.prepend(editingBar);settings.append(device);
  historyHost.hidden=false;settings.hidden=false;

  function on(node,type,listener) {node?.addEventListener(type,listener,{signal:abort.signal});}
  function focus(node) {node?.focus({preventScroll:true});}
  function triggerFor(key){return key==='pip'?pipButton:key==='review'?mobileCheck:editButton;}
  function reconcileCanvasFocus() {
    // Short phone layouts show only the open panel. Keep focus out of the
    // hidden canvas without disturbing the coach, controls, or native form entry.
    if(!compact||container.dataset.courseShort!=='true'||panel==='none'||!canvas.contains(document.activeElement))return;
    const target=panels[panel];
    if(target&&!target.hidden){if(!target.hasAttribute('tabindex'))target.tabIndex=-1;focus(target);}
  }
  function updateExpansion() {
    const enlarged=compact&&expanded;
    container.dataset.coursePanelExpanded=String(enlarged);
    expand.hidden=!compact||container.dataset.courseShort==='true';
    expand.setAttribute('aria-expanded',String(enlarged));expand.textContent=enlarged?'Less room':'More room';
    expand.setAttribute('aria-label',enlarged?'Reduce panel':'Expand panel');
    if(expand.hidden&&document.activeElement===expand)focus(close);
  }
  function updatePanels() {
    container.dataset.coursePanel=panel;
    for(const [key,node] of Object.entries(panels))node.hidden=key!==panel;
    panelHead.hidden=panel==='none';
    editButton.setAttribute('aria-expanded',String(panel==='edit'));
    pipButton.setAttribute('aria-expanded',String(panel==='pip'));
    title.textContent=panel==='pip'?'Pip':panel==='review'?'Feedback':'Components';
    updateExpansion();
    reconcileCanvasFocus();
  }
  function setPanel(next,{focusPanel=false}={}) {
    if(disposed||!['none','edit','pip','review'].includes(next))return false;
    const previous=panel,oldPanel=panels[previous],focused=document.activeElement;
    const hidesFocus=oldPanel&&oldPanel!==panels[next]&&oldPanel.contains(focused);
    if(next!==panel)expanded=false;
    panel=next;updatePanels();
    if(focusPanel&&panels[next]) {
      const feedback=$('[data-course-feedback]');
      const target=next==='review'&&feedback&&!feedback.hidden?feedback:panels[next];
      if(target&&!target.hidden){if(!target.hasAttribute('tabindex'))target.tabIndex=-1;focus(target);}
    } else if(hidesFocus) focus(triggerFor(next==='none'?previous:next));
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
    frame=0;if(disposed)return;
    const vv=view.visualViewport;
    // A pinch is magnification, not a keyboard or a request to reflow the editor.
    if(vv&&Math.abs((vv.scale||1)-1)>.05)return;
    const top=vv?.offsetTop||0,height=Math.max(0,vv?.height||view.innerHeight);
    const changed=Math.abs(lastHeight-height)>1;lastHeight=height;
    container.style.setProperty('--course-visual-top',top+'px');
    container.style.setProperty('--course-visual-height',height+'px');
    container.dataset.courseShort=String(height<480);
    updateExpansion();
    reconcileCanvasFocus();
    if(changed)revealFocused();
  }
  function queueMeasure(){if(!disposed&&!frame)frame=view.requestAnimationFrame(measure);}
  function syncComparison(){if(!disposed)editingBar.hidden=container.dataset.courseDisplay!=='work'?true:originalModeHidden;}
  function syncLayout({immediate=false}={}) {
    if(disposed)return;
    const next=Boolean(query.matches),nextTabs=Boolean(comparisonQuery.matches),tabsChanged=nextTabs!==comparisonTabs,focused=document.activeElement;
    compact=next;container.dataset.courseMobile=String(compact);
    comparisonTabs=nextTabs;
    document.documentElement.classList.toggle('course-mobile-active',compact);
    updatePanels();
    syncComparison();
    if(focused?.isConnected&&container.contains(focused)&&document.activeElement===focused) {
      if(tabsChanged&&!comparisonTabs&&focused.matches('[data-course-view]'))focus($('[data-course-view-select]'));
      else if(tabsChanged&&comparisonTabs&&focused.matches('[data-course-view-select]'))focus($('[data-course-view][aria-pressed="true"]'));
      else if(!compact&&focused===expand)focus(close);
    }
    if(immediate)measure();else queueMeasure();
  }
  on(editButton,'click',()=>{
    if(panel==='edit')setPanel('none');else {setPanel('edit');onEdit();}
  });
  on(pipButton,'click',()=>setPanel(panel==='pip'?'none':'pip',{focusPanel:panel!=='pip'}));
  on(close,'click',()=>{const previous=panel;setPanel('none');focus(triggerFor(previous));});
  on(expand,'click',()=>{if(!compact||expand.hidden||panel==='none')return;expanded=!expanded;updatePanels();queueMeasure();});
  on(container,'keydown',event=>{
    if(panel!=='none'&&event.key==='Escape'&&!event.defaultPrevented&&container.dataset.courseGuideActive!=='true'){event.preventDefault();const previous=panel;setPanel('none');focus(triggerFor(previous));}
  });
  on(preview,'focusin',event=>{
    if(event.target.matches('input:not([readonly]),textarea:not([readonly])'))setPanel('none');
  });
  on(view,'resize',queueMeasure);
  on(view.visualViewport,'resize',queueMeasure);on(view.visualViewport,'scroll',queueMeasure);
  query.addEventListener?.('change',syncLayout);
  comparisonQuery.addEventListener?.('change',syncLayout);
  syncLayout({immediate:true});

  function destroy() {
    if(disposed)return;disposed=true;abort.abort();query.removeEventListener?.('change',syncLayout);comparisonQuery.removeEventListener?.('change',syncLayout);
    if(frame)view.cancelAnimationFrame(frame);
    for(const {node,marker} of movable){marker.after(node);marker.remove();}
    mobileCheck.innerHTML=originalCheckLabel;
    if(originalCheckName===null)mobileCheck.removeAttribute('aria-label');else mobileCheck.setAttribute('aria-label',originalCheckName);
    editingBar.hidden=originalModeHidden;
    for(const [node,hidden] of originalPanelVisibility)node.hidden=hidden;
    if(originalPipId)panels.pip.id=originalPipId;else panels.pip.removeAttribute('id');
    bar.remove();panelHead.remove();historyHost.remove();settings.remove();
    document.documentElement.classList.remove('course-focus-active','course-mobile-active');
    for(const key of ['courseFocus','courseMobile','coursePanel','coursePanelExpanded','courseShort'])delete container.dataset[key];
    container.style.removeProperty('--course-visual-top');container.style.removeProperty('--course-visual-height');
  }
  return {get active(){return !disposed;},get compact(){return compact;},get panel(){return panel;},setPanel,syncComparison,refresh:queueMeasure,destroy};
}
