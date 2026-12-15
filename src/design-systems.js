import {designModules,designCases,normalizeDesignProgress,initialDesignValues,checkDesignCase,designProgressKey} from './design-systems-data.js';
import {pipMarkup,bindPip,reactPip} from './playground-mascot.js';
import {byId} from './catalog.js';
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=['$4.50','$12.00','$142.80'];
export function designSpecimen(q,v){
 const role=n=>['neutral','accent','danger'][n]||'neutral';
 const get=(k,d)=>v[k]??d;
 const style=Object.entries({title:get('titleSize',30)+'px',body:get('bodySize',16)+'px',measure:get('measure',55)+'ch',leading:get('leading',1.5),label:get('labelSize',13)+'px',value:get('valueSize',26)+'px',inset:get('padding',20)+'px',gap:get('gap',10)+'px',section:get('sectionGap',24)+'px',target:get('target',44)+'px',width:get('viewport',520)+'px',columns:get('columns',1)+1,align:['left','center','right'][get('align',2)],rowalign:['center','start','end'][get('align',1)]}).map(([k,val])=>'--ds-'+k+':'+val).join(';');
 const action=(label,r=0,focused=false)=>'<span class="ds-button ds-'+role(r)+(focused?' ds-focus':'')+'">'+e(label)+'</span>';
 const actionLabel=q.controls.find(c=>c.key==='actionLabel')?.options[v.actionLabel]||'Save changes';
 const head=(title,description='')=>'<h3>'+e(title)+'</h3>'+(description?'<p>'+e(description)+'</p>':'');
 let content='';
 switch(q.kind){
  case 'editorial':content='<div class="ds-editorial '+(get('wrap',true)?'':'ds-no-wrap')+'">'+head('A considered workspace','Good interfaces make the important things easier to notice. A clear hierarchy, comfortable reading rhythm and consistent spacing help people stay focused on the work they came to do.')+'</div>';break;
  case 'numbers':content=head('Monthly expenses')+'<div class="ds-number-list '+(v.tabular?'ds-tabular':'')+'">'+['Coffee','Lunch','Hotel'].map((x,i)=>'<div><span>'+x+'</span><strong>'+money[i]+'</strong></div>').join('')+'</div>';break;
  case 'metric':content='<div class="ds-metric"><span>Monthly revenue</span><strong>$4,280</strong><small>12% more than last month</small></div>';break;
  case 'token':content='<div class="ds-token ds-ink-'+v.inkRole+'">'+head('Project settings','Manage your workspace and its preferences.')+'<small>color.text.'+['accent','on-surface','disabled'][v.inkRole]+'</small></div>';break;
  case 'surface':content='<div class="ds-panel ds-surface-'+get('surface',1)+(get('border',true)?' ds-border':'')+'">'+head('Design review','Thursday · 10:00 AM')+'<small>4 participants</small></div>';break;
  case 'actions':content=head(q.id==='design-components-5'?'Delete file?':'Project preferences',q.id==='design-components-5'?'The file cannot be restored.':'Review your changes before continuing.')+'<div class="ds-actions">'+action('Cancel',get('secondaryRole',0))+action(actionLabel,get('primaryRole',1))+'</div>';break;
  case 'status':content=head('Upload status')+'<div class="ds-status ds-state-'+get('state',2)+'"><i></i>'+(v.stateLabel?'<span>'+['Pending','Completed','Upload failed'][get('state',2)]+'</span>':'')+'</div>';break;
  case 'list':content=head('Your projects')+'<div class="ds-list">'+['Design system','Product notes','Research library'].map((x,i)=>'<div><strong>'+x+'</strong><small>'+[12,8,4][i]+' files</small></div>').join('')+'</div>';break;
  case 'form':content=head('Account details')+'<div class="ds-fields"><div><span>Email address</span><div class="ds-input '+(v.error?'ds-invalid':'')+'">'+(get('preserve',true)?'alex@':'')+'</div>'+(v.error?'<small class="ds-error">Enter a complete email address.</small>':'')+'</div><div><span>Display name</span><div class="ds-input">Alex</div></div></div>';break;
  case 'button':content=head('Changes','Update your account settings.')+'<div class="ds-actions">'+action(['Save changes','Saving…','Saved ✓'][v.buttonState],v.disabled?0:1)+'</div><small>'+(v.disabled?'Repeated activation blocked':'Action remains enabled')+'</small>';break;
  case 'tabs':content='<div class="ds-tabs">'+['Overview','Activity','Settings'].map((x,i)=>'<span class="'+(v.activeTab===i?'ds-selected':'')+(v.indicator&&v.activeTab===i?' ds-indicator':'')+'">'+x+'</span>').join('')+'</div>'+head(['Overview','Activity','Settings'][v.activeTab],['Your workspace summary.','Your recent changes.','Manage preferences.'][v.activeTab]);break;
  case 'grid':content=head('Dashboard','Monthly overview')+'<div class="ds-grid">'+['Revenue','Orders','Returns'].map((x,i)=>'<div><small>'+x+'</small><strong>'+['$4,280','128','3'][i]+'</strong></div>').join('')+'</div>';break;
  case 'nav':case 'detail':content='<div class="ds-layout '+(v.navigation?'ds-stacked':'')+'"><aside>'+ (v.navigation?'<span>'+(q.kind==='detail'?(v.back?'← All projects':'Project'):'☰ Menu')+'</span>':'<strong>Workspace</strong><span>Overview</span><span>Projects</span><span>Settings</span>')+'</aside><section>'+head('Design system','Colors, typography and reusable components.')+'<div class="ds-panel ds-border">Button library</div></section></div>';break;
  case 'focus':content=head('Save preferences')+'<div class="ds-actions">'+action('Cancel',v.secondaryRole,v.focus)+action('Save',1)+'</div><small>Keyboard focus specimen</small>';break;
  case 'empty':content='<div class="ds-empty">'+(v.emptyMessage?head('No saved projects','Save a project to find it here.'):'<span>—</span>')+(v.recovery?action('Browse projects',1):'')+'</div>';break;
  case 'loading':content=head('Your activity')+'<div class="ds-loading '+(v.reserve?'ds-reserved':'')+'">'+(v.stateLabel?'<span>Loading activity…</span>':'')+'<i></i><i></i><i></i></div>';break;
  case 'chart':content=head('Weekly orders')+'<div class="ds-chart">'+[18,12,8].map((n,i)=>'<div><span>'+(v.chartLabels?['Mon','Tue','Wed'][i]:'')+'</span><i style="width:'+n*5+'%"></i><strong>'+(v.chartValues?n:'')+'</strong></div>').join('')+'</div>';break;
 }
 return '<div class="ds-window" data-ds-theme="'+(v.theme===1?'dark':'light')+'" data-ds-surface="'+get('surface',0)+'" style="'+style+'"><div class="ds-window-bar"><span>Specimen</span><span>'+e(q.title)+'</span></div><div class="ds-content">'+content+'</div></div>';
}
function controlMarkup(c,v){
 const label='<span>'+e(c.label)+'</span>';
 if(c.type==='range')return '<label class="ds-control">'+label+'<output data-ds-output="'+c.key+'">'+v[c.key]+e(c.unit)+'</output><input type="range" data-ds-key="'+c.key+'" min="'+c.min+'" max="'+c.max+'" step="'+c.step+'" value="'+v[c.key]+'"></label>';
 if(c.type==='toggle')return '<label class="ds-toggle"><input type="checkbox" data-ds-key="'+c.key+'" '+(v[c.key]?'checked':'')+'>'+label+'</label>';
 return '<label class="ds-control">'+label+'<select data-ds-key="'+c.key+'">'+c.options.map((x,i)=>'<option value="'+i+'" '+(v[c.key]===i?'selected':'')+'>'+e(x)+'</option>').join('')+'</select></label>';
}
export function mountDesignSystems(host,{lessonId,account,notify=()=>{}}={}){
 const doc=host.ownerDocument,view=doc.defaultView,abort=new view.AbortController();
 const key=designProgressKey(account?.userId);let state;
 try{state=normalizeDesignProgress(account?.userId?account.designProgress:JSON.parse(view.localStorage.getItem(key)||'{}'));}catch{state={completed:[]};}
 const module=designModules.find(m=>m.id===lessonId);
 let index=module?Math.max(0,module.cases.findIndex(q=>!state.completed.includes(q.id))):0;
 let values=module?initialDesignValues(module.cases[index]):{},checked=false,passed=false,finished=false,hint=false,pipCleanup=()=>{},stageObserver=null;
 const q=()=>module.cases[index];
 const save=()=>{try{view.localStorage.setItem(key,JSON.stringify(state));}catch{notify('Progress is available only in this session.');}if(account?.userId)void account.onDesignProgress?.(state);};
 const href=m=>'#/learn/cases/'+m;
 host.classList.add('academy-page');
 function fitPreview(){
  const stage=host.querySelector('[data-ds-stage]'),win=stage?.querySelector('.ds-window');
  if(!win||!Object.hasOwn(values,'viewport'))return;
  const width=values.viewport;
  const available=Math.max(1,stage.clientWidth-26);
  const factor=Math.min(1,available/width);
  if(view.CSS?.supports('zoom','0.8')){win.style.width=width+'px';win.style.maxWidth='none';win.style.zoom=String(factor);}
  const note=stage.querySelector('[data-ds-width]');if(note)note.textContent=width+' px sample · '+(factor<1?'scaled to fit':'actual size');
 }
 function updatePreview(){
  const stage=host.querySelector('[data-ds-stage]');if(!stage)return;
  stage.innerHTML=(Object.hasOwn(values,'viewport')?'<span class="ds-width-note" data-ds-width></span>':'')+designSpecimen(q(),values);
  fitPreview();
 }
 function render(focus=false){
  pipCleanup();stageObserver?.disconnect();stageObserver=null;
  if(!module||finished){
   const total=state.completed.length;
   host.innerHTML='<section class="academy-overview ds-overview"><div class="learning-breadcrumb"><a href="#/learn/cases/dashboard">← My learning</a><a href="#/learn">Foundations</a></div><div class="academy-hero"><div><span class="academy-kicker">COURSE 02 · INTERMEDIATE</span><h1>'+ (finished?'Module complete':'UI Design &amp; Design Systems')+'</h1><p>'+ (finished?'Apply your new skills to another module.':'Build precise, consistent interfaces by editing real design specimens.')+'</p><a class="academy-primary" href="'+href((designModules.find(m=>m.cases.some(q=>!state.completed.includes(q.id)))||designModules[0]).id)+'">'+(total?'Continue practice':'Start practice')+'</a></div>'+pipMarkup({className:'academy-hero-pip',label:'Pip',mood:finished?'celebrate':'happy'})+'</div><div data-academy-account></div><div class="academy-progress"><span>'+total+' / '+designCases.length+' practical labs</span><progress max="'+designCases.length+'" value="'+total+'"></progress></div><h2>Six modules</h2><div class="academy-modules">'+designModules.map((m,i)=>{const n=m.cases.filter(q=>state.completed.includes(q.id)).length;return '<a class="academy-module" href="'+href(m.id)+'"><span class="academy-index">0'+(i+1)+'</span><div><strong>'+e(m.title)+'</strong><small>'+n+' / '+m.cases.length+' labs</small></div><span aria-hidden="true">'+(n===m.cases.length?'✓':'→')+'</span></a>';}).join('')+'</div><p class="academy-note">Practice course · no verified certificate is issued.</p></section>';
  }else{
   const task=q();
   host.innerHTML='<section class="ds-lab"><div class="learning-breadcrumb"><a href="#/learn/cases/ui-design">← Design systems</a><span>'+e(module.title)+' · '+(index+1)+' / '+module.cases.length+'</span></div><div class="ds-lab-heading"><div><span class="academy-kicker">PRACTICAL LAB</span><h1>'+e(task.title)+'</h1><p>'+e(task.brief)+'</p></div>'+pipMarkup({className:'academy-pip',label:'Pip',mood:'happy'})+'</div><progress value="'+(index+1)+'" max="'+module.cases.length+'" aria-label="Lab position"></progress><div class="ds-lab-grid"><section class="ds-stage" aria-label="Live design specimen" data-ds-stage></section><section class="ds-control-panel"><h2>Adjust the design</h2>'+task.controls.map(c=>controlMarkup(c,values)).join('')+'<div class="ds-lab-tools"><button class="academy-secondary" data-ds-action="reset">Reset</button><button class="academy-secondary" data-ds-action="hint" aria-expanded="'+hint+'">Pip hint</button></div>'+(hint?'<p class="ds-hint">'+e(task.hint)+'</p>':'')+'<p class="ds-feedback" data-ds-feedback role="status">'+(checked?(passed?'✓ Meets the brief. Nice work.':'Not quite. Check the brief and adjust your design.'):'')+'</p><div class="ds-lab-tools">'+(index?'<button class="academy-secondary" data-ds-action="back">Back</button>':'')+'<button class="academy-primary" data-ds-action="'+(passed?'next':'check')+'">'+(passed?(index===module.cases.length-1?'Finish module':'Next lab'):'Check design')+'</button></div><a class="ds-related" href="#/example/'+task.example+'">Explore '+e(byId.get(task.example)?.title||'related example')+' ↗</a></section></div></section>';
   updatePreview();
   if(view.ResizeObserver){stageObserver=new view.ResizeObserver(fitPreview);stageObserver.observe(host.querySelector('[data-ds-stage]'));}
  }
  account?.renderAccount?.(host.querySelector('[data-academy-account]'));
  pipCleanup=bindPip(host,{signal:abort.signal});
  if(focus){const heading=host.querySelector('h1');heading.tabIndex=-1;heading.focus({preventScroll:true});}
 }
 host.addEventListener('input',ev=>{
  const el=ev.target,key=el.dataset.dsKey;if(!module||!key||!q().controls.some(c=>c.key===key))return;
  const c=q().controls.find(c=>c.key===key);
  values[key]=c.type==='toggle'?el.checked:Number(el.value);
  const out=host.querySelector('[data-ds-output="'+key+'"]');if(out)out.textContent=values[key]+c.unit;
  checked=false;passed=false;const feedback=host.querySelector('[data-ds-feedback]');if(feedback)feedback.textContent='';
  const b=host.querySelector('[data-ds-action="next"]');if(b){b.dataset.dsAction='check';b.textContent='Check design';}
  updatePreview();
 },{signal:abort.signal});
 host.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-ds-action]');if(!b||!module||finished)return;
  const action=b.dataset.dsAction;
  if(action==='hint'){hint=!hint;render();host.querySelector('[data-ds-action="hint"]')?.focus();return;}
  if(action==='check'){checked=true;passed=checkDesignCase(q(),values);if(passed&&!state.completed.includes(q().id)){state.completed.push(q().id);save();}render();reactPip(host,passed?'happy':'thinking');host.querySelector('[data-ds-action="'+(passed?'next':'check')+'"]')?.focus();return;}
  if(action==='reset'){values=initialDesignValues(q());checked=passed=false;render();host.querySelector('[data-ds-action="reset"]')?.focus();return;}
  if(action==='next'&&passed){if(index===module.cases.length-1){finished=true;render(true);return;}index++;}
  else if(action==='back'&&index>0)index--;else return;
  values=initialDesignValues(q());checked=passed=hint=false;render(true);
 },{signal:abort.signal});
 render();return {title:module?.title||'UI Design & Design Systems',focused:false,updateSettings(){},destroy(){abort.abort();stageObserver?.disconnect();pipCleanup();host.classList.remove('academy-page');}};
}
