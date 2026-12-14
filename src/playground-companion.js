import {pipMarkup} from './playground-mascot.js';
import {pgIcon} from './playground-assets.js';
import {bindPipFollow} from './playground-follow.js';

/** Authored, contextual help. The same companion moves into the dialog's top layer. */
export function mountPipCompanion({home,dialog,signal,initialExpanded,onGuide=()=>{},onTour=()=>{}}) {
  const document=home.ownerDocument,view=document.defaultView;
  const abort=new view.AbortController();
  let disposed=false,inside=false,touring=false,collection='apps',demo=null,lesson={},tip=0,activeTab='preview';
  let expanded=initialExpanded??(view.innerWidth>700),userDismissed=false,follow=null,followEnabled=true;
  try{followEnabled=view.localStorage.getItem('retouch.pip.follow')!=='off';}catch{}
  const companion=document.createElement('aside');
  companion.className='pg-companion';companion.setAttribute('aria-label','Tips from Pip');
  companion.innerHTML='<div class="pg-chat-bubble" id="pg-pip-tip"><div class="pg-chat-heading"><span data-pip-topic>A LITTLE HELP FROM PIP</span><button type="button" class="pg-chat-close" data-pip-hide aria-label="Minimize Pip’s tip">'+pgIcon('x')+'</button></div><h3 data-pip-title></h3><p data-pip-message></p><div class="pg-chat-actions"><button type="button" data-pip-guide>Show me around '+pgIcon('arrow-up-right')+'</button><button type="button" data-pip-next>Next tip '+pgIcon('arrow-right')+'</button></div><div class="pg-chat-preferences" data-pip-follow-preference hidden><button type="button" class="pg-pip-follow-option" data-pip-follow-toggle aria-pressed="true" title="Pip follows your mouse while this tip is minimized."><span>Follow cursor</span><span data-pip-follow-value>On</span></button></div></div><div class="pg-companion-dock"><span class="pg-pip-caption" data-pip-caption>Pip is here to help</span><button type="button" class="pg-pip-toggle" data-pip-toggle aria-controls="pg-pip-tip" aria-expanded="false" aria-label="Show Pip’s tip">'+pipMarkup({className:'pg-floating-pip'})+'</button></div>';
  home.append(companion);
  const $=selector=>companion.querySelector(selector);
  const on=(node,event,fn)=>node.addEventListener(event,fn,{signal:abort.signal});
  const react=mood=>companion.dispatchEvent(new view.CustomEvent('retouch:pip-react',{bubbles:true,detail:{mood}}));
  const clearanceProperty='--pg-companion-clearance';
  function updateClearance() {
    if(disposed)return;
    // Reserve only the visible phone chat. Short-height and keyboard layouts
    // hide it; desktop places it beside the preview instead of below it.
    const reserve=inside&&expanded&&!touring&&!companion.hidden&&companion.dataset.pipObscured!=='true'&&view.innerWidth<=700&&view.innerHeight>600&&
      !document.documentElement.classList.contains('pg-keyboard-open');
    if(!reserve){dialog.style.removeProperty(clearanceProperty);return;}
    const bounds=companion.getBoundingClientRect();
    if(!bounds.height){dialog.style.removeProperty(clearanceProperty);return;}
    const resolvedBottom=Number.parseFloat(view.getComputedStyle(companion).bottom);
    const bottom=Number.isFinite(resolvedBottom)?resolvedBottom:Math.max(0,dialog.getBoundingClientRect().bottom-bounds.bottom);
    const value=(Math.ceil((bounds.height+Math.max(0,bottom)+12)*100)/100)+'px';
    if(dialog.style.getPropertyValue(clearanceProperty)!==value)dialog.style.setProperty(clearanceProperty,value);
  }
  const resizeObserver=view.ResizeObserver?new view.ResizeObserver(updateClearance):null;
  resizeObserver?.observe(companion);
  on(view,'resize',updateClearance);
  const introductions={
    apps:[
      ['Small widgets. Big possibilities.','Pick a widget, try its controls, then switch between its three versions. Your choices stay with you.'],
      ['One task. Three compositions.','Versions change the hierarchy and visual treatment. Compare what each one makes easier to notice.'],
      ['Curious how it works?','Use the arrow below a widget to open its live preview, runnable source, and design guide.']
    ],
    studies:[
      ['A little play goes a long way.','These ten studies isolate motion, type, layout, and feedback. Try a control and watch what changes.'],
      ['Follow the same object.','Open a study with its caption arrow. The live component moves with you, keeping its state.'],
      ['Let’s learn by doing.','Start the nine-step tour whenever you want a guided introduction. You can leave at any time.']
    ]
  };
  function render() {
    const entries=demo?[[lesson.coachTitle||demo.title,lesson.tryThis||demo.summary],...(demo.steps||[]).map((step,index)=>['Try this · '+(index+1),step])]:introductions[collection];
    const entry=entries[tip%entries.length];
    $('[data-pip-topic]').textContent=demo?demo.title.toUpperCase():'A LITTLE HELP FROM PIP';
    $('[data-pip-title]').textContent=entry[0];$('[data-pip-message]').textContent=entry[1];
    $('[data-pip-guide]').innerHTML=(demo?'Design guide':'Show me around')+' '+pgIcon('arrow-up-right');
    $('[data-pip-caption]').textContent=expanded?'Pip · your guide':'A tip from Pip';
    updateClearance();
  }
  function setExpanded(value,{focus=false,user=false}={}) {
    expanded=value;
    if(user)userDismissed=!value;
    companion.dataset.expanded=String(value);
    $('#pg-pip-tip').hidden=!value;
    $('[data-pip-toggle]').setAttribute('aria-expanded',String(value));
    $('[data-pip-toggle]').setAttribute('aria-label',value?'Minimize Pip’s tip':'Show Pip’s tip');
    $('[data-pip-caption]').textContent=value?'Pip · your guide':'A tip from Pip';
    dialog.classList.toggle('pg-chat-expanded',inside&&value&&!touring);
    if(focus)$('[data-pip-toggle]').focus({preventScroll:true});
    if(value)react('speaking');
    follow?.refresh();
    updateClearance();
  }
  on($('[data-pip-toggle]'),'click',()=>setExpanded(!expanded,{user:true}));
  on($('[data-pip-hide]'),'click',()=>setExpanded(false,{focus:true,user:true}));
  on($('[data-pip-next]'),'click',()=>{tip++;render();react('curious');});
  on($('[data-pip-guide]'),'click',()=>{if(demo)onGuide(demo.id);else onTour();});
  on($('[data-pip-follow-toggle]'),'click',()=>{
    followEnabled=!followEnabled;follow?.setEnabled(followEnabled);
    try{view.localStorage.setItem('retouch.pip.follow',followEnabled?'on':'off');}catch{}
  });
  on(companion,'keydown',event=>{if(event.key==='Escape'&&expanded){event.preventDefault();event.stopPropagation();setExpanded(false,{focus:true,user:true});}});
  function cleanup(){if(disposed)return;disposed=true;follow?.destroy();abort.abort();resizeObserver?.disconnect();signal?.removeEventListener('abort',cleanup);dialog.classList.remove('pg-chat-expanded');dialog.style.removeProperty(clearanceProperty);companion.remove();}
  signal?.addEventListener('abort',cleanup,{once:true});
  follow=bindPipFollow(companion,{
    control:$('[data-pip-toggle]'),signal:abort.signal,enabled:followEnabled,
    isBlocked:()=>expanded||touring||companion.hidden,
    onChange:state=>{
      $('[data-pip-follow-preference]').hidden=!state.available;
      $('[data-pip-follow-toggle]').setAttribute('aria-pressed',String(state.enabled));
      $('[data-pip-follow-value]').textContent=state.enabled?'On':'Off';
      updateClearance();
    }
  });
  render();setExpanded(expanded);
  return {
    element:companion,
    setContext(next,nextLesson={}){demo=next;lesson=nextLesson;tip=0;render();react('curious');},
    setCollection(next){collection=next==='studies'?'studies':'apps';demo=null;lesson={};tip=0;render();},
    setDialog(nextDialog){
      if(disposed||!nextDialog||nextDialog===dialog||nextDialog.ownerDocument!==document)return;
      dialog.classList.remove('pg-chat-expanded');dialog.style.removeProperty(clearanceProperty);
      dialog=nextDialog;
      if(inside){
        dialog.append(companion);companion.hidden=touring||activeTab!=='preview';
        dialog.classList.toggle('pg-chat-expanded',expanded&&!touring&&activeTab==='preview');
      }
      follow?.dock();updateClearance();
    },
    move(open,tab='preview'){
      const changed=inside!==open;inside=open;activeTab=tab;
      (open?dialog:home).append(companion);companion.classList.toggle('pg-companion-inside',open);
      companion.hidden=touring||(open&&tab!=='preview');
      if(changed&&open)setExpanded(view.innerWidth>700&&!userDismissed);
      dialog.classList.toggle('pg-chat-expanded',open&&expanded&&!touring&&tab==='preview');
      follow?.dock();
      updateClearance();
    },
    setTour(active){touring=active;companion.hidden=active||(inside&&activeTab!=='preview');dialog.classList.toggle('pg-chat-expanded',inside&&expanded&&!active&&!companion.hidden);follow?.refresh();updateClearance();},
    action(detail){
      if(detail.action==='variant-change'){
        const variant=demo?.variants?.find(item=>item.id===detail.variant);
        if(variant){$('[data-pip-title]').textContent=variant.label+' version';$('[data-pip-message]').textContent=variant.description;$('[data-pip-topic]').textContent='A DIFFERENT POINT OF VIEW';}
        react('happy');
      }else react(/complete|saved|save-complete|morph-create/.test(detail.action||'')?'celebrate':'happy');
      updateClearance();
    },
    destroy:cleanup
  };
}
