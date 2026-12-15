import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {mountVerifiedAcademy,normalizeDraft,validAttempt} from '../src/academy-verified.js';
import {mountVerification} from '../src/certificate-verify.js';
import {certificateQR,certificateMarkup,certificateNameDensity} from '../src/certificate-art.js';
import {verificationURL} from '../src/academy-verified-api.js';
const owner='11111111-2222-3333-4444-555555555555';
const id='00000000-1111-2222-3333-444444444444';
const certificate={code:'00000000-0000-0000-0000-000000000001',display_name:'QA <Learner>',score:80,issued_at:'2026-12-15T00:00:00Z',revoked:false};
const attempt={status:'active',attempt_id:id,expires_at:'2099-01-01T00:00:00Z',questions:Array.from({length:20},(_,i)=>({id:'q'+i,context:'QA fixture',prompt:'Question '+(i+1),options:['Alpha','Beta','Gamma','Delta']}))};
const tick=()=>new Promise(resolve=>setImmediate(resolve));
function fixture(mode='exam',signed=true,submit={status:'passed',score:80,certificate}){
 const dom=new JSDOM('<main></main>',{url:'https://retouch.valliant.works/'});
 const host=dom.window.document.querySelector('main'),calls=[];
 let login=false;
 const controller=mountVerifiedAcademy(host,{mode,issuanceOpen:true,session:async()=>signed?{id:owner}:null,request:async(action,payload)=>{calls.push({action,payload});return action==='start'?attempt:action==='list'?{status:'ok',certificates:[]}:submit;},openLogin:()=>{login=true;}});
 const click=action=>host.querySelector('[data-v-action="'+action+'"]').click();
 return {dom,host,calls,click,login:()=>login,close:()=>{controller.destroy();dom.window.close();}};
}
test('invalid snapshots and drafts cannot expose correct answers or unknown choices',()=>{
 assert.ok(validAttempt(attempt));
 assert.equal(validAttempt({...attempt,questions:attempt.questions.map(q=>({...q,correct:1}))}),false);
 assert.deepEqual(normalizeDraft({q0:2,q1:5,q2:'1',unknown:0},attempt.questions),{q0:2});
});
test('guest exam entry remains reachable without an authenticated request',async()=>{
 const f=fixture('exam',false);try{await tick();assert.match(f.host.textContent,/Sign in with Google/);f.click('login');assert.ok(f.login());assert.equal(f.calls.length,0);}finally{f.close();}
});
test('verified assessment submits 20 saved answers with name privacy by default',async()=>{
 const f=fixture();try{
  await tick();f.click('start');await tick();
  for(let i=0;i<20;i++){f.host.querySelector('input[name=answer][value="1"]').click();f.click('next');}
  assert.match(f.host.textContent,/20 of 20 questions answered/);
  const draftKey='retouch.exam.draft.v1.'+owner+'.'+id;
  assert.equal(Object.keys(JSON.parse(f.dom.window.localStorage.getItem(draftKey))).length,20);
  assert.equal(f.host.querySelector('[data-v-public]').checked,false);
  const name=f.host.querySelector('[data-v-name]');name.value='QA Learner';name.dispatchEvent(new f.dom.window.Event('input',{bubbles:true}));
  f.click('submit');await tick();await tick();
  const payload=f.calls.find(c=>c.action==='submit').payload;
  assert.equal(payload.public_name,false);assert.equal(Object.keys(payload.answers).length,20);assert.equal(payload.attempt_id,id);
  assert.equal(f.dom.window.localStorage.getItem(draftKey),null);
  assert.match(f.host.textContent,/My certificates/);
 }finally{f.close();}
});
test('certificate list empty state is not a fake achievement',async()=>{
 const f=fixture('certificates');try{await tick();assert.match(f.host.textContent,/No certificates yet/);assert.equal(f.host.querySelector('.certificate-sheet'),null);assert.deepEqual(f.calls.map(c=>c.action),['list']);}finally{f.close();}
});
test('QR uses the real verification URL and certificate names remain escaped',()=>{
 assert.equal(verificationURL(certificate.code),'https://retouch.valliant.works/verify/?code='+certificate.code);
 const svg=certificateQR(certificate.code);assert.match(svg,/<svg viewBox="0 0 \d+ \d+"/);assert.match(svg,/<path d="M/);
 const html=certificateMarkup(certificate);assert.match(html,/QA &lt;Learner&gt;/);assert.doesNotMatch(html,/<Learner>/);assert.match(html,/verify\/\?code=/);
 assert.throws(()=>certificateMarkup({...certificate,revoked:true}));
});
test('public verification renders only public data and recovers from an unknown code',async()=>{
 const dom=new JSDOM('<main><form><input><button>Verify</button></form><p data-verify-status></p><div data-verify-result></div></main>',{url:'https://retouch.valliant.works/verify/'});
 const host=dom.window.document.querySelector('main');const f=mountVerification(host,{lookup:async code=>code===certificate.code?{valid:true,code,course:'UI/UX Foundations',issued_at:certificate.issued_at,display_name:null}:{valid:false}});
 try{await f.verify(certificate.code);assert.match(host.textContent,/Certificate verified/);assert.match(host.textContent,/not to display their name/);await f.verify(id);assert.match(host.textContent,/No active certificate/);assert.equal(host.querySelector('[data-verify-result]').textContent,'');}finally{dom.window.close();}
});

test('certificate uses exact brand, centered name hierarchy and a short visible address',()=>{
 const doc=new JSDOM(certificateMarkup(certificate)).window.document;
 assert.equal(doc.querySelector('.certificate-wordmark').textContent,'retouch ui');
 assert.equal(doc.querySelector('.certificate-name').textContent,certificate.display_name);
 assert.equal(doc.querySelector('.certificate-verification a').textContent,'retouch.valliant.works/verify');
 assert.equal(doc.querySelector('.certificate-verification a').href,verificationURL(certificate.code));
 assert.equal(certificateNameDensity('A'.repeat(80)),'extended');
 assert.equal(certificateNameDensity('Short name'),'short');
 const sample=certificateMarkup(certificate,{preview:true});assert.match(sample,/DESIGN PREVIEW — NOT ISSUED/);
 doc.defaultView.close();
});
test('public exam is paused without loading account or starting a request',()=>{
 const dom=new JSDOM('<main></main>',{url:'https://retouch.valliant.works/'});
 const host=dom.window.document.querySelector('main');
 const controller=mountVerifiedAcademy(host,{mode:'exam',session:()=>{throw Error('unexpected session');},request:()=>{throw Error('unexpected request');}});
 try{assert.match(host.textContent,/Public certificate issuance is not open yet/);assert.equal(host.querySelector('[data-v-action="start"]'),null);assert.ok(host.querySelector('a[href="#/learn/cases/certificate-preview"]'));}
 finally{controller.destroy();dom.window.close();}
});
