// Server-only transport. The private question bank lives in Postgres, not this repository.
export const APP_ORIGIN='https://retouch.valliant.works';
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const headersFor=origin=>({'Access-Control-Allow-Origin':origin===APP_ORIGIN?APP_ORIGIN:APP_ORIGIN,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'authorization, apikey, content-type, x-client-info','Access-Control-Max-Age':'600','Vary':'Origin','Cache-Control':'no-store','Content-Type':'application/json; charset=utf-8','X-Content-Type-Options':'nosniff'});
export function createHandler({kind,baseURL,publishableKey,serverKey,issuanceEnabled=false,fetcher=fetch}){
 const rpc=async(name,params)=>{
  const headers={'apikey':serverKey,'Content-Type':'application/json'};
  if(!serverKey.startsWith('sb_secret_'))headers.Authorization='Bearer '+serverKey;
  const response=await fetcher(baseURL+'/rest/v1/rpc/'+name,{method:'POST',headers,body:JSON.stringify(params)});
  if(!response.ok)throw Error('database unavailable');
  return response.json();
 };
 return async req=>{
  const origin=req.headers.get('Origin');
  const headers=headersFor(origin);
  const reply=(body,status=200)=>new Response(JSON.stringify(body),{status,headers});
  if(origin&&origin!==APP_ORIGIN)return reply({status:'origin_not_allowed'},403);
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
  if(req.method!=='POST')return reply({status:'method_not_allowed'},405);
  if(!baseURL||!serverKey||(kind==='assessment'&&!publishableKey))return reply({status:'unavailable'},503);
  try{
   if(Number(req.headers.get('content-length'))>16384)return reply({status:'invalid_request'},413);
   let body;try{const raw=await req.text();if(raw.length>16384)return reply({status:'invalid_request'},413);body=JSON.parse(raw);}catch{return reply({status:'invalid_request'},400);}
   if(!body||typeof body!=='object'||Array.isArray(body))return reply({status:'invalid_request'},400);
   if(kind==='verify'){
    if(typeof body.code!=='string'||!uuid.test(body.code))return reply({status:'invalid_request'},400);
    const result=await rpc('retouch_certificate_verify',{p_code:body.code});
    // Explicit public projection: never expose owner ID, email, score or a private name.
    if(!result?.valid)return reply({valid:false});
    return reply({valid:true,code:result.code,course:result.course,course_version:result.course_version,issued_at:result.issued_at,display_name:result.display_name??null});
   }
   const bearer=req.headers.get('Authorization')||'';
   if(!/^Bearer [^\s]+$/.test(bearer))return reply({status:'unauthorized'},401);
   const auth=await fetcher(baseURL+'/auth/v1/user',{headers:{apikey:publishableKey,Authorization:bearer}});
   if(!auth.ok)return reply({status:'unauthorized'},401);
   const user=await auth.json();
   if(!uuid.test(user?.id||'')||user.app_metadata?.provider!=='google')return reply({status:'google_required'},403);
   // All RPCs derive ownership from the verified session, never from submitted JSON.
   const owner={p_user_id:user.id};
   if(!issuanceEnabled&&['start','submit'].includes(body.action))return reply({status:'issuance_paused'});
   switch(body.action){
    case 'start':return reply(await rpc('retouch_assessment_start',owner));
    case 'list':return reply({status:'ok',certificates:await rpc('retouch_certificates',owner)});
    case 'submit':{
     if(typeof body.attempt_id!=='string'||!uuid.test(body.attempt_id)||typeof body.display_name!=='string'||body.display_name.trim().length<2||body.display_name.trim().length>80||typeof body.public_name!=='boolean'||!body.answers||typeof body.answers!=='object'||Array.isArray(body.answers)||Object.keys(body.answers).length!==20||Object.values(body.answers).some(v=>!Number.isInteger(v)||v<0||v>3))return reply({status:'invalid_request'},400);
     return reply(await rpc('retouch_assessment_submit',{...owner,p_attempt_id:body.attempt_id,p_answers:body.answers,p_display_name:body.display_name.trim(),p_public_name:body.public_name}));
    }
    default:return reply({status:'invalid_request'},400);
   }
  }catch{return reply({status:'unavailable'},503);}
 };
}
