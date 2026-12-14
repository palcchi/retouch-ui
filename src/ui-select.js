let selectSequence=0;

/** A select-only combobox for small interface settings. The native value is retained. */
export function enhanceSelect(select,{label,signal}={}) {
  if(!select||select.dataset.enhanced==='true')return {destroy(){}};
  const document=select.ownerDocument,view=document.defaultView,abort=new view.AbortController();
  const id='rt-select-'+(++selectSequence),wrapper=document.createElement('span');
  wrapper.className='rt-select';
  const button=document.createElement('button');button.type='button';button.className='rt-select-trigger';
  button.setAttribute('role','combobox');button.setAttribute('aria-haspopup','listbox');button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls',id);
  const name=label||select.getAttribute('aria-label')||select.labels?.[0]?.textContent?.trim()||'Choose an option';
  button.setAttribute('aria-label',name);button.disabled=select.disabled;
  const value=document.createElement('span'),arrow=document.createElement('span');arrow.className='rt-select-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='⌄';button.append(value,arrow);
  const list=document.createElement('span');list.className='rt-select-list';list.id=id;list.setAttribute('role','listbox');list.setAttribute('aria-label',name);list.hidden=true;
  wrapper.append(button,list);select.before(wrapper);wrapper.append(select);select.hidden=true;select.dataset.enhanced='true';
  let opened=false,active=select.selectedIndex,buffer='',typeTimer=0,positionFrame=0,disposed=false;
  const requestFrame=view.requestAnimationFrame?.bind(view)||(callback=>view.setTimeout(callback,16));
  const cancelFrame=view.cancelAnimationFrame?.bind(view)||view.clearTimeout.bind(view);
  const options=()=>Array.from(select.options);
  const usable=()=>options().map((o,i)=>!o.disabled?i:-1).filter(i=>i>=0);
  const on=(target,type,fn,options={})=>target.addEventListener(type,fn,{...options,signal:abort.signal});
  function paint(){
    value.textContent=options()[select.selectedIndex]?.label||'Choose an option';
    Array.from(list.children).forEach((option,i)=>{option.setAttribute('aria-selected',String(i===select.selectedIndex));option.classList.toggle('is-active',i===active);});
    if(opened&&active>=0)button.setAttribute('aria-activedescendant',id+'-'+active);else button.removeAttribute('aria-activedescendant');
  }
  function close(){opened=false;cancelFrame(positionFrame);positionFrame=0;list.hidden=true;button.setAttribute('aria-expanded','false');wrapper.classList.remove('is-open');paint();}
  function popupBounds(){
    const viewport=view.visualViewport,left=viewport?.offsetLeft||0,top=viewport?.offsetTop||0;
    const bounds={left,top,right:left+(viewport?.width||view.innerWidth),bottom:top+(viewport?.height||view.innerHeight)};
    for(let node=wrapper.parentElement;node;node=node.parentElement){
      const style=view.getComputedStyle(node),rect=node.getBoundingClientRect();
      const clipX=/(auto|scroll|hidden|clip|overlay)/.test(style.overflowX||style.overflow),clipY=/(auto|scroll|hidden|clip|overlay)/.test(style.overflowY||style.overflow);
      const insideLeft=rect.left+node.clientLeft,insideTop=rect.top+node.clientTop;
      if(clipX){bounds.left=Math.max(bounds.left,insideLeft);bounds.right=Math.min(bounds.right,insideLeft+(node.clientWidth||rect.width));}
      if(clipY){bounds.top=Math.max(bounds.top,insideTop);bounds.bottom=Math.min(bounds.bottom,insideTop+(node.clientHeight||rect.height));}
      // A promoted dialog is no longer clipped by its gallery ancestors.
      if(node.tagName==='DIALOG'&&node.open)break;
    }
    return bounds;
  }
  function position(){
    positionFrame=0;if(!opened||disposed)return;
    const rect=button.getBoundingClientRect(),bounds=popupBounds(),gap=6,padding=8;
    if(bounds.right<=bounds.left||bounds.bottom<=bounds.top||rect.bottom<=bounds.top||rect.top>=bounds.bottom||rect.right<=bounds.left||rect.left>=bounds.right){close();return;}
    const availableWidth=Math.max(0,bounds.right-bounds.left-padding*2),below=Math.max(0,bounds.bottom-padding-rect.bottom-gap),above=Math.max(0,rect.top-gap-bounds.top-padding);
    const wanted=Math.min(260,list.scrollHeight||260),up=below<wanted&&above>below,space=up?above:below;
    if(!availableWidth||!space){close();return;}
    Object.assign(list.style,{position:'fixed',right:'auto',bottom:'auto',minWidth:Math.min(rect.width,availableWidth)+'px',maxWidth:availableWidth+'px',maxHeight:Math.min(260,space)+'px'});
    wrapper.classList.toggle('opens-up',up);
    const measured=list.getBoundingClientRect(),width=Math.min(availableWidth,Math.max(rect.width,measured.width||rect.width)),height=Math.min(space,260,measured.height||list.scrollHeight||space);
    list.style.left=Math.max(bounds.left+padding,Math.min(rect.right-width,bounds.right-padding-width))+'px';
    list.style.top=(up?rect.top-gap-height:rect.bottom+gap)+'px';
  }
  function schedulePosition(){if(opened&&!disposed&&!positionFrame)positionFrame=requestFrame(position);}
  function open(){if(button.disabled||!usable().length)return;opened=true;active=usable().includes(select.selectedIndex)?select.selectedIndex:usable()[0];list.hidden=false;button.setAttribute('aria-expanded','true');wrapper.classList.add('is-open');paint();position();}
  function move(index){active=index;paint();list.children[active]?.scrollIntoView?.({block:'nearest'});}
  function commit(index){if(index<0||options()[index]?.disabled)return;const changed=select.selectedIndex!==index;select.selectedIndex=index;active=index;close();if(changed){select.dispatchEvent(new view.Event('input',{bubbles:true}));select.dispatchEvent(new view.Event('change',{bubbles:true}));}}
  options().forEach((option,i)=>{
    const item=document.createElement('button');item.type='button';item.tabIndex=-1;
    item.className='rt-select-option';item.id=id+'-'+i;
    item.setAttribute('role','option');item.setAttribute('aria-disabled',String(option.disabled));
    item.textContent=option.label;
    // Preserve combobox focus on mouse press. WebKit needs the touch
    // pointer's default behavior to synthesize the option's click.
    on(item,'pointerdown',event=>{if(event.pointerType!=='touch')event.preventDefault();});
    on(item,'click',()=>{commit(i);if(button.isConnected)button.focus({preventScroll:true});});
    list.append(item);
  });
  on(button,'click',()=>opened?close():open());
  on(button,'keydown',event=>{
    const keys=usable();if(!keys.length)return;
    if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){event.preventDefault();if(!opened){open();if(event.key==='ArrowDown'||event.key==='ArrowUp')return;}const p=Math.max(0,keys.indexOf(active));move(event.key==='Home'?keys[0]:event.key==='End'?keys.at(-1):keys[Math.max(0,Math.min(keys.length-1,p+(event.key==='ArrowDown'?1:-1)))]);}
    else if(event.key==='Enter'||event.key===' '&&!buffer){event.preventDefault();opened?commit(active):open();}
    else if(event.key==='Escape'&&opened){event.preventDefault();event.stopPropagation();close();}
    else if(event.key==='Tab'&&opened)commit(active);
    else if(event.key.length===1&&!event.metaKey&&!event.ctrlKey&&!event.altKey){event.preventDefault();buffer+=event.key.toLocaleLowerCase();view.clearTimeout(typeTimer);typeTimer=view.setTimeout(()=>{buffer='';},550);const match=keys.find(i=>options()[i].label.toLocaleLowerCase().startsWith(buffer));if(match!==undefined){if(opened)move(match);else commit(match);}}
  });
  on(document,'pointerdown',event=>{if(opened&&!wrapper.contains(event.target))close();});
  on(document,'focusin',event=>{if(opened&&!wrapper.contains(event.target))close();});
  on(document,'scroll',schedulePosition,{capture:true,passive:true});
  on(view,'resize',schedulePosition,{passive:true});
  if(view.visualViewport){on(view.visualViewport,'resize',schedulePosition,{passive:true});on(view.visualViewport,'scroll',schedulePosition,{passive:true});}
  on(select,'change',()=>{active=select.selectedIndex;paint();});
  function destroy(){if(disposed)return;disposed=true;view.clearTimeout(typeTimer);cancelFrame(positionFrame);positionFrame=0;abort.abort();signal?.removeEventListener('abort',destroy);wrapper.before(select);select.hidden=false;delete select.dataset.enhanced;wrapper.remove();}
  signal?.addEventListener('abort',destroy,{once:true});paint();
  return {button,close,refresh:paint,destroy};
}
