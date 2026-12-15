import assert from 'node:assert/strict';
import {SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY,ACADEMY_ORIGIN} from '../src/academy-config.js';
const call=(name,body)=>fetch(SUPABASE_URL+'/functions/v1/'+name,{method:'POST',headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Origin:ACADEMY_ORIGIN,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(20000)});
const unknown=await call('retouch-verify',{code:'00000000-0000-0000-0000-000000000000'});
assert.equal(unknown.status,200);assert.deepEqual(await unknown.json(),{valid:false});
const invalid=await call('retouch-verify',{code:'not-a-certificate'});assert.equal(invalid.status,400);
const forbidden=await call('retouch-assessment',{action:'start'});assert.equal(forbidden.status,401);
console.log('Live endpoint smoke: unknown code rejected, invalid code rejected, anonymous exam denied.');
