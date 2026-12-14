/**
 * An optional mouse companion, not a custom cursor. Only the collapsed avatar
 * moves. Reading, touch, keyboard focus, editing, and reduced motion keep a
 * stable dock. A bounded spring runs only while a target is unsettled.
 */
export function bindPipFollow(element,{control=element?.querySelector('[data-pip-toggle]'),signal,enabled=true,isBlocked=()=>false,onChange=()=>{}}={}) {
  const document=element?.ownerDocument,view=document?.defaultView;
  if(!element||!control||!view||signal?.aborted)return {setEnabled(){},refresh(){},dock(){},pointer(){},destroy(){}};
  const abort=new view.AbortController();
  const fine=view.matchMedia?.('(hover: hover) and (pointer: fine)');
  const reduced=view.matchMedia?.('(prefers-reduced-motion: reduce)');
  let disposed=false,preference=Boolean(enabled),frame=0,active=false,held=false,keyboardMode=true,bridgedEditing=null;
  const frameStates=new Map();
  let x=0,y=0,vx=0,vy=0,targetX=0,targetY=0,last=0,elapsed=0,stamp='';
  let base={left:0,top:0,width:52,height:52},bounds={left:16,top:16,right:0,bottom:0};
  const on=(node,event,handler,options={})=>node?.addEventListener(event,handler,{...options,signal:abort.signal});
  const editing=node=>Boolean(node?.matches?.('textarea,select,[contenteditable]:not([contenteditable="false"]),input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"])'));
  const visible=node=>{
    if(!node?.isConnected||node.closest('[hidden],[inert],dialog:not([open])'))return false;
    for(let current=node;current;current=current.parentElement){
      if(current.tagName==='DETAILS'&&!current.open&&!current.querySelector(':scope > summary')?.contains(node))return false;
      const style=view.getComputedStyle(current);
      if(style.display==='none'||style.visibility==='hidden'||style.visibility==='collapse')return false;
    }
    return true;
  };
  function frameAvailable(node) {
    const scope=element.closest('dialog[open][data-inspecting="true"],#pg-inspector[open]');
    const rect=node.getBoundingClientRect();
    return visible(node)&&(!scope||scope.contains(node))&&!(rect.width&&rect.height&&(rect.bottom<=0||rect.top>=view.innerHeight||rect.right<=0||rect.left>=view.innerWidth));
  }
  function currentFrames() {
    for(const [node] of frameStates){
      if(!frameAvailable(node))frameStates.delete(node);
    }
    return frameStates;
  }
  function popups() {
    const nodes=[...document.querySelectorAll('[aria-haspopup]:not([aria-haspopup="false"])[aria-expanded="true"],[role="combobox"][aria-expanded="true"],[role="menu"],[role="listbox"],[role="dialog"],[data-pip-protect],dialog[open][aria-modal="true"]')];
    try{nodes.push(...document.querySelectorAll(':popover-open'));}catch{}
    return nodes.filter(node=>!element.contains(node)&&!node.contains(element)&&visible(node));
  }
  function interactionTargets() {
    const focused=document.activeElement,targets=popups(),states=currentFrames();
    if(editing(focused)&&!element.contains(focused))targets.push(focused);
    for(const [node,editing] of states)if(editing)targets.push(node);
    if(focused?.tagName==='IFRAME'&&frameAvailable(focused)&&!states.has(focused)&&bridgedEditing!==false)targets.push(focused);
    return targets;
  }
  function readBridge(detail) {
    if(typeof detail?.editing!=='boolean')return;
    // The host attaches a local, validated iframe reference. It is never part
    // of postMessage data. Keeping state per frame prevents one idle preview
    // from clearing a different preview's still-open menu.
    const source=detail.frame??(document.activeElement?.tagName==='IFRAME'?document.activeElement:null);
    if(source?.tagName==='IFRAME'&&source.ownerDocument===document){
      if(frameAvailable(source))frameStates.set(source,detail.editing);
      else frameStates.delete(source);
      bridgedEditing=null;
    }else if(!detail.frame)bridgedEditing=detail.editing;
  }
  function clearBridge() {bridgedEditing=null;frameStates.clear();}
  const motionReduced=()=>Boolean(reduced?.matches||element.closest('[data-motion="reduce"]'));
  const available=()=>Boolean(fine?.matches&&view.innerWidth>900&&view.innerHeight>600&&!motionReduced());
  const outsideModal=()=>{
    // Gallery cards are nonmodal open dialogs. Only a top-layer dialog (or
    // the host's explicit inspector fallback) should suspend the companion.
    let modals=[];
    try{modals=[...document.querySelectorAll('dialog:modal')];}catch{}
    modals.push(...document.querySelectorAll('dialog[open][data-inspecting="true"],#pg-inspector[open]'));
    return modals.some(dialog=>!dialog.contains(element));
  };
  const blocked=()=>Boolean(isBlocked()||!element.isConnected||element.closest('[hidden],[inert],dialog:not([open])')||
    document.visibilityState==='hidden'||document.documentElement.classList.contains('pg-keyboard-open')||
    (view.visualViewport&&Math.abs(view.visualViewport.scale-1)>.01)||bridgedEditing===true||interactionTargets().length||
    (keyboardMode&&element.contains(document.activeElement))||
    outsideModal());
  function notify() {
    const state={enabled:preference,available:available(),active,obscured:element.dataset.pipObscured==='true'};
    const next=JSON.stringify(state);
    if(next!==stamp){stamp=next;element.dataset.pipFollowAvailable=String(state.available);onChange(state);}
  }
  function stop() {if(frame)view.cancelAnimationFrame(frame);frame=0;last=0;elapsed=0;vx=0;vy=0;}
  function paint() {
    element.style.setProperty('--pip-follow-x',x.toFixed(3)+'px');
    element.style.setProperty('--pip-follow-y',y.toFixed(3)+'px');
  }
  function clearAvoidance() {
    delete element.dataset.pipAvoiding;delete element.dataset.pipObscured;
    element.style.removeProperty('--pip-dock-x');element.style.removeProperty('--pip-dock-y');
  }
  function avoidInteraction() {
    clearAvoidance();
    if(!element.isConnected||element.contains(document.activeElement))return;
    const protectedRects=interactionTargets().map(node=>node.getBoundingClientRect()).filter(rect=>rect.width&&rect.height);
    if(!protectedRects.length)return;
    const expanded=element.dataset.expanded==='true';
    let rect=(expanded?element:element.querySelector('.pg-companion-dock')||control).getBoundingClientRect();
    if(!rect.width||!rect.height)rect=control.getBoundingClientRect();
    if(!rect.width||!rect.height)return;
    const overlaps=(left,top)=>protectedRects.some(area=>left<area.right+12&&left+rect.width>area.left-12&&top<area.bottom+12&&top+rect.height>area.top-12);
    if(!overlaps(rect.left,rect.top))return;
    const viewport=view.visualViewport,left=(viewport?.offsetLeft||0)+16,top=(viewport?.offsetTop||0)+16;
    const right=left+(viewport?.width||view.innerWidth)-32-rect.width,bottom=top+(viewport?.height||view.innerHeight)-32-rect.height;
    const places=[[right,bottom],[left,bottom],[right,top],[left,top]].filter(([x,y])=>x>=left&&y>=top&&!overlaps(x,y));
    places.sort((a,b)=>Math.hypot(a[0]-rect.left,a[1]-rect.top)-Math.hypot(b[0]-rect.left,b[1]-rect.top));
    if(!places.length){element.dataset.pipObscured='true';return;}
    element.dataset.pipAvoiding='true';
    element.style.setProperty('--pip-dock-x',(places[0][0]-rect.left)+'px');
    element.style.setProperty('--pip-dock-y',(places[0][1]-rect.top)+'px');
  }
  function dock() {
    stop();active=false;held=false;x=0;y=0;targetX=0;targetY=0;
    delete element.dataset.pipFollow;delete element.dataset.pipFollowHeld;
    element.style.removeProperty('--pip-follow-x');element.style.removeProperty('--pip-follow-y');
    avoidInteraction();
    notify();
  }
  function refresh() {if(disposed)return;if(!preference||!available()||blocked())dock();else{clearAvoidance();notify();}}
  function measure() {
    // The avatar stays right-aligned when its caption is hidden. Subtract the
    // current translation so later pointer events do not accumulate offsets.
    const rect=control.getBoundingClientRect();
    base={left:rect.left-x,top:rect.top-y,width:rect.width||52,height:rect.height||52};
    const viewport=view.visualViewport;
    const left=viewport?.offsetLeft||0,top=viewport?.offsetTop||0;
    const width=viewport?.width||view.innerWidth,height=viewport?.height||view.innerHeight;
    bounds={left:left+16,top:top+16,right:left+width-16,bottom:top+height-16};
  }
  const clamp=(value,min,max)=>Math.min(Math.max(value,min),Math.max(min,max));
  function step(now) {
    frame=0;
    if(disposed||!active)return;
    if(!preference||!available()||blocked()){dock();return;}
    const dt=Math.min(last?Math.max((now-last)/1000,.001):1/60,.032);
    last=now;elapsed+=dt;
    // Small integration steps keep the physical spring stable after a delayed
    // frame. The damping ratio is intentionally near-critical: no long bounce.
    const steps=Math.ceil(dt/.004),h=dt/steps;
    for(let i=0;i<steps;i++){
      vx+=((targetX-x)*250-vx*31)*h;vy+=((targetY-y)*250-vy*31)*h;
      x+=vx*h;y+=vy*h;
    }
    x=clamp(x,bounds.left-base.left,bounds.right-base.width-base.left);
    y=clamp(y,bounds.top-base.top,bounds.bottom-base.height-base.top);
    if((Math.abs(targetX-x)<.15&&Math.abs(targetY-y)<.15&&Math.abs(vx)<.3&&Math.abs(vy)<.3)||elapsed>3){
      x=targetX;y=targetY;paint();stop();return;
    }
    paint();frame=view.requestAnimationFrame(step);
  }
  function hold() {
    if(!active)return;
    stop();held=true;targetX=x;targetY=y;element.dataset.pipFollowHeld='true';
  }
  function pointer(event) {
    if(disposed)return;
    // Pointer type is required: synthesized mouse events after a touch must not
    // turn a tablet tap into a chasing avatar.
    if(event.pointerType!=='mouse'){dock();return;}
    if(!element.contains(document.activeElement))keyboardMode=false;
    if(!preference||!available()||blocked()){dock();return;}
    if(event.buttons){if(held||element.contains(event.target))hold();else dock();return;}
    const px=Number(event.clientX),py=Number(event.clientY);
    if(!Number.isFinite(px)||!Number.isFinite(py))return;
    const rect=control.getBoundingClientRect(),reach=held?28:16;
    const near=px>=rect.left-reach&&px<=rect.right+reach&&py>=rect.top-reach&&py<=rect.bottom+reach;
    const pageControl=event.target?.closest?.('button,a[href],input,select,textarea,summary,[contenteditable]:not([contenteditable="false"]),[role="button"],[role="link"],[role="slider"],[role="option"],[role="tab"]');
    if(near&&(event.fromFrame||(pageControl&&!element.contains(pageControl)))){dock();return;}
    // Stop before the pointer reaches the control. Its hit target becomes
    // interactive only while held, so a moving Pip cannot steal a page click.
    if(near||element.contains(event.target)){hold();return;}
    if(!active){clearAvoidance();measure();active=true;element.dataset.pipFollow='true';notify();}
    else measure();
    held=false;delete element.dataset.pipFollowHeld;
    // Place the complete avatar beside the pointer, switching sides near an
    // edge instead of clamping it onto the pointer itself.
    const offset=34;
    const preferredX=px+offset+base.width<=bounds.right?px+offset:px-offset-base.width;
    const preferredY=py+offset+base.height<=bounds.bottom?py+offset:py-offset-base.height;
    targetX=clamp(preferredX,bounds.left,bounds.right-base.width)-base.left;
    targetY=clamp(preferredY,bounds.top,bounds.bottom-base.height)-base.top;
    elapsed=0;
    if(!frame){last=0;frame=view.requestAnimationFrame(step);}
  }
  const mediaRefresh=()=>refresh();
  for(const query of [fine,reduced]){
    if(query?.addEventListener)query.addEventListener('change',mediaRefresh);
    else query?.addListener?.(mediaRefresh);
  }
  on(document,'pointermove',pointer,{passive:true});
  // The parent validates known iframe sources before forwarding these local
  // events. Coordinates and a local interaction blocker are enough; never field data.
  on(document,'retouch:pip-pointer',event=>{
    const detail=event.detail;
    if(detail?.pointerType!=='mouse'||!Number.isFinite(detail.clientX)||!Number.isFinite(detail.clientY))return;
    readBridge(detail);
    pointer({clientX:detail.clientX,clientY:detail.clientY,pointerType:'mouse',buttons:Number(detail.buttons)||0,target:null,fromFrame:true});
  },{capture:true});
  on(document,'retouch:pip-editing',event=>{if(typeof event.detail?.editing==='boolean'){readBridge(event.detail);refresh();}},{capture:true});
  on(document,'pointerdown',event=>{
    keyboardMode=false;
    if(event.pointerType!=='mouse'||!element.contains(event.target))dock();
    else hold();
  },{passive:true});
  on(document,'pointerover',event=>{if(element.contains(event.target))hold();},{passive:true});
  on(document,'pointerout',event=>{if(!event.relatedTarget)dock();},{passive:true});
  on(document,'pointercancel',dock,{passive:true});
  on(document,'keydown',event=>{if(event.key==='Tab'||event.key==='Escape'||event.key.startsWith('Arrow')){keyboardMode=true;dock();}});
  on(document,'focusin',event=>{if(event.target?.tagName!=='IFRAME')clearBridge();if(editing(event.target)||!element.contains(event.target))refresh();else if(keyboardMode)dock();else hold();});
  on(document,'focusout',()=>view.queueMicrotask(refresh));
  on(document,'visibilitychange',refresh);
  on(document,'toggle',refresh,{capture:true});
  on(document,'scroll',refresh,{capture:true,passive:true});
  on(view,'resize',dock,{passive:true});on(view,'blur',()=>{clearBridge();dock();});on(view,'pagehide',()=>{clearBridge();dock();});
  on(view.visualViewport,'resize',dock,{passive:true});on(view.visualViewport,'scroll',dock,{passive:true});
  const observer=view.MutationObserver?new view.MutationObserver(records=>{
    if(records.some(record=>!element.contains(record.target)||record.target===element))refresh();
  }):null;
  observer?.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['data-motion','class','hidden','inert','open','aria-expanded','data-expanded','data-state']});
  function destroy() {
    if(disposed)return;dock();disposed=true;clearBridge();clearAvoidance();abort.abort();observer?.disconnect();
    for(const query of [fine,reduced]){
      if(query?.removeEventListener)query.removeEventListener('change',mediaRefresh);
      else query?.removeListener?.(mediaRefresh);
    }
    signal?.removeEventListener('abort',destroy);delete element.dataset.pipFollowAvailable;
  }
  signal?.addEventListener('abort',destroy,{once:true});refresh();
  return {setEnabled(value){preference=Boolean(value);refresh();},refresh,dock,pointer,destroy};
}
