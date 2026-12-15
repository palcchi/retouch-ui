import {visualCases,renderVisualCase} from './academy-visuals.js';
import {caseHint} from './academy-hints.js';
import {modules,courseProgram} from './academy-data.js';
import {reviewCases,passingScore} from './academy-review.js';
import {pipMarkup,bindPip,reactPip} from './playground-mascot.js';

const key='retouch.academy.v1';
const all=modules.flatMap(m=>m.cases);
const ids=new Set(all.map(q=>q.id));
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function normalizeProgress(raw){
 const completed=Array.isArray(raw?.completed)?[...new Set(raw.completed.filter(id=>ids.has(id)))]:[];
 return {completed};
}
export function reviewScore(answers,cases=reviewCases){
 return Math.round(100*cases.filter(q=>answers?.[q.id]===q.answer).length/cases.length);
}
export function shuffledReview(random=Math.random){
 const shuffle=array=>{const a=[...array];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 return shuffle(reviewCases).map(q=>{const order=shuffle(q.options.map((_,i)=>i));return {...q,options:order.map(i=>q.options[i]),answer:order.indexOf(q.answer)};});
}
export const initialOrder=['Confirmation','Enter details','Success','Validate'];
export const correctOrder=['Enter details','Validate','Confirmation','Success'];
export function practicePass(q,value){
 if(q.kind==='size')return Number.isFinite(value)&&value>=24&&value<=40;
 if(q.kind==='gap')return Number.isFinite(value)&&value>=20&&value<=40;
 if(q.kind==='duration')return Number.isFinite(value)&&value>=150&&value<=350;
 if(q.kind==='order')return Array.isArray(value)&&value.join('|')===correctOrder.join('|');
 return Number.isInteger(value)&&value===q.answer;
}
const interactive=new Set(['save','upload','play','tabs']);
const numeric={size:{label:'Heading size',min:14,max:48,step:1,value:18,unit:'px'},gap:{label:'Group spacing',min:0,max:56,step:1,value:8,unit:'px'},duration:{label:'Transition duration',min:0,max:800,step:25,value:600,unit:'ms'}};

export function mountAcademy(host,{lessonId,notify=()=>{},onToggleTheme=()=>{},account=null}={}){
 const doc=host.ownerDocument,view=doc.defaultView;
 const abort=new view.AbortController();let timer=null,pipCleanup=()=>{},disposed=false,storageOK=true;
 const storageKey=account?.userId?key+'.'+account.userId:key;
 let state;try{state=normalizeProgress(account?.userId?account.progress:JSON.parse(view.localStorage.getItem(storageKey)||'{}'));}catch{state=normalizeProgress({});storageOK=false;}
 const save=()=>{try{view.localStorage.setItem(storageKey,JSON.stringify(state));}catch{storageOK=false;notify('Progress is available only in this session.');}if(account?.userId)void account.onProgress?.(state);};
 const currentModule=modules.find(m=>m.id===lessonId);
 const isReview=lessonId==='assessment';
 const focused=Boolean(currentModule||isReview);
 let questions=currentModule?.cases||(isReview?shuffledReview():[]);
 let index=0,value=null,checked=false,answered={},finished=false,trial=false,trialStep=0,tab=0,hintOpen=false;
 if(currentModule){const next=questions.findIndex(q=>!state.completed.includes(q.id));index=next<0?0:next;}
 const q=()=>questions[index];
 const resetValue=()=>{value=numeric[q()?.kind]?.value??(q()?.kind==='order'?[...initialOrder]:null);checked=false;trial=false;trialStep=0;tab=0;hintOpen=false;};
 resetValue();
 host.classList.add('academy-page');
 if(focused)doc.documentElement.classList.add('course-focus-active');
 const animations=new Map();
 const media=view.matchMedia?.('(prefers-reduced-motion: reduce)');
 const reduced=()=>doc.documentElement.dataset.motion==='reduce'||Boolean(media?.matches);
 const stopMotion=()=>{for(const a of animations.values())a.cancel?.();animations.clear();};
 const animate=(element,frames,duration)=>{if(!element||reduced())return;animations.get(element)?.cancel?.();const a=element.animate?.(frames,{duration});if(!a)return;animations.set(element,a);a.finished?.then(()=>{if(animations.get(element)===a)animations.delete(element);},()=>{if(animations.get(element)===a)animations.delete(element);});};
 const onMotion=()=>{if(reduced())stopMotion();};
 media?.addEventListener?.('change',onMotion,{signal:abort.signal});
 const stop=()=>{if(timer!==null){view.clearTimeout(timer);timer=null;}stopMotion();};
 function overview(){
  const total=state.completed.length;
  return '<section class="academy-overview"><div class="academy-hero"><div><span class="academy-kicker">RETOUCH UI LEARN · WITH PIP</span><div class="learning-top-links"><a href="#/learn/cases/dashboard">My learning ↗</a></div><h1>Design for people.</h1><p>Learn UI/UX through real decisions. No code needed.</p><a class="academy-primary" href="#/learn/cases/'+(modules.find(m=>m.cases.some(q=>!state.completed.includes(q.id)))||modules[0]).id+'">'+(total?'Continue learning':'Start learning')+'</a></div>'+pipMarkup({className:'academy-hero-pip',label:'Pip',mood:'happy'})+'</div><div data-academy-account></div><div class="academy-progress"><span>'+total+' / 70 practice cases</span><progress max="70" value="'+total+'"></progress><small>'+(storageOK?'Saved on this browser':'Session only')+'</small></div><h2>UI/UX Foundations</h2><div class="academy-modules">'+modules.map((m,i)=>{const n=m.cases.filter(q=>state.completed.includes(q.id)).length;return '<a class="academy-module" href="#/learn/cases/'+m.id+'"><span class="academy-index">'+String(i+1).padStart(2,'0')+'</span><div><strong>'+escape(m.title)+'</strong><small>'+n+' / '+m.cases.length+' cases</small></div><span aria-hidden="true">'+(n===10?'✓':'→')+'</span></a>';}).join('')+'</div><div class="academy-assessment"><div><h2>Final practice assessment</h2><p>20 new questions · pass at 80%</p><small>Practice only · prepare for the verified exam.</small></div>'+(total===all.length?'<a class="academy-primary" href="#/learn/cases/assessment">Start practice review</a>':'<span>Complete all modules to unlock</span>')+'</div><div class="academy-assessment"><div><h2>Completion certificates</h2><p>Public issuance is not open yet.</p><small>Practice and the local review remain available.</small></div><a class="academy-secondary" href="#/learn/cases/exam">View certificate details</a></div><p class="academy-note"><a href="#/learn/cases/certificates">My certificates</a> · <a href="./verify/">Verify a certificate</a></p><h2>Design program</h2><div class="academy-program">'+courseProgram.map(c=>'<div><strong>'+escape(c.title)+'</strong><small>'+escape(c.level)+' · '+(c.available?'Practice available':'Planned')+'</small>'+(c.id==='ui-design'?'<a class="learning-course-link" href="#/learn/cases/ui-design">Explore course →</a>':'')+'</div>').join('')+'<div><strong>Complete Design Program</strong><small>Planned · all four courses</small></div></div><p class="academy-note">A Retouch UI completion certificate is not professional accreditation. Public issuance is currently paused. Your original visual editor remains available as an optional <a href="#/learn/hierarchy">practice studio</a>.</p></section>';
 }
 function preview(question){
  const k=question.kind;
  if(visualCases[question.id])return renderVisualCase(question.id,value,escape);
  const opt=Number.isInteger(value)?value:null;
  if(k==='size')return '<div class="academy-specimen"><span class="academy-kicker">MUSEUM / ENTRY TICKET</span><strong data-size-title style="font-size:'+value+'px">Objects of light</strong><p>Saturday · 10:00 AM</p></div>';
  if(k==='gap')return '<div class="academy-specimen academy-contact" style="gap:'+value+'px"><div><strong>Alex Morgan</strong><p>Product designer</p></div><div><p>alex@example.com</p><p>London · Remote</p></div></div>';
  if(k==='duration')return '<div class="academy-specimen"><p>Preferences</p><button class="academy-demo-button" data-trial style="transition-duration:'+value+'ms">Save changes</button><span data-trial-status role="status">Try the transition</span></div>';
  if(k==='order')return '<div class="academy-specimen academy-order">'+value.map((s,i)=>'<div draggable="true" data-order-index="'+i+'"><span aria-hidden="true">⋮⋮</span><strong>'+escape(s)+'</strong><button data-move="'+i+':-1" aria-label="Move '+escape(s)+' up" '+(checked||i===0?'disabled':'')+'>↑</button><button data-move="'+i+':1" aria-label="Move '+escape(s)+' down" '+(checked||i===value.length-1?'disabled':'')+'>↓</button></div>').join('')+'</div>';
  if(opt===null)return '<div class="academy-specimen academy-placeholder"><span>'+escape(question.context)+'</span><p>Select a version to preview.</p></div>';
  if(k==='hierarchy')return '<div class="academy-specimen academy-hierarchy academy-variant-'+opt+'"><strong>Design after hours</strong><span>Friday, 7 PM · Studio 12</span><p>An evening for curious minds.</p></div>';
  if(k==='spacing')return '<div class="academy-specimen academy-receipt academy-variant-'+opt+'"><strong>Receipt</strong><div><span>Subtotal</span><span>$24.00</span></div><div><span>Tax</span><span>$2.40</span></div><div class="academy-total"><span>Total</span><strong>$26.40</strong></div></div>';
  if(k==='contrast')return '<div class="academy-specimen academy-contrast academy-variant-'+opt+'"><strong>Reading room</strong><p>Good design makes information easier to read.</p></div>';
  if(k==='target')return '<div class="academy-specimen"><span>Toolbar</span><button data-trial class="academy-target academy-variant-'+opt+'" aria-label="Edit document">✎ '+(opt===2?'Edit document':'')+'</button><small data-trial-status role="status">Try tapping the control.</small></div>';
  if(k==='save')return '<div class="academy-specimen"><span class="academy-kicker">MONTHLY REPORT</span><strong>Revenue overview</strong><div class="academy-report"><i></i><i></i><i></i><i></i><i></i></div><button class="academy-demo-button" data-trial>Save report</button><span data-trial-status role="status">Try saving the report.</span></div>';
  if(k==='upload')return '<div class="academy-specimen"><strong>Profile photo</strong><div class="academy-upload" aria-hidden="true">↑</div><button class="academy-demo-button" data-trial>Upload photo</button><span data-trial-status role="status">Try the upload.</span><progress data-upload-progress hidden max="100" value="0"></progress><button data-cancel-upload hidden>Cancel</button></div>';
  if(k==='play')return '<div class="academy-specimen"><strong>Late night radio</strong><p>Track 01 · 3:42</p><button class="academy-demo-button" data-trial>▶ Play</button><span data-trial-status role="status">Try switching playback.</span></div>';
  if(k==='tabs')return '<div class="academy-specimen"><strong>My library</strong><div class="academy-demo-tabs"><button data-demo-tab="0" aria-pressed="'+(tab===0)+'">Saved</button><button data-demo-tab="1" aria-pressed="'+(tab===1)+'">Recent</button><i></i></div><p data-tab-content>'+(tab===0?'3 saved articles':'2 recently viewed')+'</p></div>';
  return '';
 }
 function lesson(){
  if(isReview&&state.completed.length<all.length)return '<section class="academy-overview"><h1>Assessment locked</h1><p>Complete all 70 practice cases first.</p><a class="academy-primary" href="#/learn">Return to course</a></section>';
  if(finished){
   const score=isReview?reviewScore(answered,questions):null;
   return '<section class="academy-finish">'+pipMarkup({className:'academy-hero-pip',mood:'celebrate',label:'Pip'})+'<h1>'+(isReview?(score>=passingScore?'Practice passed!':'Keep practicing'):'Module complete!')+'</h1><p>'+(isReview?score+'% · '+(score>=passingScore?'You met the practice threshold.':'Aim for 80% on your next attempt.'):'You finished '+escape(currentModule.title)+'.')+'</p>'+(isReview?'<p class="academy-note">This is a local practice result, not a verified certificate.</p><button class="academy-primary" data-restart>Try again</button>':'')+'<a class="academy-secondary" href="#/learn">Back to course</a></section>';
  }
  const question=q(),k=question.kind||'choice',hasPreview=k!=='choice'||Boolean(visualCases[question.id]),isNumeric=Boolean(numeric[k]),passed=checked&&practicePass(question,value),canCheck=value!==null&&(!interactive.has(k)||trial);
  const short=isReview?'Choose the best answer.':hintOpen?(checked?question.why:caseHint(question.id)):checked?(passed?'Good choice.':'Try another approach.'):(hasPreview?'Try the controls and compare.':'Choose the best fit for this case.');
  return '<section class="academy-lesson"><header class="academy-header"><a href="#/learn" aria-label="Exit to course">←</a><div><strong>'+escape(currentModule?.title||'Final practice assessment')+'</strong><progress max="'+questions.length+'" value="'+(index+(checked?1:0))+'" aria-label="Question progress"></progress></div><span>'+String(index+1).padStart(2,'0')+'/'+questions.length+'</span><button data-theme aria-label="Toggle color theme">◐</button></header><div class="academy-body"><div class="academy-question"><div class="academy-kicker">'+escape(question.context)+'</div><h1>'+escape(question.prompt)+'</h1><div class="academy-coach"><button data-hint aria-label="Ask Pip" aria-expanded="'+hintOpen+'" '+(isReview?'disabled':'')+'>'+pipMarkup({className:'academy-pip',label:'Pip'})+'</button><p data-pip-text role="status">'+escape(short)+'</p>'+(!isReview?'<button data-hint class="academy-hint">'+(hintOpen?'Close':'Hint')+'</button>':'')+'</div></div>'+(hasPreview?'<div class="academy-stage" data-stage>'+preview(question)+'</div>':'')+'<div class="academy-controls">'+(isNumeric?'<label class="academy-slider">'+numeric[k].label+' <output data-value>'+value+' '+numeric[k].unit+'</output><input type="range" min="'+numeric[k].min+'" max="'+numeric[k].max+'" step="'+numeric[k].step+'" value="'+value+'" '+(checked?'disabled':'')+' data-range></label>':k==='order'?'<p class="academy-note">Drag a row or use ↑ / ↓.</p>':'<div class="academy-options" role="group" aria-label="Answer choices">'+question.options.map((label,i)=>'<button data-choice="'+i+'" aria-pressed="'+(value===i)+'" '+(checked?'disabled':'')+'><span>'+String.fromCharCode(65+i)+'</span>'+escape(label)+'</button>').join('')+'</div>')+'<p data-feedback class="academy-feedback" role="status">'+(checked?escape(isReview?'Answer recorded.':question.why):'')+'</p></div></div><footer class="academy-footer"><button data-back '+(index===0?'disabled':'')+'>Back</button><button class="academy-primary" data-check '+(!checked&&!canCheck?'disabled':'')+'>'+(checked?(isReview||passed?'Next':'Try again'):isReview?'Confirm answer':'Check answer')+'</button></footer></section>';
 }
 function render(focus=false){
  stop();pipCleanup();host.innerHTML=focused?lesson():overview();
  pipCleanup=bindPip(host,{signal:abort.signal});
  account?.renderAccount?.(host.querySelector('[data-academy-account]'));
  if(focus)host.querySelector('h1')?.setAttribute('tabindex','-1');
  if(focus)host.querySelector('h1')?.focus({preventScroll:true});
 }
 function updatePreview(){
  const stage=host.querySelector('[data-stage]');if(stage)stage.innerHTML=preview(q());
 }
 function select(next){if(checked)return;stop();value=next;trial=false;trialStep=0;tab=0;host.querySelectorAll('[data-choice]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.choice)===value)));updatePreview();syncCheck();}
 function syncCheck(){const b=host.querySelector('[data-check]');if(b&&!checked)b.disabled=value===null||(interactive.has(q()?.kind)&&!trial);}
 function message(text){const el=host.querySelector('[data-trial-status]');if(el)el.textContent=text;}
 function doTrial(button){
  if(checked)return;const k=q().kind;
  stop();trial=false;syncCheck();
  const done=()=>{trial=true;syncCheck();};
  if(k==='save'){
   host.querySelector('.academy-confirm')?.remove();button.disabled=true;
   if(value===0){animate(button,[{transform:'scale(1)'},{transform:'scale(.92)'},{transform:'scale(1)'}],250);message('Pressed; no save result shown.');button.disabled=false;done();return;}
   button.textContent='Saving…';message('Simulating a save.');
   timer=view.setTimeout(()=>{timer=null;button.disabled=false;done();button.textContent=value===1?'Saved ✓':'Save report';message(value===1?'Report saved.':value===2?'':'Report saved. Close the confirmation.');if(value===3){button.disabled=true;const stage=host.querySelector('[data-stage]');const panel=doc.createElement('div');panel.className='academy-confirm';panel.innerHTML='<strong>Report saved</strong><button data-dismiss-demo>OK</button>';stage.append(panel);panel.querySelector('button').focus();}},650);
  }else if(k==='upload'){
   button.disabled=true;const progress=host.querySelector('[data-upload-progress]'),cancel=host.querySelector('[data-cancel-upload]');
   progress.hidden=value!==2;cancel.hidden=value!==2;message(['','Done!','Uploading…','Working…'][value]);let p=0;
   const tick=()=>{p+=25;progress.value=p;if(p>=100){timer=null;button.disabled=false;cancel.hidden=true;done();message(value===2?'Upload complete.':value===1?'File uploaded.':'');}else timer=view.setTimeout(tick,220);};timer=view.setTimeout(tick,220);
  }else if(k==='play'){
   done();trialStep=1-trialStep;button.textContent=value===3?'▶ Play':trialStep?'Ⅱ Pause':'▶ Play';message(trialStep?'Playing':'Paused');
   if(value===0||value===1)animate(button,value===0?[{opacity:.5},{opacity:1}]:[{transform:'rotate(0)'},{transform:'rotate(360deg)'}],value===0?150:900);if(value===2)message('🎉 ✨ 🎉 Playback changed!');
  }else if(k==='duration'){
   button.textContent='Saved ✓';button.style.opacity='.65';message('Changes saved.');timer=view.setTimeout(()=>{timer=null;button.textContent='Save changes';button.style.opacity='1';},Math.max(value,200));
  }else{done();message('Control activated.');}
  reactPip(host,'curious');
 }
 function move(from,to){
  if(checked||q()?.kind!=='order'||!Number.isInteger(from)||!Number.isInteger(to)||from<0||to<0||from>=value.length||to>=value.length)return;
  const next=[...value];next.splice(to,0,next.splice(from,1)[0]);value=next;updatePreview();host.querySelector('[data-order-index="'+to+'"] button:not([disabled])')?.focus();syncCheck();
 }
 host.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||!host.contains(b))return;
  if(b.hasAttribute('data-theme')){onToggleTheme();return;}
  if(b.hasAttribute('data-restart')){index=0;answered={};finished=false;if(isReview)questions=shuffledReview();resetValue();render(true);return;}
  if(b.hasAttribute('data-hint')){hintOpen=!hintOpen;host.querySelector('[data-pip-text]').textContent=hintOpen?(checked?q().why:caseHint(q().id)):checked?(practicePass(q(),value)?'Good choice.':'Try another approach.'):'Choose the best fit.';host.querySelectorAll('[data-hint]').forEach(el=>el.setAttribute('aria-expanded',String(hintOpen)));const hintButton=host.querySelector('.academy-hint');if(hintButton)hintButton.textContent=hintOpen?'Close':'Hint';reactPip(host,'speaking');return;}
  if(b.hasAttribute('data-choice')){select(Number(b.dataset.choice));return;}
  if(b.hasAttribute('data-trial')){doTrial(b);return;}
  if(b.hasAttribute('data-dismiss-demo')){b.closest('.academy-confirm')?.remove();const trigger=host.querySelector('[data-trial]');if(trigger){trigger.disabled=false;trigger.focus();}return;}
  if(b.hasAttribute('data-cancel-upload')){stop();b.hidden=true;host.querySelector('[data-trial]').disabled=false;message('Upload cancelled.');return;}
  if(b.hasAttribute('data-demo-tab')){if(checked)return;tab=Number(b.dataset.demoTab);trial=true;host.querySelectorAll('[data-demo-tab]').forEach(x=>x.setAttribute('aria-pressed',String(Number(x.dataset.demoTab)===tab)));host.querySelector('[data-tab-content]').textContent=tab?'2 recently viewed':'3 saved articles';const indicator=host.querySelector('.academy-demo-tabs i');if(indicator){indicator.style.transform='translateX('+(tab*100)+'%)';indicator.style.transitionDuration=value===2?'220ms':'0ms';if(value!==2)animate(host.querySelector('[data-tab-content]'),value===0?[{transform:'rotate(-10deg)'},{transform:'rotate(10deg)'},{transform:'rotate(0)'}]:value===1?[{opacity:0},{opacity:1}]:[{transform:'scale(.8)'},{transform:'scale(1)'}],350);}syncCheck();return;}
  if(b.hasAttribute('data-move')){const [i,d]=b.dataset.move.split(':').map(Number);move(i,i+d);return;}
  if(b.hasAttribute('data-back')){if(index>0){index--;resetValue();if(isReview&&Number.isInteger(answered[q().id])){value=answered[q().id];checked=false;}render(true);}return;}
  if(b.hasAttribute('data-check')){
   if(checked){
    if(!isReview&&!practicePass(q(),value)){checked=false;hintOpen=false;render();host.querySelector('[data-choice][aria-pressed="true"],[data-range]')?.focus();return;}
    if(index===questions.length-1){finished=true;render(true);return;}
    index++;resetValue();if(isReview&&Number.isInteger(answered[q().id])){value=answered[q().id];checked=false;}render(true);return;
   }
   if(value===null||(interactive.has(q().kind)&&!trial))return;
   checked=true;const pass=isReview||practicePass(q(),value);
   if(isReview)answered[q().id]=value;else if(pass&&!state.completed.includes(q().id)){state.completed.push(q().id);save();}
   render();reactPip(host,pass?'happy':'curious');host.querySelector('[data-check]')?.focus();
  }
 },{signal:abort.signal});
 host.addEventListener('input',e=>{if(!e.target.matches('[data-range]')||checked)return;value=Number(e.target.value);host.querySelector('[data-value]').textContent=value+' '+numeric[q().kind].unit;const title=host.querySelector('[data-size-title]');if(title)title.style.fontSize=value+'px';const contact=host.querySelector('.academy-contact');if(contact)contact.style.gap=value+'px';const trialButton=host.querySelector('[data-trial]');if(trialButton)trialButton.style.transitionDuration=value+'ms';syncCheck();},{signal:abort.signal});
 let drag=-1;
 host.addEventListener('dragstart',e=>{const row=e.target.closest('[data-order-index]');if(row&&!checked){drag=Number(row.dataset.orderIndex);e.dataTransfer?.setData('text/plain','academy-order');}},{signal:abort.signal});
 host.addEventListener('dragover',e=>{if(drag>=0&&e.target.closest('[data-order-index]'))e.preventDefault();},{signal:abort.signal});
 host.addEventListener('drop',e=>{const row=e.target.closest('[data-order-index]');if(drag>=0&&row){e.preventDefault();move(drag,Number(row.dataset.orderIndex));}drag=-1;},{signal:abort.signal});
 host.addEventListener('dragend',()=>{drag=-1;},{signal:abort.signal});
 render();
 return {title:currentModule?.title||(isReview?'Final practice assessment':'UI/UX Foundations'),focused,updateSettings(){onMotion();},destroy(){if(disposed)return;disposed=true;stop();abort.abort();pipCleanup();host.classList.remove('academy-page');doc.documentElement.classList.remove('course-focus-active');}};
}
