import {SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY,ACADEMY_ORIGIN} from './academy-config.js';
export const validCode=code=>typeof code==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(code);
export function verificationURL(code){if(!validCode(code))throw Error('Invalid certificate ID');return ACADEMY_ORIGIN+'/verify/?code='+encodeURIComponent(code);}
async function call(name,body,{token,signal,fetcher=fetch}={}){
 const headers={'apikey':SUPABASE_PUBLISHABLE_KEY,'Content-Type':'application/json'};
 if(token)headers.Authorization='Bearer '+token;
 const r=await fetcher(SUPABASE_URL+'/functions/v1/'+name,{method:'POST',headers,body:JSON.stringify(body),signal,cache:'no-store'});
 let data;try{data=await r.json();}catch{throw Error('Service unavailable');}
 if(r.status===401)return {status:'unauthorized'};
 if(r.status===403)return {status:data.status||'unauthorized'};
 if(!r.ok)throw Error('Service unavailable');
 if(!data||typeof data!=='object')throw Error('Invalid response');
 return data;
}
export function assessmentRequest(action,payload,token,options={}){return call('retouch-assessment',{...payload,action},{...options,token});}
export function verifyCertificate(code,options={}){if(!validCode(code))return Promise.resolve({valid:false});return call('retouch-verify',{code},options);}
