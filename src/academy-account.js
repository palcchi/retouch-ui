import {mountDesignSystems} from './design-systems.js';
import {mountLearningDashboard} from './learning-dashboard.js';
import {normalizeDesignProgress,designProgressKey,designModules} from './design-systems-data.js';
import {mountAcademy,normalizeProgress} from './academy.js';

import {GOOGLE_CLIENT_ID,SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY,ACADEMY_ORIGIN} from './academy-config.js';
export {GOOGLE_CLIENT_ID,SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY};
import {mountVerifiedAcademy} from './academy-verified.js';
import {assessmentRequest} from './academy-verified-api.js';
const SDK='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0';
const GIS='https://accounts.google.com/gsi/client';
const VERSION='foundations-v1';
const DESIGN_VERSION='design-systems-v1';
const GUEST_KEY='retouch.academy.v1';
const AUTH_KEY='retouch.auth.v1';
// Storage only decides whether a session check is needed. It never authorizes access.
export function hasStoredSession(view){try{return Boolean(view.localStorage.getItem(AUTH_KEY));}catch{return true;}}
const enabledOrigins=new Set([ACADEMY_ORIGIN]);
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
  return doc.defaultView.supabase.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false,storageKey:AUTH_KEY}});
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
const readDesign=(view,id)=>{try{return normalizeDesignProgress(JSON.parse(view.localStorage.getItem(designProgressKey(id))||'{}'));}catch{return {completed:[]};}};
const putDesign=(view,id,state)=>{try{view.localStorage.setItem(designProgressKey(id),JSON.stringify(normalizeDesignProgress(state)));return true;}catch{return false;}};
const mergeDesign=(...states)=>normalizeDesignProgress({completed:states.flatMap(s=>s?.completed||[])});
export function splitLearningProgress(rows){
 const ordered=Array.isArray(rows)?rows:[];
 return {foundations:normalizeProgress({completed:ordered.filter(r=>r.course_version===VERSION).map(r=>r.case_id)}),design:normalizeDesignProgress({completed:ordered.filter(r=>r.course_version===DESIGN_VERSION).map(r=>r.case_id)})};
}
export function mountAcademyAccount(host,options={}){
 const doc=host.ownerDocument,view=doc.defaultView;
 if(['exam','certificates','certificate-preview'].includes(options.lessonId)){
  let owner=null,sub=null,closed=false;
  const session=async()=>{
   if(!enabledOrigins.has(view.location.origin)||!hasStoredSession(view))return null;
   const client=await getClient(doc);
   if(closed)return null;
   if(!sub){const result=client.auth.onAuthStateChange((event,next)=>{if(!closed&&owner&&(event==='SIGNED_OUT'||event==='SIGNED_IN'&&next?.user?.id!==owner))view.setTimeout(()=>{if(!closed)view.location.reload();},0);});sub=result.data.subscription;}
   const {data,error}=await client.auth.getSession();if(error)throw error;
   if(!data.session)return null;
   const checked=await client.auth.getUser();
   if(checked.error)throw checked.error;
   const user=checked.data.user;
   if(closed||!user||user.app_metadata?.provider!=='google'||(owner&&owner!==user.id))return null;
   owner=user.id;return {id:user.id,token:data.session.access_token};
  };
  const mounted=mountVerifiedAcademy(host,{mode:options.lessonId==='certificate-preview'?'preview':options.lessonId,session,request:async(action,payload,signal)=>{
   const current=await session();if(!current)return {status:'unauthorized'};
   return assessmentRequest(action,payload,current.token,{signal,fetcher:view.fetch.bind(view)});
  },openLogin:()=>doc.querySelector('[data-site-account]')?.click()});
  return {...mounted,destroy(){closed=true;sub?.unsubscribe();mounted.destroy();}};
 }
 let disposed=false,inner=null,subscription=null,client=null,user=null,accountState={completed:[]},designState={completed:[]},syncFailed=false;
 const pending=new Set();const failedVersions=new Set();let loadingFailed=false;
 const abort=new view.AbortController();
 const isDesign=options.lessonId==='ui-design'||designModules.some(m=>m.id===options.lessonId);
 const isDashboard=options.lessonId==='dashboard';
 const overview=!options.lessonId||!['fundamentals','hierarchy','layout','components','motion','accessibility','flows','assessment'].includes(options.lessonId);
 const supported=enabledOrigins.has(view.location.origin);
 function status(message){const el=host.querySelector('[data-academy-account-status]');if(el)el.textContent=message;}
 function show(state,account){
  if(disposed)return;inner?.destroy();inner=(isDashboard?mountLearningDashboard:isDesign?mountDesignSystems:mountAcademy)(host,{...options,account});
 }
 async function syncVersion(version,state){
  if(!user||!client)return false;
  const id=user.id;
  const isDesignVersion=version===DESIGN_VERSION;
  if(isDesignVersion){designState=mergeDesign(designState,state);putDesign(view,id,designState);}
  else{accountState=merge(accountState,state);put(view,accountKey(id),accountState);}
  const snapshot=(isDesignVersion?designState:accountState).completed;
  if(!snapshot.length)return true;
  const operation={version};pending.add(operation);
  try{
   const rows=snapshot.map(case_id=>({user_id:id,course_version:version,case_id}));
   const {error}=await client.from('academy_progress').upsert(rows,{onConflict:'user_id,course_version,case_id',ignoreDuplicates:true});
   if(error)throw error;
   failedVersions.delete(version);
   return true;
  }catch{
   failedVersions.add(version);
   if(!disposed&&user?.id===id)options.notify?.('Progress saved locally; cloud sync will retry next time.');
   return false;
  }finally{
   pending.delete(operation);syncFailed=loadingFailed||failedVersions.size>0;
   if(!disposed&&user?.id===id)status(syncFailed?'Cloud sync unavailable. Your local account progress is retained.':pending.size?'Syncing progress…':'Progress synced to your Google account.');
  }
 }
 const sync=state=>syncVersion(VERSION,state);
 const syncDesign=state=>syncVersion(DESIGN_VERSION,state);
 async function loadProgress(){
  const {data:rows,error}=await client.from('academy_progress').select('case_id,course_version,completed_at').eq('user_id',user.id).in('course_version',[VERSION,DESIGN_VERSION]).order('completed_at',{ascending:true});
  if(error)throw error;
  const result=splitLearningProgress(rows);
  accountState=merge(result.foundations,accountState);designState=mergeDesign(result.design,designState);
  put(view,accountKey(user.id),accountState);putDesign(view,user.id,designState);
  loadingFailed=false;syncFailed=failedVersions.size>0;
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
   if(read(view,GUEST_KEY).completed.length||readDesign(view,null).completed.length){
    const importButton=doc.createElement('button');importButton.className='academy-secondary';importButton.textContent='Import guest progress';
    importButton.onclick=async()=>{
     importButton.disabled=true;
     const [foundationOK,designOK]=await Promise.all([sync(read(view,GUEST_KEY)),syncDesign(readDesign(view,null))]);
     if(!disposed){try{if(foundationOK)view.localStorage.removeItem(GUEST_KEY);if(designOK)view.localStorage.removeItem(designProgressKey());}catch{}show(accountState,makeAccount());}
    };section.append(importButton);
   }
   const cert=doc.createElement('a');cert.href='#/learn/cases/certificates';cert.className='academy-secondary';cert.textContent='My certificates';section.append(cert);
   if(syncFailed){const retry=doc.createElement('button');retry.className='academy-secondary';retry.textContent='Retry sync';retry.onclick=async()=>{retry.disabled=true;try{await loadProgress();}catch{loadingFailed=true;syncFailed=true;}await Promise.all([sync(accountState),syncDesign(designState)]);if(!disposed)show(accountState,makeAccount());};section.append(retry);}
   const logout=doc.createElement('button');logout.className='academy-secondary';logout.textContent='Sign out';
   logout.onclick=async()=>{logout.disabled=true;try{const {error}=await client.auth.signOut({scope:'local'});if(error)throw error;view.google?.accounts?.id?.disableAutoSelect();view.location.reload();}catch{logout.disabled=false;status('Could not sign out. Please retry.');}};section.append(logout);
  }else if(supported){
   const activate=doc.createElement('button');activate.className='academy-secondary';activate.textContent='Sign in with Google';section.append(activate);
   activate.onclick=()=>doc.querySelector('[data-site-account]')?.click();
  }else{msg.textContent=supported?'Account service is unavailable. Reload to retry; guest practice remains available.':'Google sign-in is available on the configured Retouch UI website.';}
 }
 function makeAccount(){return {userId:user?.id||null,progress:user?accountState:undefined,designProgress:user?designState:undefined,onProgress:sync,onDesignProgress:syncDesign,renderAccount:accountPanel};}
 async function init(){
  if(!supported||!hasStoredSession(view)){show(null,makeAccount());return;}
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
    accountState=read(view,accountKey(user.id));designState=readDesign(view,user.id);
    try{await loadProgress();}catch{loadingFailed=true;syncFailed=true;}
    if(disposed)return;
   }
   const result=client.auth.onAuthStateChange((event,session)=>{if(!disposed&&((event==='SIGNED_OUT'&&user)||(event==='SIGNED_IN'&&session?.user?.id!==user?.id)))view.setTimeout(()=>{if(!disposed)view.location.reload();},0);});
   subscription=result.data.subscription;
  }catch{client=null;user=null;syncFailed=true;}
  if(disposed)return;
  show(accountState,makeAccount());if(user)void Promise.all([sync(accountState),syncDesign(designState)]);
 }
 void init();
 return {title:isDashboard?'My learning':isDesign?'UI Design & Design Systems':'UI/UX Foundations',focused:!overview,updateSettings(){inner?.updateSettings();},destroy(){disposed=true;abort.abort();subscription?.unsubscribe();inner?.destroy();}};
}

