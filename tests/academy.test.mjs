import test from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto,createHash} from 'node:crypto';
import {JSDOM} from 'jsdom';
import {modules,courseProgram} from '../src/academy-data.js';
import {reviewCases,passingScore} from '../src/academy-review.js';
import {mountAcademy,normalizeProgress,practicePass,reviewScore,correctOrder,shuffledReview} from '../src/academy.js';
import {createNonce,accountKey,mountNavbarAccount,mountAcademyAccount,hasStoredSession} from '../src/academy-account.js';

test('70 practice cases and 20 separate review questions',()=>{
 const cases=modules.flatMap(m=>m.cases);
 assert.equal(cases.length,70);assert.equal(modules.length,7);
 assert.equal(new Set(cases.map(q=>q.id)).size,70);
 assert.equal(reviewCases.length,20);assert.equal(passingScore,80);
 assert.equal(new Set(reviewCases.map(q=>q.id)).size,20);
 assert.equal(courseProgram.length,4);
 for(const q of cases.filter(q=>q.options.length)){assert.equal(q.options.length,4);assert.ok(practicePass(q,q.answer));}
 assert.equal(reviewScore(Object.fromEntries(reviewCases.map(q=>[q.id,q.answer]))),100);
 assert.equal(reviewScore(Object.fromEntries(reviewCases.slice(0,16).map(q=>[q.id,q.answer]))),80);
 assert.deepEqual(normalizeProgress({completed:['fundamentals-1','fundamentals-1','invalid']}),{completed:['fundamentals-1']});
 assert.ok(practicePass({kind:'order'},correctOrder));
});
test('nonce is random and matches Supabase SHA-256 verification',async()=>{
 const a=await createNonce(webcrypto),b=await createNonce(webcrypto);
 assert.notEqual(a.raw,b.raw);assert.equal(a.raw.length,64);
 assert.equal(a.hashed,createHash('sha256').update(a.raw).digest('hex'));
});
test('account practice progress is isolated from guest and another account',()=>{
 const dom=new JSDOM('<main></main>',{url:'https://retouch.valliant.works/'});
 const {window}=dom;const host=window.document.querySelector('main');
 window.localStorage.setItem('retouch.academy.v1',JSON.stringify({completed:['fundamentals-2']}));
 let panel=false,changes=null;
 const controller=mountAcademy(host,{lessonId:'fundamentals',account:{userId:'learner-a',progress:{completed:[]},renderAccount:()=>{panel=true;},onProgress:s=>{changes=structuredClone(s);}}});
 try{
  const answer=host.querySelector('[data-choice="1"]');assert.ok(answer);
  answer.click();host.querySelector('[data-check]').click();
  assert.deepEqual(changes,{completed:['fundamentals-1']});
  assert.deepEqual(JSON.parse(window.localStorage.getItem(accountKey('learner-a'))),{completed:['fundamentals-1']});
  assert.equal(window.localStorage.getItem(accountKey('learner-b')),null);
  assert.deepEqual(JSON.parse(window.localStorage.getItem('retouch.academy.v1')),{completed:['fundamentals-2']});
  assert.equal(panel,true);
 }finally{controller.destroy();window.close();}
});

test('navbar account dialog remains reachable on unconfigured origins without loading Google',async()=>{
 const dom=new JSDOM('<button data-site-account><span data-account-avatar></span><span data-account-label></span></button>',{url:'https://example.test/'});
 const button=dom.window.document.querySelector('button');
 const {dialog}=mountNavbarAccount(button);
 dialog.showModal=()=>{dialog.setAttribute('open','');};
 dialog.close=()=>{dialog.removeAttribute('open');dialog.dispatchEvent(new dom.window.Event('close'));};
 assert.equal(button.getAttribute('aria-label'),'Log in');
 await button.onclick();
 assert.equal(button.getAttribute('aria-expanded'),'true');
 assert.match(dialog.textContent,/Sign-in is available at retouch.valliant.works/);
 assert.equal(dialog.querySelector('a').href,'https://retouch.valliant.works/');
 dialog.querySelector('[data-account-close]').click();
 assert.equal(button.getAttribute('aria-expanded'),'false');
 assert.equal(dom.window.document.querySelectorAll('script').length,0);
 dom.window.close();
});

test('visual comparison set covers thirty additional authored cases and preserves answer keys',async()=>{
 const {visualCases,renderVisualCase}=await import('../src/academy-visuals.js');
 const {caseHint}=await import('../src/academy-hints.js');
 const cases=modules.flatMap(m=>m.cases);
 assert.equal(Object.keys(visualCases).length,30);
 assert.equal(cases.filter(q=>q.kind!=='choice'||visualCases[q.id]).length,42);
 for(const q of cases){
  assert.ok(caseHint(q.id).length>12);
  if(!visualCases[q.id])continue;
  const entry=visualCases[q.id];
  assert.equal(q.kind,'choice');assert.equal(entry.versions.length,4);
  const previews=entry.versions.map((_,i)=>renderVisualCase(q.id,i,String));
  assert.equal(new Set(previews).size,4);
 }
});
test('shuffled practice assessment scores against the displayed answers',()=>{
 const cases=shuffledReview(()=>.37);
 assert.equal(cases.length,20);
 assert.notDeepEqual(cases.map(q=>q.id),reviewCases.map(q=>q.id));
 for(const q of cases){const original=reviewCases.find(x=>x.id===q.id);assert.equal(q.options[q.answer],original.options[original.answer]);}
 assert.equal(reviewScore(Object.fromEntries(cases.map(q=>[q.id,q.answer])),cases),100);
});

test('guests can immediately enter Academy on the configured origin without loading authentication scripts',()=>{
 const dom=new JSDOM('<main></main>',{url:'https://retouch.valliant.works/'});
 const host=dom.window.document.querySelector('main');
 const mounted=mountAcademyAccount(host);
 try{
  assert.equal(hasStoredSession(dom.window),false);
  assert.ok(host.querySelector('.academy-overview'));
  assert.equal(dom.window.document.querySelectorAll('script').length,0);
  assert.match(host.textContent,/Continue as a guest/);
 }finally{mounted.destroy();dom.window.close();}
});
