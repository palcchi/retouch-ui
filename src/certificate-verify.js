import {validCode,verifyCertificate} from './academy-verified-api.js';
export function mountVerification(root,{lookup=verifyCertificate}={}){
 const doc=root.ownerDocument,view=doc.defaultView,form=root.querySelector('form'),input=root.querySelector('input'),status=root.querySelector('[data-verify-status]'),result=root.querySelector('[data-verify-result]');
 let epoch=0,controller;
 const message=text=>{status.textContent=text;};
 async function verify(code){
  const id=++epoch;controller?.abort();controller=new view.AbortController();result.replaceChildren();
  if(!validCode(code)){message('Enter a valid certificate ID.');return;}
  message('Checking certificate…');
  try{
   const r=await lookup(code,{signal:controller.signal,fetcher:view.fetch?.bind(view)||fetch});if(id!==epoch)return;
   if(r.valid===false){message('No active certificate matches this ID.');return;}
   if(r.valid!==true)throw Error('Unexpected verification response');
   message('Certificate verified.');
   const heading=doc.createElement('h2');heading.textContent=r.course||'UI/UX Foundations';
   const holder=doc.createElement('p');holder.textContent=r.display_name?'Awarded to '+r.display_name:'The holder has chosen not to display their name publicly.';
   const date=doc.createElement('p');date.textContent='Issued '+new Intl.DateTimeFormat('en',{dateStyle:'long',timeZone:'UTC'}).format(new Date(r.issued_at));
   const reference=doc.createElement('p');reference.className='certificate-id';reference.textContent='Certificate ID: '+r.code;
   result.append(heading,holder,date,reference);
  }catch{if(id===epoch)message('Verification service unavailable. Try again.');}
 }
 form.addEventListener('submit',event=>{event.preventDefault();const code=input.value.trim();if(validCode(code)){const url=new URL(view.location.href);url.searchParams.set('code',code);view.history.replaceState(null,'',url);}void verify(code);});
 const code=new URLSearchParams(view.location.search).get('code');if(code){input.value=code;void verify(code);}
 return {verify};
}
const root=typeof document!=='undefined'?document.querySelector('[data-verification]'):null;if(root)mountVerification(root);