/** Global entry point; keep Google credentials out of app storage and preserve the current route. */
export function mountNavbarAccount(button,{notify=()=>{}}={}){
 const doc=button.ownerDocument,view=doc.defaultView;
 let user=null,client=null,opened=0,busy=false;
 const supported=enabledOrigins.has(view.location.origin);
 const dialog=doc.createElement('dialog');
 dialog.className='site-account-dialog';dialog.setAttribute('aria-labelledby','site-account-title');
 dialog.innerHTML='<header><h2 id="site-account-title">Your account</h2><button type="button" data-account-close aria-label="Close account">×</button></header><div data-account-body></div><p data-account-status role="status"></p>';
 doc.body.append(dialog);
 const body=dialog.querySelector('[data-account-body]'),status=dialog.querySelector('[data-account-status]');
 const say=t=>{status.textContent=t;};
 function paintButton(){
  const label=user?'Account':'Log in';
  button.querySelector('[data-account-label]').textContent=label;
  button.setAttribute('aria-label',label);
  button.classList.toggle('is-signed-in',Boolean(user));
  button.querySelector('[data-account-avatar]').textContent=user?(user.email||'U').slice(0,1).toUpperCase():'';
 }
 async function refresh(){
  if(!supported)return null;
  client=await getClient(doc);
  const {data,error}=await client.auth.getSession();
  if(error)throw error;
  if(!data.session){user=null;paintButton();return null;}
  const result=await client.auth.getUser();
  if(result.error)throw result.error;
  user=result.data.user?.app_metadata?.provider==='google'?result.data.user:null;
  paintButton();return user;
 }
 function action(text,fn){const b=doc.createElement('button');b.type='button';b.className='academy-secondary';b.textContent=text;b.onclick=fn;return b;}
 async function render(epoch){
  if(epoch!==opened||!dialog.open)return;
  body.replaceChildren();say('');
  if(!supported){say('Sign-in is available at retouch.valliant.works.');const link=doc.createElement('a');link.href='https://retouch.valliant.works/';link.textContent='Open Retouch UI';body.append(link);return;}
  if(user){
   const email=doc.createElement('p');email.className='site-account-email';email.textContent=user.email||'Google account';
   const link=doc.createElement('a');link.href='#/learn/cases/dashboard';link.textContent='My learning';link.className='academy-secondary';link.onclick=()=>dialog.close();
   const logout=action('Sign out',async()=>{logout.disabled=true;try{const {error}=await client.auth.signOut({scope:'local'});if(error)throw error;view.google?.accounts?.id?.disableAutoSelect();view.location.reload();}catch{logout.disabled=false;say('Could not sign out. Try again.');}});
   const cert=doc.createElement('a');cert.href='#/learn/cases/certificates';cert.textContent='My certificates';cert.className='academy-secondary';cert.onclick=()=>dialog.close();body.append(email,link,cert,logout);return;
  }
  const intro=doc.createElement('p');intro.textContent='Keep your learning progress across devices. You can also continue as a guest.';body.append(intro);
  const legal=doc.createElement('p');legal.className='site-account-legal';legal.innerHTML='By continuing, review the <a href="./privacy/" target="_blank" rel="noopener">Privacy notice</a> and <a href="./terms/" target="_blank" rel="noopener">Terms of use</a>.';body.append(legal);
  say('Loading Google sign-in…');
  try{
   await script(doc,GIS);
   const nonce=await createNonce(view.crypto);
   if(epoch!==opened||!dialog.open)return;
   const target=doc.createElement('div');body.append(target);
   view.google.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID,nonce:nonce.hashed,ux_mode:'popup',auto_select:false,callback:async response=>{
    if(epoch!==opened||!dialog.open||busy||!response.credential)return;
    busy=true;say('Signing in…');
    try{const {error}=await client.auth.signInWithIdToken({provider:'google',token:response.credential,nonce:nonce.raw});if(error)throw error;view.location.reload();}
    catch{busy=false;if(dialog.open){body.replaceChildren(intro,legal,action('Retry Google sign-in',()=>render(++opened)));say('Google sign-in failed. Please try again.');}}
   }});
   view.google.accounts.id.renderButton(target,{theme:doc.documentElement.dataset.theme==='dark'?'filled_black':'outline',size:'large',text:'continue_with',shape:'rectangular',width:Math.max(180,Math.min(280,body.clientWidth||240))});
   say('');
  }catch{if(epoch===opened&&dialog.open){body.append(action('Retry',()=>render(++opened)));say('Google sign-in could not load.');}}
 }
 button.onclick=async()=>{
  if(dialog.open)return;const epoch=++opened;body.replaceChildren();say('Loading account…');dialog.showModal();button.setAttribute('aria-expanded','true');
  try{await refresh();await render(epoch);}catch{if(epoch===opened&&dialog.open){body.append(action('Retry',async()=>{try{await refresh();await render(epoch);}catch{say('Account service unavailable.');}}));say('Account service unavailable.');}}
 };
 dialog.querySelector('[data-account-close]').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{opened++;body.replaceChildren();button.setAttribute('aria-expanded','false');if(button.isConnected&&button.offsetParent)button.focus();});
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 paintButton();
 if(supported&&hasStoredSession(view)){refresh().catch(()=>{});}
 return {dialog};
}
