import {mountAcademy,normalizeProgress} from './academy.js';

export const GOOGLE_CLIENT_ID='181642176251-rc6grm05g5gsve7i4vjc7q1c5ftjso45.apps.googleusercontent.com';
export const SUPABASE_URL='https://bmluwmpdcdgnmslyhjje.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY='sb_publishable_JV4bN6Hvd1HT_TnmHOEwcg_yWWaDOH3';
const SDK='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0';
const GIS='https://accounts.google.com/gsi/client';
const VERSION='foundations-v1';
const GUEST_KEY='retouch.academy.v1';
const enabledOrigins=new Set(['https://retouch.valliant.works']);
const scripts=new Map();
let clientPromise;
function script(doc,url){
 if(scripts.has(url))return scripts.get(url);
 const promise=new Promise((resolve,reject)=>{
  const s=doc.createElement('script');s.src=url;s.async=true;
  const timeout=doc.defaultView.setTimeout(()=>fail(),15000);
  function fail(){doc.defaultView.clearTimeout(timeout);s.remove();reject(new Error('Unable to load sign-in service.'));}
  s.onload=()=>{doc.defaultView.clearTimeout(timeout);resolve();};s.onerror=fail;doc.head.append(s);
 });
 scripts.set(url,promise);promise.catch(()=>scripts.delete(url));return promise;
}
async function getClient(doc){
 if(!clientPromise){clientPromise=(async()=>{await script(doc,SDK);
  return doc.defaultView.supabase.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false,storageKey:'retouch.auth.v1'}});
 })();clientPromise.catch(()=>{clientPromise=null;});}
 return clientPromise;
}
export async function createNonce(crypto){
 const bytes=crypto.getRandomValues(new Uint8Array(32));
 const raw=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));
 return {raw,hashed:Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')};
}
const read=(view,key)=>{try{return normalizeProgress(JSON.parse(view.localStorage.getItem(key)||'{}'));}catch{return {completed:[]};}};
const put=(view,key,state)=>{try{view.localStorage.setItem(key,JSON.stringify(normalizeProgress(state)));return true;}catch{return false;}};
const merge=(...states)=>normalizeProgress({completed:states.flatMap(s=>s?.completed||[])});
export const accountKey=id=>GUEST_KEY+'.'+id;
export function mountAcademyAccount(host,options={}){
 const doc=host.ownerDocument,view=doc.defaultView;
 let disposed=false,inner=null,subscription=null,client=null,user=null,accountState={completed:[]},syncFailed=false,signing=false;
 const abort=new view.AbortController();
 const overview=!options.lessonId||!['fundamentals','hierarchy','layout','components','motion','accessibility','flows','assessment'].includes(options.lessonId);
 const supported=enabledOrigins.has(view.location.origin);
 function status(message){const el=host.querySelector('[data-academy-account-status]');if(el)el.textContent=message;}
 function show(state,account){
  if(disposed)return;inner?.destroy();inner=mountAcademy(host,{...options,account});
 }
 async function sync(state){
  if(!user||!client)return;
  const id=user.id;accountState=merge(accountState,state);put(view,accountKey(id),accountState);
  const snapshot=accountState.completed;
  if(!snapshot.length)return;
  const rows=snapshot.map(case_id=>({user_id:id,course_version:VERSION,case_id}));
  try{
   const {error}=await client.from('academy_progress').upsert(rows,{onConflict:'user_id,course_version,case_id',ignoreDuplicates:true});
   if(error)throw error;
   if(!disposed&&user?.id===id){syncFailed=false;status('Progress synced to your Google account.');}
  }catch{if(!disposed&&user?.id===id){syncFailed=true;status('Cloud sync unavailable. Your local account progress is retained.');options.notify?.('Progress saved locally; cloud sync will retry next time.');}}
 }
 function accountPanel(node){
  if(!overview||!node||disposed)return;
  node.innerHTML='';
  const section=doc.createElement('section');section.className='academy-account-panel';
  const heading=doc.createElement('strong');heading.textContent=user?'Your learning account':'Save your progress';
  const msg=doc.createElement('p');msg.dataset.academyAccountStatus='';msg.setAttribute('role','status');
  msg.textContent=user?(syncFailed?'Cloud sync unavailable. Local progress retained.':'Learn across devices with your Google account.'):'Continue as a guest or sign in with Google.';
  section.append(heading,msg);node.append(section);
  if(user){
   const email=doc.createElement('small');email.textContent=user.email||'Google account';section.append(email);
   if(read(view,GUEST_KEY).completed.length){
    const importButton=doc.createElement('button');importButton.className='academy-secondary';importButton.textContent='Import guest progress';
    importButton.onclick=async()=>{importButton.disabled=true;await sync(read(view,GUEST_KEY));if(!disposed&&!syncFailed){try{view.localStorage.removeItem(GUEST_KEY);}catch{}show(accountState,makeAccount());}else if(!disposed)importButton.disabled=false;};section.append(importButton);
   }
   const logout=doc.createElement('button');logout.className='academy-secondary';logout.textContent='Sign out';
   logout.onclick=async()=>{logout.disabled=true;try{const {error}=await client.auth.signOut({scope:'local'});if(error)throw error;view.google?.accounts?.id?.disableAutoSelect();view.location.reload();}catch{logout.disabled=false;status('Could not sign out. Please retry.');}};section.append(logout);
  }else if(client&&supported){
   const activate=doc.createElement('button');activate.className='academy-secondary';activate.textContent='Sign in with Google';section.append(activate);
   activate.onclick=async()=>{
    activate.disabled=true;status('Loading Google sign-in…');
    try{
     await script(doc,GIS);const nonce=await createNonce(view.crypto);
     if(disposed||!section.isConnected)return;
     const box=doc.createElement('div');box.className='academy-google-button';section.append(box);
     view.google.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID,nonce:nonce.hashed,ux_mode:'popup',auto_select:false,callback:async response=>{
      if(disposed||signing||!response.credential)return;
      signing=true;status('Signing in…');
      try{
       const {error}=await client.auth.signInWithIdToken({provider:'google',token:response.credential,nonce:nonce.raw});
       if(error)throw error;
       if(!disposed)view.location.reload();
      }catch{signing=false;box.remove();activate.hidden=false;activate.disabled=false;status('Google sign-in failed. Try again.');}
     }});
     view.google.accounts.id.renderButton(box,{theme:'outline',size:'large',text:'continue_with',shape:'rectangular',width:Math.max(200,Math.min(280,section.clientWidth-12))});
     activate.hidden=true;status('Choose your Google account.');
    }catch{section.querySelector('.academy-google-button')?.remove();activate.hidden=false;activate.disabled=false;status('Google sign-in is unavailable. You can still learn as a guest.');}
   };
  }else{msg.textContent=supported?'Account service is unavailable. Reload to retry; guest practice remains available.':'Google sign-in is available on the configured Retouch UI website.';}
 }
 function makeAccount(){return {userId:user?.id||null,progress:user?accountState:undefined,onProgress:sync,renderAccount:accountPanel};}
 async function init(){
  if(!supported){show(null,makeAccount());return;}
  host.innerHTML='<p role="status" class="academy-note">Opening your learning space…</p>';
  try{
   client=await getClient(doc);
   if(disposed)return;
   const {data,error}=await client.auth.getSession();
   if(error)throw error;
   if(data.session){
    const checked=await client.auth.getUser();
    if(checked.error||!checked.data.user)throw new Error('Session verification failed.');
    user=checked.data.user;
    if(user.app_metadata?.provider!=='google'){await client.auth.signOut({scope:'local'});user=null;throw new Error('Google account required.');}
    accountState=read(view,accountKey(user.id));
    try{const {data:rows,error:loadError}=await client.from('academy_progress').select('case_id').eq('user_id',user.id).eq('course_version',VERSION);
     if(loadError)throw loadError;accountState=merge(accountState,{completed:rows.map(r=>r.case_id)});put(view,accountKey(user.id),accountState);
    }catch{syncFailed=true;}
    if(disposed)return;
   }
   const result=client.auth.onAuthStateChange((event,session)=>{if(!disposed&&((event==='SIGNED_OUT'&&user)||(event==='SIGNED_IN'&&session?.user?.id!==user?.id)))view.setTimeout(()=>view.location.reload(),0);});
   subscription=result.data.subscription;
  }catch{client=null;user=null;syncFailed=true;}
  if(disposed)return;
  show(accountState,makeAccount());if(user)void sync(accountState);
 }
 void init();
 return {title:'UI/UX Foundations',focused:!overview,updateSettings(){inner?.updateSettings();},destroy(){disposed=true;abort.abort();subscription?.unsubscribe();inner?.destroy();}};
}
