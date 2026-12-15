import {qrcode} from './vendor/qrcode.js';
import {verificationURL,validCode} from './academy-verified-api.js';
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function certificateQR(code){
 const qr=qrcode(0,'M');qr.addData(verificationURL(code),'Byte');qr.make();
 const n=qr.getModuleCount(),quiet=4;let path='';
 for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(qr.isDark(r,c))path+='M'+(c+quiet)+' '+(r+quiet)+'h1v1h-1z';
 return '<svg viewBox="0 0 '+(n+quiet*2)+' '+(n+quiet*2)+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Scan to verify the certificate" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="'+path+'" fill="#18181b"/></svg>';
}
export function certificateNameDensity(name){
 const n=Array.from(String(name??'').trim()).length;
 return n<=22?'short':n<=40?'medium':n<=60?'long':'extended';
}
export function certificateMarkup(c,{preview=false}={}){
 if(!validCode(c?.code)||c.revoked)throw Error('Invalid or revoked certificate');
 const date=new Intl.DateTimeFormat('en',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}).format(new Date(c.issued_at));
 const url=verificationURL(c.code);
 const displayURL=new URL(url).host+'/verify';
 return '<article class="certificate-sheet" data-name-density="'+certificateNameDensity(c.display_name)+'" aria-label="'+(preview?'Non-issued certificate design preview':'Course completion certificate')+'">'+
 '<header class="certificate-top"><span class="certificate-wordmark">retouch<span> ui</span></span><span class="certificate-series">LEARN</span></header>'+
 '<div class="certificate-core"><p class="certificate-eyebrow">CERTIFICATE OF COMPLETION</p><div class="certificate-rule" aria-hidden="true"></div><h2 class="certificate-name" dir="auto">'+escape(c.display_name)+'</h2><p class="certificate-completion">has successfully completed</p><h3>UI/UX Foundations</h3><p class="certificate-detail">Seven modules · server-graded assessment</p></div>'+
 '<footer class="certificate-bottom"><div class="certificate-verification">'+certificateQR(c.code)+'<a href="'+escape(url)+'" target="_blank" rel="noopener noreferrer" aria-label="Verify certificate '+escape(c.code)+'">'+escape(displayURL)+'</a></div>'+
 '<div class="certificate-meta"><span>Issued by <strong>Retouch UI</strong></span><span>Issued on <strong>'+escape(date)+'</strong></span></div>'+
 '<p class="certificate-id"><span>Certificate ID</span> <span>'+escape(c.code)+'</span></p><p class="certificate-fine">Recognizes course completion, not professional accreditation.</p>'+(preview?'<p class="certificate-preview-label">DESIGN PREVIEW — NOT ISSUED</p>':'')+'</footer></article>';
}
