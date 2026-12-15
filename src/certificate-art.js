import {qrcode} from './vendor/qrcode.js';
import {verificationURL,validCode} from './academy-verified-api.js';
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function certificateQR(code){
 const qr=qrcode(0,'M');qr.addData(verificationURL(code),'Byte');qr.make();
 const n=qr.getModuleCount(),quiet=4;let path='';
 for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(qr.isDark(r,c))path+='M'+(c+quiet)+' '+(r+quiet)+'h1v1h-1z';
 return '<svg viewBox="0 0 '+(n+quiet*2)+' '+(n+quiet*2)+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Scan to verify the certificate" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="'+path+'" fill="#18181b"/></svg>';
}
export function certificateMarkup(c){
 if(!validCode(c?.code)||c.revoked)throw Error('Invalid or revoked certificate');
 const date=new Intl.DateTimeFormat('en',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}).format(new Date(c.issued_at));
 const url=verificationURL(c.code);
 return '<article class="certificate-sheet" aria-label="Course completion certificate"><div class="certificate-top"><span class="certificate-wordmark">retouch<span> ui</span>.</span><span class="certificate-eyebrow">ACADEMY / FOUNDATIONS</span></div><div class="certificate-core"><p class="certificate-eyebrow">CERTIFICATE OF COMPLETION</p><h2>'+escape(c.display_name)+'</h2><p>has successfully completed</p><h3>UI/UX Foundations</h3><p>Seven modules · server-graded final assessment</p></div><div class="certificate-bottom"><div><p class="certificate-eyebrow">ISSUED</p><strong>'+escape(date)+'</strong><p class="certificate-id">Certificate ID<br>'+escape(c.code)+'</p></div><div class="certificate-verification">'+certificateQR(c.code)+'<div><strong>Verify this certificate</strong><a href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+escape(url)+'</a></div></div></div><div class="certificate-fine">Retouch UI Academy · Course completion, not professional accreditation.</div></article>';
}
