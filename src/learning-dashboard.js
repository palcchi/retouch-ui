import {modules,courseProgram} from './academy-data.js';
import {designModules,designCases,normalizeDesignProgress,designProgressKey} from './design-systems-data.js';
import {normalizeProgress} from './academy.js';
import {byId} from './catalog.js';
import {pipMarkup,bindPip} from './playground-mascot.js';
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=(view,key,fallback)=>{try{return JSON.parse(view.localStorage.getItem(key)||'null')??fallback;}catch{return fallback;}};
export function learningSummary(foundation,design){
 const build=(id,title,level,list,raw,route)=>{
  const done=new Set(raw.completed),all=list.flatMap(m=>m.cases);
  const next=list.find(m=>m.cases.some(q=>!done.has(q.id)));
  return {id,title,level,total:all.length,completed:all.filter(q=>done.has(q.id)).length,next:next?.title||'All labs completed',href:next?'#/learn/cases/'+next.id:route,route};
 };
 return [build('foundations','UI/UX Foundations','Beginner',modules,normalizeProgress(foundation),'#/learn'),build('ui-design','UI Design & Design Systems','Intermediate',designModules,normalizeDesignProgress(design),'#/learn/cases/ui-design')];
}
export function mountLearningDashboard(host,{account}={}){
 const view=host.ownerDocument.defaultView,id=account?.userId;
 const f=normalizeProgress(id?account.progress:read(view,'retouch.academy.v1',{}));
 const d=normalizeDesignProgress(id?account.designProgress:read(view,designProgressKey(),{}));
 const courses=learningSummary(f,d),savedRaw=read(view,'retouch.favorites',[]),saved=Array.isArray(savedRaw)?[...new Set(savedRaw)].map(id=>byId.get(id)).filter(Boolean):[];
 const completed=courses.reduce((n,c)=>n+c.completed,0),total=courses.reduce((n,c)=>n+c.total,0);
 const next=courses.find(c=>c.completed>0&&c.completed<c.total)||courses.find(c=>c.completed<c.total)||courses[0];
 const latest=(progress,list)=>progress.completed.slice(-3).reverse().map(id=>{const m=list.find(m=>m.cases.some(q=>q.id===id));const q=m?.cases.find(q=>q.id===id);return q?{title:q.title||q.context,href:'#/learn/cases/'+m.id}:null;}).filter(Boolean);
 const recent=(name,items)=>'<div class="learning-activity-group"><h3>'+e(name)+'</h3>'+(items.length?items.map(x=>'<a href="'+x.href+'"><span aria-hidden="true">✓</span>'+e(x.title)+'</a>').join(''):'<p>No completed cases yet.</p>')+'</div>';
 host.classList.add('academy-page');
 host.innerHTML='<section class="academy-overview learning-dashboard"><div class="learning-breadcrumb"><a href="#/learn">Learn / My learning</a><a href="#/favorites">Saved examples ↗</a></div><header class="learning-heading"><div><span class="academy-kicker">RETOUCH UI LEARN</span><h1>My learning</h1><p>Pick up where you left off.</p></div>'+pipMarkup({className:'academy-hero-pip',label:'Pip',mood:'happy'})+'</header><section class="learning-resume"><div><span class="academy-kicker">'+(next.completed===next.total?'KEEP EXPLORING':'CONTINUE LEARNING')+'</span><h2>'+e(next.title)+'</h2><p>'+e(next.next)+'</p></div><a class="academy-primary" href="'+next.href+'">'+(next.completed?'Continue':'Start course')+' →</a></section><div class="learning-stats"><div><strong>'+completed+'<small> / '+total+'</small></strong><span>Completed practice cases</span></div><div><strong>'+courses.filter(c=>c.completed===c.total).length+'</strong><span>Practice courses completed</span></div><div><strong>'+saved.length+'</strong><span>Saved examples on this device</span></div></div><div data-academy-account></div><h2>Your courses</h2><div class="learning-courses">'+courses.map((c,i)=>'<article><span class="academy-kicker">0'+(i+1)+' · '+e(c.level)+'</span><h3>'+e(c.title)+'</h3><progress max="'+c.total+'" value="'+c.completed+'" aria-label="'+e(c.title)+' progress"></progress><small>'+c.completed+' / '+c.total+' completed</small><a href="'+c.route+'">Course outline →</a></article>').join('')+'</div><section class="learning-section"><h2>Recent completions</h2><p class="academy-note">Latest saved cases in each course.</p><div class="learning-activity">'+recent('Foundations',latest(f,modules))+recent('Design systems',latest(d,designModules))+'</div></section><section class="learning-section"><div class="learning-section-head"><h2>Saved examples</h2><a href="#/favorites">View collection →</a></div>'+(saved.length?'<div class="learning-saved">'+saved.slice(-6).reverse().map(x=>'<a href="#/example/'+x.id+'"><strong>'+e(x.title)+'</strong><small>'+e(x.category)+'</small><span aria-hidden="true">↗</span></a>').join('')+'</div>':'<p class="academy-note">Bookmark an example in the Library to keep it close.</p><a class="academy-secondary" href="#/explore">Explore library</a>')+'</section><section class="learning-section"><h2>More to learn</h2><div class="learning-planned">'+courseProgram.filter(c=>!courses.some(x=>x.id===c.id)).map(c=>'<div><strong>'+e(c.title)+'</strong><small>'+e(c.level)+' · Planned</small></div>').join('')+'</div></section><p class="academy-note"><a href="#/learn/cases/certificates">My certificates</a> · <a href="#/learn/cases/certificate-preview">Certificate preview</a> · Public issuance is paused.</p></section>';
 account?.renderAccount?.(host.querySelector('[data-academy-account]'));
 const cleanup=bindPip(host);return {title:'My learning',focused:false,updateSettings(){},destroy(){cleanup?.();host.classList.remove('academy-page');}};
}
