import {pipMarkup} from './playground-mascot.js';

export const COURSE_GUIDE_STORAGE_KEY='retouch.course.guide.v1';
const seenByDocument=new WeakMap();
let guideSequence=0;

function memoryFor(document) {
  if(!seenByDocument.has(document))seenByDocument.set(document,new Set());
  return seenByDocument.get(document);
}
function readSeen(storage) {
  try {
    const record=JSON.parse(storage?.getItem(COURSE_GUIDE_STORAGE_KEY)||'null');
    if(record?.version!==1 || !Array.isArray(record.seen))return [];
    return record.seen.filter(id=>typeof id==='string' && id.length>0 && id.length<=200).slice(-100);
  } catch {return [];}
}
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));

/** An authored orientation. Guide progress never changes an exercise result. */
export function mountCourseGuide(host,{guideId,steps,storage,onOpen,prepareStep,onClose,returnFocus}={}) {
  const document=host?.ownerDocument,view=document?.defaultView;
  if(!view)throw new TypeError('A course guide host is required.');
  const id=String(guideId??'').trim();
  if(!id || id.length>200)throw new TypeError('A stable course guide ID is required.');
  const sequence=Array.isArray(steps)?steps.filter(step=>step && typeof step==='object').map((step,index)=>({
    ...step,id:String(step.id??'step-'+index),title:String(step.title??''),body:typeof step.body==='function'?step.body:String(step.body??'')
  })):[];
  if(!sequence.length)throw new TypeError('A course guide needs at least one step.');
  if(storage===undefined){try{storage=view.localStorage;}catch{storage=null;}}
  const memory=memoryFor(document),abort=new view.AbortController();
  const prefix='course-guide-'+(++guideSequence);
  let active=false,disposed=false,index=0,frame=0,opener=null,observedTarget=null;

  function element(tag,className,text) {
    const node=document.createElement(tag);
    if(className)node.className=className;
    if(text!==undefined)node.textContent=text;
    return node;
  }
  function button(className,text) {const node=element('button',className,text);node.type='button';return node;}
  function on(node,type,listener,options={}) {node?.addEventListener(type,listener,{...options,signal:abort.signal});}
  const dialog=element('dialog','course-guide');dialog.dataset.courseGuide=id;
  dialog.setAttribute('aria-modal','true');
  const ring=element('div','course-guide-ring');ring.hidden=true;ring.setAttribute('aria-hidden','true');
  const coach=element('div','course-guide-coach');
  const header=element('div','course-guide-head');
  const identity=element('div','course-guide-identity');
  identity.innerHTML=pipMarkup({className:'course-guide-pip'});
  identity.append(element('span','','Pip · your instructor'));
  const skip=button('course-guide-skip','Skip guide');skip.dataset.guideAction='skip';
  header.append(identity,skip);
  const copy=element('div','course-guide-copy');
  const position=element('p','course-guide-position');position.id=prefix+'-position';
  const heading=element('h2','course-guide-title');heading.id=prefix+'-title';heading.tabIndex=-1;heading.autofocus=true;
  const body=element('p','course-guide-body');body.id=prefix+'-body';
  heading.setAttribute('aria-describedby',position.id+' '+body.id);
  dialog.setAttribute('aria-labelledby',heading.id);dialog.setAttribute('aria-describedby',body.id);
  copy.append(position,heading,body);
  const actions=element('div','course-guide-actions');
  const back=button('course-guide-back','Back');back.dataset.guideAction='back';
  const next=button('course-guide-next','Next');next.dataset.guideAction='next';
  actions.append(back,next);coach.append(header,copy,actions);dialog.append(ring,coach);host.append(dialog);

  const resizeObserver=typeof view.ResizeObserver==='function'?new view.ResizeObserver(()=>queueLayout()):null;
  resizeObserver?.observe(host);resizeObserver?.observe(coach);

  function resolveTarget() {
    let target;
    try{target=typeof sequence[index].target==='function'?sequence[index].target():sequence[index].target;}catch{return null;}
    return target?.ownerDocument===document && target.isConnected && typeof target.getBoundingClientRect==='function'?target:null;
  }
  function visibleArea() {
    const viewport=view.visualViewport;
    const left=viewport?.offsetLeft||0,top=viewport?.offsetTop||0;
    const width=viewport?.width||view.innerWidth||document.documentElement.clientWidth;
    const height=viewport?.height||view.innerHeight||document.documentElement.clientHeight;
    const area={left,top,right:left+width,bottom:top+height};
    const bounds=host.getBoundingClientRect();
    if(bounds.width>0 && bounds.height>0){
      const intersection={left:Math.max(area.left,bounds.left),top:Math.max(area.top,bounds.top),right:Math.min(area.right,bounds.left+bounds.width),bottom:Math.min(area.bottom,bounds.top+bounds.height)};
      if(intersection.right-intersection.left>=160 && intersection.bottom-intersection.top>=160)return intersection;
    }
    return area;
  }
  function visibleTarget(target,area) {
    if(!target || target.closest('[hidden],dialog:not([open])'))return null;
    const rect=target.getBoundingClientRect();
    if(rect.width<=0 || rect.height<=0)return null;
    let bounds={left:Math.max(rect.left,area.left),top:Math.max(rect.top,area.top),right:Math.min(rect.left+rect.width,area.right),bottom:Math.min(rect.top+rect.height,area.bottom)};
    for(let node=target;node;node=node.parentElement){
      const style=view.getComputedStyle(node);
      if(style.display==='none' || ['hidden','collapse'].includes(style.visibility))return null;
      // display:contents contributes no clipping box, even if an older layout
      // leaves overflow styles on that same element.
      // Root overflow is represented by the visible viewport above. A fixed
      // lesson can leave body/html with no in-flow height at all.
      if(node===target || node===document.body || node===document.documentElement || style.display==='contents')continue;
      const clipsX=/(auto|scroll|hidden|clip)/.test(style.overflowX||style.overflow);
      const clipsY=/(auto|scroll|hidden|clip)/.test(style.overflowY||style.overflow);
      if(clipsX || clipsY){
        const box=node.getBoundingClientRect();
        if(clipsX){bounds.left=Math.max(bounds.left,box.left);bounds.right=Math.min(bounds.right,box.left+box.width);}
        if(clipsY){bounds.top=Math.max(bounds.top,box.top);bounds.bottom=Math.min(bounds.bottom,box.top+box.height);}
      }
    }
    return bounds.right-bounds.left>=4 && bounds.bottom-bounds.top>=4?bounds:null;
  }
  function setPixels(node,name,value) {
    const next=Math.round(value*100)/100+'px';
    if(node.style[name]!==next)node.style[name]=next;
  }
  function layout() {
    if(!active || disposed)return;
    const area=visibleArea(),margin=12,gap=12;
    const width=Math.max(0,Math.min(380,area.right-area.left-margin*2));
    const maxHeight=Math.max(0,area.bottom-area.top-margin*2);
    setPixels(coach,'width',width);setPixels(coach,'maxHeight',maxHeight);
    const target=resolveTarget();
    if(target!==observedTarget){
      if(observedTarget)resizeObserver?.unobserve(observedTarget);
      observedTarget=target;if(target)resizeObserver?.observe(target);
    }
    const bounds=visibleTarget(target,area);
    ring.hidden=!bounds;
    let ringBox;
    if(bounds){
      ringBox={left:Math.max(area.left+4,bounds.left-5),top:Math.max(area.top+4,bounds.top-5),right:Math.min(area.right-4,bounds.right+5),bottom:Math.min(area.bottom-4,bounds.bottom+5)};
      setPixels(ring,'left',ringBox.left);setPixels(ring,'top',ringBox.top);
      setPixels(ring,'width',ringBox.right-ringBox.left);setPixels(ring,'height',ringBox.bottom-ringBox.top);
    }
    let height=Math.min(maxHeight,coach.getBoundingClientRect().height);
    const centered=()=>area.top+(area.bottom-area.top-height)/2;
    let top=centered();
    if(ringBox){
      const below=area.bottom-margin-ringBox.bottom-gap,above=ringBox.top-gap-area.top-margin;
      if(below>=height)top=ringBox.bottom+gap;
      else if(above>=height)top=ringBox.top-gap-height;
      else if(Math.max(above,below)>=200){
        setPixels(coach,'maxHeight',Math.max(above,below));
        height=Math.min(Math.max(above,below),coach.getBoundingClientRect().height);
        top=above>below?ringBox.top-gap-height:ringBox.bottom+gap;
      }
    }
    const centerX=bounds?(bounds.left+bounds.right)/2:(area.left+area.right)/2;
    setPixels(coach,'left',clamp(centerX-width/2,area.left+margin,Math.max(area.left+margin,area.right-margin-width)));
    setPixels(coach,'top',clamp(top,area.top+margin,Math.max(area.top+margin,area.bottom-margin-height)));
  }
  function queueLayout() {
    if(!active || disposed || frame)return;
    if(typeof view.requestAnimationFrame!=='function'){layout();return;}
    frame=view.requestAnimationFrame(()=>{frame=0;layout();});
  }
  function stopLayout() {if(frame)view.cancelAnimationFrame?.(frame);frame=0;}
  function renderText() {
    const step=sequence[index];
    dialog.dataset.guideStep=step.id;
    position.textContent='Step '+(index+1)+' of '+sequence.length;
    heading.textContent=step.title;body.textContent=String(typeof step.body==='function'?step.body():step.body);
    back.disabled=index===0;
    next.textContent=index===sequence.length-1?'Start designing':'Next';
    copy.scrollTop=0;
  }
  function showStep(nextIndex) {
    if(!active || disposed)return;
    index=clamp(nextIndex,0,sequence.length-1);renderText();
    prepareStep?.(sequence[index],index);
    if(!active || disposed)return;
    layout();heading.focus({preventScroll:true});queueLayout();
  }
  function canFocus(node) {
    if(!node?.isConnected || typeof node.focus!=='function' || node.disabled || node.closest('[hidden],[inert],[aria-hidden="true"],dialog:not([open])'))return false;
    for(let current=node;current;current=current.parentElement){
      const style=view.getComputedStyle(current);
      if(style.display==='none' || ['hidden','collapse'].includes(style.visibility))return false;
    }
    return true;
  }
  function finish(reason,{restore=true}={}) {
    if(!active)return;
    const detail={reason,stepId:sequence[index].id};
    active=false;stopLayout();ring.hidden=true;
    if(dialog.open)dialog.close();
    try{onClose?.(detail);}finally{
      if(restore && !disposed){
        let target;
        try{target=typeof returnFocus==='function'?returnFocus(detail):returnFocus;}catch{target=null;}
        if(!canFocus(target))target=opener;
        if(canFocus(target))target.focus({preventScroll:true});
      }
      opener=null;
    }
  }
  function start({replay=false}={}) {
    if(disposed || active)return false;
    if(!replay && (memory.has(id) || readSeen(storage).includes(id)))return false;
    opener=document.activeElement;index=0;renderText();
    try{dialog.showModal();}catch{opener=null;return false;}
    if(!dialog.open){opener=null;return false;}
    active=true;
    try{
      onOpen?.();showStep(0);
      if(!active || disposed)return false;
      memory.add(id);
      const seen=[...new Set([...readSeen(storage),...memory])].slice(-100);
      try{storage?.setItem(COURSE_GUIDE_STORAGE_KEY,JSON.stringify({version:1,seen}));}catch{ /* Session memory still prevents repeated automatic guides. */ }
      return true;
    }catch(error){finish('close');throw error;}
  }
  on(skip,'click',()=>finish('skip'));
  on(back,'click',()=>{if(active && index>0)showStep(index-1);});
  on(next,'click',()=>{if(active){if(index===sequence.length-1)finish('finish');else showStep(index+1);}});
  on(dialog,'cancel',event=>{event.preventDefault();event.stopPropagation();finish('escape');});
  on(dialog,'close',()=>{if(!dialog.open)finish('close');});
  on(dialog,'keydown',event=>{
    if(!active)return;
    if(event.key==='Escape'){event.preventDefault();event.stopPropagation();finish('escape');return;}
    if(event.key!=='Tab')return;
    const first=skip,last=next;
    if(event.shiftKey && document.activeElement===first){event.preventDefault();last.focus({preventScroll:true});}
    else if(!event.shiftKey && document.activeElement===last){event.preventDefault();first.focus({preventScroll:true});}
  });
  on(view,'resize',queueLayout);
  on(document,'scroll',queueLayout,{capture:true,passive:true});
  on(view.visualViewport,'resize',queueLayout);on(view.visualViewport,'scroll',queueLayout);

  return {
    start,
    close(){finish('close');},
    get active(){return active;},
    destroy(){
      if(disposed)return;
      disposed=true;active=false;stopLayout();abort.abort();resizeObserver?.disconnect();
      if(dialog.open)dialog.close();dialog.remove();opener=null;observedTarget=null;
    }
  };
}
