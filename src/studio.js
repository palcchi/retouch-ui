import {icon,categories} from './icons.js';

const projects = [
  {id:'signal',title:'Signal / 01',kind:'Identity',subtitle:'An identity built from frequency and repetition.',art:'signal',mark:'Si'},
  {id:'terrain',title:'Terrain Notes',kind:'Editorial',subtitle:'A field guide to light, distance, and elevation.',art:'terrain',mark:'Tn'},
  {id:'orbit',title:'Orbit Assembly',kind:'Motion',subtitle:'A study in rhythm across three nested forms.',art:'orbit',mark:'Oa'},
  {id:'interval',title:'Interval Press',kind:'Editorial',subtitle:'A typographic system for a small independent press.',art:'interval',mark:'Ip'},
  {id:'phase',title:'Phase Shift',kind:'Identity',subtitle:'A mark that changes with its point of view.',art:'phase',mark:'Ps'}
];
const workflows = {
  foundations:['Type, color & spacing','Cycle Palette and watch the artwork change while labels and controls keep the same contrast.', 'semantic-colors','type-scale','surface-hierarchy'],
  layouts:['Same collection, two layouts','Switch from Canvas to Index. The selected work, search query, and edits carry over.', 'editorial-layout','master-detail','study-layout'],
  components:['One tool, one visible result','Use Frame or Rotate. The inspector and canvas show the same treatment immediately.', 'form-fields','tabs-segments','dialog-sheet'],
  motion:['Motion with continuity','Step through the collection or drag a canvas card. Selection lifts the same artwork toward you.', 'shared-element','drag-reorder','dock-magnification'],
  states:['Recovery in context','Search for a missing work and clear the filters. Apply a treatment and use Undo to recover the prior state.', 'search-states','optimistic-undo','async-states'],
  flows:['A full editing loop','Select a project, edit its title, save it, then return to Index to find the renamed work.', 'autosave-draft','onboarding-flow','kanban-board'],
  accessibility:['The same task by keyboard','Use Tab to reach a card, Enter to select it, and the Previous and Next controls to browse.', 'keyboard-focus','contrast-lab','reduced-motion'],
  quality:['Layout at different sizes','Resize until the canvas becomes a horizontal row. The inspector and actions remain available.', 'responsive-lab','visual-qa','accessible-charts'],
  practice:['Compare two ways to browse','Try locating a known title from the Index and discovering a new work on the Canvas.', 'heuristic-review','information-architecture','writing-metrics-lab'],
  apps:['Tools inside a real workspace','Use the artwork inspector, then compare the specialized tools in the Playground.', 'app-music','app-focus','app-notes'],
  studies:['Study the mechanism','Compare the canvas stack and the active detail to the individual dock, layout, and card studies.', 'study-stack','study-dock','study-layout']
};
const key='retouch.studio.v1';
const palettes=['Original','Ink','Cobalt'];
const allowedIds=new Set(projects.map(project=>project.id));
const text=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const art=project=>'<span class="studio-art" data-art="'+project.art+'" aria-hidden="true"><span>'+project.mark+'</span><i></i></span>';

export function studioLink(category) {
  return '#/studio'+(Object.hasOwn(workflows,category)?'?focus='+category:'');
}

