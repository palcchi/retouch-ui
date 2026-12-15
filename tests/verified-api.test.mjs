import test from 'node:test';
import assert from 'node:assert/strict';
import {createHandler,APP_ORIGIN} from '../supabase/functions/_shared/handler.mjs';
const owner='12345678-1234-1234-1234-123456789012';
const other='87654321-4321-4321-4321-210987654321';
const attempt='11111111-2222-3333-4444-555555555555';
const request=(body,token='test-jwt',origin=APP_ORIGIN)=>new Request('https://example.test/functions/v1/retouch-assessment',{method:'POST',headers:{Origin:origin,Authorization:token?'Bearer '+token:'','Content-Type':'application/json'},body:JSON.stringify(body)});
const fixture=(kind='assessment',provider='google',issuanceEnabled=true)=>{
 const calls=[];
 const fn=createHandler({kind,issuanceEnabled,baseURL:'https://backend.test',publishableKey:'public-test',serverKey:'sb_secret_test',fetcher:async(url,options)=>{
  calls.push({url,options});
  if(url.endsWith('/auth/v1/user'))return Response.json({id:owner,app_metadata:{provider}});
  const body=JSON.parse(options.body);
  if(url.endsWith('retouch_certificate_verify'))return Response.json({valid:true,code:body.p_code,course:'UI/UX Foundations',issued_at:'2026-12-15',display_name:null,user_id:owner,score:100});
  return Response.json({status:'active',attempt_id:attempt});
 }});
 return {fn,calls};
};
test('assessment derives ownership exclusively from verified Google session',async()=>{
 const {fn,calls}=fixture();
 const r=await fn(request({action:'start',user_id:other,p_user_id:other}));
 assert.equal(r.status,200);
 assert.equal(calls.length,2);
 assert.deepEqual(JSON.parse(calls[1].options.body),{p_user_id:owner});
 assert.equal(calls[1].options.headers.apikey,'sb_secret_test');
 assert.equal(calls[1].options.headers.Authorization,undefined);
});
test('assessment denies missing token, non-Google session, foreign browser origin and malformed submission',async()=>{
 const a=fixture();assert.equal((await a.fn(request({action:'start'},''))).status,401);
 assert.equal((await a.fn(request({action:'start'},'test','https://other.test'))).status,403);
 assert.equal(a.calls.length,0);
 const b=fixture('assessment','email');assert.equal((await b.fn(request({action:'start'}))).status,403);assert.equal(b.calls.length,1);
 assert.equal((await a.fn(request({action:'submit',attempt_id:attempt,answers:{},display_name:'Learner',public_name:false}))).status,400);
 assert.equal(a.calls.filter(c=>c.url.includes('/rpc/')).length,0);
});
test('public verification accepts only an exact code and projects no owner or score',async()=>{
 const {fn,calls}=fixture('verify');
 const r=await fn(request({code:attempt},''));
 const data=await r.json();
 assert.equal(r.status,200);assert.equal(data.valid,true);assert.equal(data.display_name,null);
 assert.equal('user_id' in data,false);assert.equal('score' in data,false);
 assert.equal(calls.length,1);
 assert.deepEqual(JSON.parse(calls[0].options.body),{p_code:attempt});
 assert.equal((await fn(request({code:'list'},''))).status,400);
});

test('release hold blocks authenticated start and submit without modifying database while allowing list',async()=>{
 const {fn,calls}=fixture('assessment','google',false);
 for(const action of ['start','submit']){
  const r=await fn(request({action}));assert.equal(r.status,200);assert.deepEqual(await r.json(),{status:'issuance_paused'});
 }
 assert.equal(calls.filter(c=>c.url.includes('/rpc/')).length,0);
 const r=await fn(request({action:'list'}));assert.equal(r.status,200);assert.equal(calls.filter(c=>c.url.includes('/rpc/retouch_certificates')).length,1);
});
