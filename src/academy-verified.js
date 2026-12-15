import {validCode} from './academy-verified-api.js';
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const messages={issuance_paused:'Public certificate issuance is not open yet. You can continue practicing.',practice_required:'Complete all 70 practice cases and sync them to your Google account before starting.',rate_limited:'You have reached three new attempts in 24 hours. Try again when an attempt leaves that window.',expired:'This attempt has expired. Start a new attempt when available.',invalid_answers:'Answer all 20 questions before submitting.',invalid_name:'Enter a name between 2 and 80 characters.',not_found:'This attempt could not be found for your account.',unauthorized:'Your session has ended. Sign in again.',google_required:'Sign in with your Google account.',unavailable:'The exam service is unavailable. Your draft is retained on this device. Please try again.'};
export function normalizeDraft(raw,questions){
 const result={};for(const q of questions||[]){const v=raw?.[q.id];if(Number.isInteger(v)&&v>=0&&v<4)result[q.id]=v;}return result;
}
export function validAttempt(data){
 return validCode(data?.attempt_id)&&Number.isFinite(Date.parse(data.expires_at))&&Array.isArray(data.questions)&&data.questions.length===20&&new Set(data.questions.map(q=>q.id)).size===20&&data.questions.every(q=>typeof q.id==='string'&&typeof q.context==='string'&&typeof q.prompt==='string'&&Array.isArray(q.options)&&q.options.length===4&&q.options.every(v=>typeof v==='string')&&!Object.hasOwn(q,'correct'));
}
export function mountVerifiedAcademy(host,{mode='exam',session,request,openLogin=()=>{},issuanceOpen=false}={}){
 const doc=host.ownerDocument,view=doc.defaultView;
 const abort=new view.AbortController();
 let disposed=false,me=null,attempt=null,answers={},index=0,phase='loading',error='',busy=false,timer=null,name='',publicName=false,storageWarning=false,score=null,cert=null;
 const pageTitle=mode==='preview'?'Certificate design preview':mode==='exam'?'Verified assessment':'My certificates';
 const focus=()=>{const h=host.querySelector('h1,h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}};
 const header=()=>'<div class="verified-breadcrumb"><a href="#/learn">← UI/UX Foundations</a><a href="./verify/">Verify a certificate ↗</a></div>';
 const shell=body=>'<section class="verified-page">'+header()+body+'</section>';
 const alert=()=>'<p class="verified-status" role="status">'+e(error)+'</p>';
 const btn=(label,action,primary=false)=>'<button type="button" class="'+(primary?'academy-primary':'academy-secondary')+'" data-v-action="'+action+'" '+(busy?'disabled':'')+'>'+label+'</button>';
 const link=(label,href)=>'<a class="academy-secondary" href="'+href+'">'+label+'</a>';
 const draftKey=()=>me&&attempt?'retouch.exam.draft.v1.'+me.id+'.'+attempt.attempt_id:null;
 const saveDraft=()=>{try{if(draftKey())view.localStorage.setItem(draftKey(),JSON.stringify(answers));}catch{storageWarning=true;}};
 const readDraft=()=>{try{return normalizeDraft(JSON.parse(view.localStorage.getItem(draftKey())||'{}'),attempt.questions);}catch{storageWarning=true;return {};}};
 const deleteDraft=()=>{try{if(draftKey())view.localStorage.removeItem(draftKey());}catch{}};
 const count=()=>Object.keys(answers).length;
 const clock=()=>{if(!attempt)return;const output=host.querySelector('[data-v-clock]');if(!output)return;const remaining=Math.max(0,Math.ceil((Date.parse(attempt.expires_at)-Date.now())/1000));output.textContent=remaining?Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0'):'Time window ended — server confirms';};
 const refreshClock=()=>{if(timer!==null)view.clearInterval(timer);timer=null;if(phase==='question'||phase==='review'){clock();timer=view.setInterval(clock,1000);}};
 function render(move=false){
  if(disposed)return;
  if(phase==='loading')host.innerHTML=shell('<h1>'+pageTitle+'</h1><p role="status">Loading your account…</p>');
  if(phase==='paused')host.innerHTML=shell('<span class="academy-kicker">RETOUCH UI LEARN</span><h1>Completion certificates.</h1><p>Public certificate issuance is not open yet. All 70 practice cases and the practice assessment remain available.</p><div class="verified-actions">'+link('Back to practice','#/learn')+link('Preview certificate','#/learn/cases/certificate-preview')+link('My certificates','#/learn/cases/certificates')+'</div><p class="academy-note">A completion certificate is a record of course completion, not a professional qualification.</p>');
  if(phase==='preview'){host.innerHTML=shell('<span class="academy-kicker">RETOUCH UI LEARN</span><h1>Certificate design preview.</h1><p>This is a non-issued design sample. It does not represent a completed course.</p><label class="verified-field">Preview name<input data-v-preview-name maxlength="80" value="'+e(name||'Your full name')+'"></label><div data-v-art role="status">Preparing preview…</div><div class="verified-actions">'+btn('Print sample','print',true)+link('Back to Learn','#/learn')+'</div>'+alert());host.querySelector('[data-v-action="print"]').disabled=true;renderSample();}
  if(phase==='guest')host.innerHTML=shell('<h1>'+pageTitle+'</h1><p>Sign in with Google to take a verified assessment and manage certificates. Practice remains free without an account.</p><div class="verified-actions">'+btn('Log in','login',true)+link('Back to practice','#/learn')+'</div>'+alert());
  if(phase==='welcome')host.innerHTML=shell('<span class="academy-kicker">UI/UX FOUNDATIONS</span><h1>Show what you learned.</h1><p>Take a new assessment graded on the server. A passing score earns a verifiable Retouch UI course completion certificate.</p><div class="verified-stats"><div><strong>20</strong><span>Questions</span></div><div><strong>80%</strong><span>Passing score</span></div><div><strong>45 min</strong><span>Attempt window</span></div></div><section class="verified-section"><h2>Before you start</h2><p>Complete and sync all 70 practice cases. You can resume an active attempt on this device; answers are saved locally until submission. Up to three new attempts per rolling 24 hours.</p><p>The assessment measures basic design knowledge, not professional accreditation.</p></section><div class="verified-actions">'+btn(busy?'Opening…':'Start or resume exam','start',true)+link('My certificates','#/learn/cases/certificates')+'</div>'+alert());
  if(phase==='question'){
   const q=attempt.questions[index];const selected=answers[q.id];
   host.innerHTML=shell('<div class="verified-exam-head"><div><span class="academy-kicker">VERIFIED ASSESSMENT</span><p>'+String(index+1).padStart(2,'0')+' / 20 · '+count()+' answered</p></div><span data-v-clock aria-label="Time remaining"></span></div><progress max="20" value="'+count()+'" aria-label="Answered questions"></progress><fieldset class="verified-question"><legend><span class="academy-kicker">'+e(q.context)+'</span><h1>'+e(q.prompt)+'</h1></legend><div class="verified-choices">'+q.options.map((label,i)=>'<label class="verified-choice"><input type="radio" name="answer" value="'+i+'" '+(selected===i?'checked':'')+'><span class="verified-choice-letter">'+String.fromCharCode(65+i)+'</span><span>'+e(label)+'</span></label>').join('')+'</div></fieldset><div class="verified-actions">'+(index>0?btn('Back','back'):link('Exit exam','#/learn'))+btn(index===19?'Review answers':'Next','next',true)+'</div><p class="academy-note">'+(storageWarning?'Local storage unavailable. Keep this tab open to retain your answers.':'Your draft stays on this browser until submission.')+'</p>'+alert());
   host.querySelector('[data-v-action="next"]').disabled=selected===undefined;
  }
  if(phase==='review'){
   const missing=20-count();
   host.innerHTML=shell('<div class="verified-exam-head"><div><span class="academy-kicker">FINAL STEP</span><h1>Review and submit.</h1></div><span data-v-clock aria-label="Time remaining"></span></div><p>'+count()+' of 20 questions answered. You can revisit any question.</p><div class="verified-review-grid">'+attempt.questions.map((q,i)=>'<button data-v-index="'+i+'" class="academy-secondary" aria-label="Question '+(i+1)+', '+(answers[q.id]===undefined?'unanswered':'answered')+'">'+String(i+1).padStart(2,'0')+(answers[q.id]===undefined?' · —':' · '+String.fromCharCode(65+answers[q.id]))+'</button>').join('')+'</div><section class="verified-section"><h2>Certificate details</h2><label class="verified-field">Name to print on your certificate<input data-v-name maxlength="80" autocomplete="name" value="'+e(name)+'" placeholder="Your full name" '+(busy?'disabled':'')+'></label><label class="verified-consent"><input type="checkbox" data-v-public '+(publicName?'checked':'')+' '+(busy?'disabled':'')+'><span>Show my certificate name to anyone with its verification link. Optional; off by default.</span></label><p class="academy-note">Your name is printed on your own certificate regardless of this setting. Public verification otherwise shows only course, date and code. Review the <a href="./privacy/">privacy notice</a>.</p></section><div class="verified-actions">'+btn('Back to questions','back')+btn(busy?'Submitting…':'Submit assessment','submit',true)+'</div>'+alert());
   host.querySelector('[data-v-action="submit"]').disabled=busy||missing>0||name.trim().length<2;
   if(busy)host.querySelectorAll('[data-v-index]').forEach(b=>b.disabled=true);
  }
  if(phase==='failed')host.innerHTML=shell('<span class="academy-kicker">ASSESSMENT RESULT</span><h1>Keep practicing.</h1><div class="verified-score">'+e(score)+'<span>%</span></div><p>You need 80% to pass. No certificate was issued for this attempt.</p><div class="verified-actions">'+btn('Try another attempt','retry',true)+link('Return to lessons','#/learn')+'</div>'+alert());
  if(phase==='empty')host.innerHTML=shell('<h1>My certificates</h1><div class="verified-empty"><h2>No certificates yet.</h2><p>'+ (issuanceOpen?'Complete Foundations and pass the verified assessment to earn your first certificate.':'Public issuance is not open yet. You can still complete practice and preview the design.')+'</p>'+link('View assessment','#/learn/cases/exam')+'</div>'+alert());
  if(phase==='certificate'){
   if(cert?.revoked){host.innerHTML=shell('<h1>My certificates</h1><p>This certificate has been revoked. Contact the project maintainers for help.</p>');}
   else{host.innerHTML=shell('<span class="academy-kicker">YOUR ACHIEVEMENT</span><h1>My certificates</h1><p>UI/UX Foundations · '+e(cert?.score)+'% on the verified assessment</p><div data-v-art role="status">Preparing certificate…</div><div class="verified-actions">'+btn('Print / save PDF','print',true)+link('Verify online','./verify/?code='+encodeURIComponent(cert.code))+'</div><p class="academy-note">Open the print dialog and choose Save as PDF. Your certificate contains a QR code pointing to its public verification page.</p>'+alert());
    const current=cert;host.querySelector('[data-v-action="print"]').disabled=true;
    import('./certificate-art.js').then(({certificateMarkup})=>{if(disposed||phase!=='certificate'||current!==cert)return;const slot=host.querySelector('[data-v-art]');if(slot){slot.removeAttribute('role');slot.innerHTML=certificateMarkup(current);host.querySelector('[data-v-action="print"]').disabled=false;}}).catch(()=>{if(!disposed&&phase==='certificate'){host.querySelector('[data-v-art]').textContent='Certificate preview failed to load.';error='Reload this page to try again.';const status=host.querySelector('.verified-status');if(status)status.textContent=error;}});
   }
  }
  if(phase==='error')host.innerHTML=shell('<h1>'+pageTitle+'</h1><p>'+e(error||messages.unavailable)+'</p><div class="verified-actions">'+btn('Retry','retry',true)+link('Back to course','#/learn')+'</div>');
  refreshClock();if(move)focus();
 }
 async function call(action,payload){
  try{return await request(action,payload,abort.signal);}catch{return {status:'unavailable'};}
 }
 async function init(){
  if(mode==='preview'){phase='preview';render();return;}
  if(mode==='exam'&&!issuanceOpen){phase='paused';render();return;}
  phase='loading';error='';render();
  try{me=await session();}catch{if(disposed)return;phase='error';error=messages.unavailable;render();return;}
  if(disposed)return;
  if(!me){phase='guest';render();return;}
  if(mode==='exam'){phase='welcome';render();return;}
  const r=await call('list',{});if(disposed)return;
  if(r.status==='ok'&&Array.isArray(r.certificates)){cert=r.certificates[0]||null;phase=cert&&validCode(cert.code)?'certificate':'empty';}
  else{phase=r.status==='unauthorized'?'guest':'error';error=messages[r.status]||messages.unavailable;}render();
 }
 async function start(){
  if(!issuanceOpen){phase='paused';render();return;}
  if(busy)return;busy=true;error='';render();
  const r=await call('start',{});if(disposed)return;
  busy=false;
  if(r.status==='active'&&validAttempt(r)){attempt=r;answers=readDraft();name='';publicName=false;index=attempt.questions.findIndex(q=>answers[q.id]===undefined);phase=index<0?'review':'question';index=Math.max(0,index);render(true);return;}
  if(r.status==='certificate_exists'&&validCode(r.certificate?.code)){cert=r.certificate;phase='certificate';render(true);return;}
  phase=r.status==='issuance_paused'?'paused':r.status==='unauthorized'||r.status==='google_required'?'guest':'welcome';error=messages[r.status]||messages.unavailable;render();
 }
 async function submit(){
  if(busy||count()!==20||name.trim().length<2)return;busy=true;error='';render();
  const r=await call('submit',{attempt_id:attempt.attempt_id,answers,display_name:name.trim(),public_name:publicName});if(disposed)return;
  busy=false;
  if(r.status==='passed'&&validCode(r.certificate?.code)){deleteDraft();cert=r.certificate;phase='certificate';render(true);return;}
  if(r.status==='not_passed'&&Number.isFinite(r.score)){deleteDraft();score=r.score;phase='failed';render(true);return;}
  if(r.status==='issuance_paused'){phase='paused';error=messages.issuance_paused;render(true);return;}
  if(r.status==='expired'||r.status==='not_found'){phase='welcome';error=messages[r.status];render(true);return;}
  if(r.status==='unauthorized'||r.status==='google_required'){phase='guest';error=messages[r.status];render(true);return;}
  error=messages[r.status]||messages.unavailable;render();
 }
 let sampleEpoch=0;
 async function renderSample(){
  const epoch=++sampleEpoch;
  try{
   const {certificateMarkup}=await import('./certificate-art.js');
   if(disposed||phase!=='preview'||epoch!==sampleEpoch)return;
   const slot=host.querySelector('[data-v-art]');
   if(!slot)return;
   slot.removeAttribute('role');
   slot.innerHTML=certificateMarkup({code:'00000000-0000-0000-0000-000000000000',display_name:name.trim()||'Your full name',issued_at:'2026-12-15T00:00:00Z'},{preview:true});
   host.querySelector('[data-v-action="print"]').disabled=false;
  }catch{if(!disposed&&phase==='preview'){const slot=host.querySelector('[data-v-art]');if(slot)slot.textContent='Preview unavailable. Reload to retry.';}}
 }
 host.addEventListener('change',event=>{
  if(phase==='question'&&event.target.matches('input[name="answer"]')){answers[attempt.questions[index].id]=Number(event.target.value);saveDraft();host.querySelector('[data-v-action="next"]').disabled=false;const head=host.querySelector('.verified-exam-head p');if(head)head.textContent=String(index+1).padStart(2,'0')+' / 20 · '+count()+' answered';host.querySelector('progress').value=count();}
  if(phase==='review'&&event.target.matches('[data-v-public]'))publicName=event.target.checked;
 },{signal:abort.signal});
 host.addEventListener('input',event=>{if(phase==='preview'&&event.target.matches('[data-v-preview-name]')){name=event.target.value;void renderSample();return;}if(phase==='review'&&event.target.matches('[data-v-name]')){name=event.target.value;host.querySelector('[data-v-action="submit"]').disabled=busy||count()!==20||name.trim().length<2;}},{signal:abort.signal});
 host.addEventListener('click',event=>{
  const b=event.target.closest('button');if(!b||busy||b.disabled)return;
  if(b.hasAttribute('data-v-index')){index=Number(b.dataset.vIndex);phase='question';error='';render(true);return;}
  switch(b.dataset.vAction){
   case 'login':openLogin();return;
   case 'start':void start();return;
   case 'retry':if(phase==='failed'){phase='welcome';render(true);}else void init();return;
   case 'next':if(answers[attempt.questions[index].id]===undefined)return;if(index===19)phase='review';else index++;error='';render(true);return;
   case 'back':if(phase==='review'){index=19;phase='question';}else index=Math.max(0,index-1);error='';render(true);return;
   case 'submit':void submit();return;
   case 'print':view.print();return;
  }
 },{signal:abort.signal});
 void init();
 return {title:pageTitle,focused:false,updateSettings(){},destroy(){disposed=true;abort.abort();if(timer!==null)view.clearInterval(timer);}};
}