export function mountStudio(home,{params=new URLSearchParams(),byId}={}) {
  const view=home.ownerDocument.defaultView;
  const abort=new view.AbortController(), signal=abort.signal;
  const $=s=>home.querySelector(s);
  const edits=new Map(), offsets=new Map();
  const session=view.history.state?.retouchStudio;
  try{
    const stored=JSON.parse(view.localStorage.getItem(key)||'{}');
    for(const project of projects){
      const item=stored?.[project.id];
      if(!item||typeof item.name!=='string'||!item.name.trim())continue;
      edits.set(project.id,{name:item.name.slice(0,52),frame:item.frame===true,rotation:[0,90,180,270].includes(item.rotation)?item.rotation:0,palette:palettes.includes(item.palette)?item.palette:'Original'});
    }
  }catch{}
  let mode=params.get('view')==='index'?'index':'canvas';
  let selected=allowedIds.has(params.get('work'))?params.get('work'):projects[0].id;
  let query=typeof session?.query==='string'?session.query:'';
  let kind=['Identity','Editorial','Motion'].includes(session?.kind)?session.kind:'';
  const category=params.get('focus'), workflow=Object.hasOwn(workflows,category)?workflows[category]:null;
  let undo, drag;
  let skipClick=false;
  const get=project=>edits.get(project.id)||{name:project.title,frame:false,rotation:0,palette:'Original'};

  home.innerHTML=`
    <section class="studio">
      <header class="studio-heading"><div><p class="studio-kicker">Retouch UI / Interactive collection</p><h1>Studio archive<span>.</span></h1></div>
      <p>Explore five works, change their treatment, and see the same work in two layouts.</p></header>
      <div class="studio-controls">
        <div class="studio-switch" role="group" aria-label="Collection view"><button data-view="canvas" type="button">Canvas</button><button data-view="index" type="button">Index</button></div>
        <label><span class="sr-only">Search the collection</span><input type="search" data-query placeholder="Search works"></label>
        <label><span class="sr-only">Work discipline</span><select data-discipline><option value="">All disciplines</option><option>Identity</option><option>Editorial</option><option>Motion</option></select></label>
        <span data-count aria-live="polite"></span>
      </div>
      <div class="studio-workspace">
        <div class="studio-viewport">
          <div class="studio-board" aria-label="Studio works">${projects.map((project,i)=>`<button type="button" class="studio-work" data-work="${project.id}" style="--sheet-order:${i}">${art(project)}<span class="studio-work-meta"><strong></strong><small>${project.kind}</small></span></button>`).join('')}</div>
          <div class="studio-empty" hidden><strong>No matching works</strong><button class="button" data-clear type="button">Clear filters</button></div>
        </div>
        <aside class="studio-detail" aria-label="Selected work">
          <div class="studio-detail-head"><p class="studio-kicker" data-detail-kind></p><div class="studio-arrows"><button data-step="-1" type="button" aria-label="Previous work">${icon('arrowleft')}</button><button data-step="1" type="button" aria-label="Next work">${icon('arrow')}</button></div></div>
          <div data-detail-content><div class="studio-detail-art"></div><h2 data-detail-name></h2><p data-summary></p></div>
          <div class="studio-dock" role="group" aria-label="Artwork treatment"><button data-tool="frame" type="button">${icon('grid')} Frame</button><button data-tool="rotation" type="button">${icon('refresh')} Rotate</button><button data-tool="palette" type="button">${icon('sparkles')} Palette</button></div>
          <form class="studio-edit"><label>Work title <input data-name required maxlength="52"></label><button class="button" type="submit">Save title</button></form>
          <button class="studio-undo" data-undo type="button" hidden>Undo change</button><p class="studio-status" role="status"></p>
        </aside>
      </div>
      ${workflow?`<section class="studio-lesson"><div><p class="studio-kicker">${categories.find(item=>item.id===category)?.title||''}</p><h2>${workflow[0]}</h2><p>${workflow[1]}</p></div><div>${workflow.slice(2).map(id=>`<a href="#/example/${id}?tab=guide">${text(byId.get(id).title)} ${icon('arrow')}</a>`).join('')}</div></section>`:''}
      <nav class="studio-paths" aria-label="Library categories">${categories.map(item=>`<a href="#/category/${item.id}">${item.title} ${icon('arrow')}</a>`).join('')}</nav>
    </section>`;

  const board=$('.studio-board');
  const cards=[...board.querySelectorAll('[data-work]')];
  const detail=$('.studio-detail');
  const input=$('[data-name]');
  $('[data-query]').value=query;
  $('[data-discipline]').value=kind;
  let shownId;
  const visible=()=>projects.filter(project=>(!kind||project.kind===kind)&&[get(project).name,project.kind,project.subtitle].join(' ').toLowerCase().includes(query.trim().toLowerCase()));

  function sync() {
    const route=new URLSearchParams();
    if(mode==='index')route.set('view',mode);
    route.set('work',selected);
    if(workflow)route.set('focus',category);
    view.history.replaceState({...view.history.state,retouchStudio:{query,kind}},'','#/studio?'+route);
  }
  function treatment(element,item) {
    element.dataset.palette=item.palette.toLowerCase();
    element.dataset.framed=String(item.frame);
    element.style.setProperty('--art-rotation',item.rotation+'deg');
  }
  function paint() {
    const list=visible();
    if(list.length&&!list.some(project=>project.id===selected))selected=list[0].id;
    const project=list.find(project=>project.id===selected);
    board.dataset.view=mode;
    home.querySelectorAll('[data-view]').forEach(button=>{if(button.tagName==='BUTTON')button.setAttribute('aria-pressed',String(button.dataset.view===mode));});
    cards.forEach((card,index)=>{
      const item=get(projects[index]), show=list.includes(projects[index]);
      card.hidden=!show;
      card.setAttribute('aria-pressed',String(card.dataset.work===selected));
      card.querySelector('strong').textContent=item.name;
      treatment(card.firstElementChild,item);
    });
    $('[data-count]').textContent=list.length+' / '+projects.length+' works';
    $('.studio-empty').hidden=!!list.length;
    detail.hidden=!project;
    if(!project){shownId=null;return;}
    const item=get(project);
    if(shownId!==project.id){
      $('.studio-detail-art').innerHTML=art(project);
      input.value=item.name;
      shownId=project.id;
    }
    treatment($('.studio-detail-art').firstElementChild,item);
    $('[data-detail-name]').textContent=item.name;
    $('[data-detail-kind]').textContent=project.kind;
    $('[data-summary]').textContent=project.subtitle;
    $('[data-tool="frame"]').setAttribute('aria-pressed',String(item.frame));
    $('[data-tool="palette"]').setAttribute('aria-label','Cycle palette. Current: '+item.palette);
    $('[data-undo]').hidden=!undo;
    home.querySelectorAll('[data-step]').forEach(button=>button.disabled=list.length<2);
  }
  function persist(message) {
    try{view.localStorage.setItem(key,JSON.stringify(Object.fromEntries(edits)));}
    catch{message+=' Changes apply to this visit only.';}
    $('.studio-status').textContent=message;
  }
  function commit(changes,message) {
    const project=projects.find(item=>item.id===selected);
    undo={id:selected,previous:edits.get(selected)};
    edits.set(selected,{...get(project),...changes});
    paint();sync();persist(message);
  }

  home.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button)return;
    if(button.dataset.view){mode=button.dataset.view;paint();sync();}
    else if(button.dataset.work){
      if(skipClick&&event.detail){skipClick=false;return;}
      selected=button.dataset.work;paint();sync();
    }else if(button.dataset.step){
      const list=visible(), index=list.findIndex(project=>project.id===selected);
      selected=list[(index+Number(button.dataset.step)+list.length)%list.length].id;
      paint();sync();$('.studio-status').textContent=$('[data-detail-name]').textContent+' selected.';
    }else if(button.dataset.tool){
      const item=get(projects.find(project=>project.id===selected));
      if(button.dataset.tool==='frame')commit({frame:!item.frame},item.frame?'Frame removed.':'Frame applied.');
      if(button.dataset.tool==='rotation')commit({rotation:(item.rotation+90)%360},'Artwork rotated clockwise.');
      if(button.dataset.tool==='palette'){
        const palette=palettes[(palettes.indexOf(item.palette)+1)%palettes.length];
        commit({palette},palette+' palette applied.');
      }
    }else if(button.hasAttribute('data-undo')&&undo){
      if(undo.previous)edits.set(undo.id,undo.previous);else edits.delete(undo.id);
      undo=null;shownId=null;paint();sync();persist('Change undone.');input.focus();
    }else if(button.hasAttribute('data-clear')){
      query='';kind='';$('[data-query]').value='';$('[data-discipline]').value='';paint();sync();$('[data-query]').focus();
    }
  },{signal});
  $('[data-query]').addEventListener('input',event=>{query=event.target.value;paint();sync();},{signal});
  $('[data-discipline]').addEventListener('change',event=>{kind=event.target.value;paint();sync();},{signal});
  $('.studio-edit').addEventListener('submit',event=>{
    event.preventDefault();
    const name=input.value.trim();
    if(!name){input.setCustomValidity('Enter a work title.');input.reportValidity();return;}
    if(query&&!name.toLowerCase().includes(query.toLowerCase())){query='';$('[data-query]').value='';}
    input.value=name;
    commit({name},'Title saved.');
  },{signal});
  input.addEventListener('input',()=>input.setCustomValidity(''),{signal});
  board.addEventListener('pointerdown',event=>{
    const card=event.target.closest('[data-work]');
    skipClick=false;
    if(!card||mode!=='canvas'||event.button!==0||event.pointerType==='touch'||!view.matchMedia('(min-width: 940px)').matches)return;
    const position=offsets.get(card)||{x:0,y:0};
    drag={card,id:event.pointerId,x:event.clientX,y:event.clientY,position,next:position,moved:false};
  },{signal});
  board.addEventListener('pointermove',event=>{
    if(!drag||drag.id!==event.pointerId)return;
    const x=event.clientX-drag.x,y=event.clientY-drag.y;
    if(!drag.moved&&Math.hypot(x,y)<7)return;
    if(!drag.moved){drag.moved=true;drag.card.setPointerCapture(event.pointerId);drag.card.dataset.dragging='';}
    const limit=(value,cap)=>Math.min(cap,Math.max(-cap,value));
    drag.next={x:limit(drag.position.x+x,70),y:limit(drag.position.y+y,42)};
    drag.card.style.setProperty('--drag-x',drag.next.x+'px');drag.card.style.setProperty('--drag-y',drag.next.y+'px');
  },{signal});
  function finish(event) {
    if(!drag||drag.id!==event.pointerId)return;
    skipClick=event.type==='pointerup'&&drag.moved;
    const position=skipClick?drag.next:drag.position;
    offsets.set(drag.card,position);
    drag.card.style.setProperty('--drag-x',position.x+'px');drag.card.style.setProperty('--drag-y',position.y+'px');
    delete drag.card.dataset.dragging;drag=null;
  }
  view.addEventListener('pointerup',finish,{signal});
  view.addEventListener('pointercancel',finish,{signal});
  paint();sync();
  return ()=>abort.abort();
}
