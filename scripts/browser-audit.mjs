import {mkdir,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=await import(pathToFileURL(process.env.RETOUCH_PLAYWRIGHT).href);
const base=process.env.RETOUCH_AUDIT_URL||'http://localhost:4173/';
const out='browser-audit';
await mkdir(out,{recursive:true});
const catalog=await fetch(new URL('catalog.json',base)).then(r=>{assert.ok(r.ok);return r.json();});
const browser=await chromium.launch({headless:true});
const results=[];
const local=new URL(base).origin;
async function inspect(context,task){
 const page=await context.newPage();
 const errors=[],failed=[];
 page.on('pageerror',e=>errors.push(String(e.message).slice(0,350)));
 page.on('response',r=>{if(r.url().startsWith(local+'/')&&r.status()>=400)failed.push({url:r.url(),status:r.status()});});
 page.on('requestfailed',r=>{if(r.url().startsWith(local+'/')&&r.failure()?.errorText!=='net::ERR_ABORTED')failed.push({url:r.url(),error:r.failure()?.errorText});});
 const result={id:task.id,viewport:task.viewport,errors,failed};
 try{
  await page.setViewportSize(task.viewport);
  if(task.id.startsWith('lesson'))await page.addInitScript(()=>{try{localStorage.removeItem('retouch.academy.v1');}catch{}});
  await page.goto(new URL(task.path,base).href,{waitUntil:'load',timeout:20000});
  if(task.ready)await page.locator(task.ready).first().waitFor({state:'visible',timeout:12000});
  if(task.exercise)await task.exercise(page);
  result.layout=await page.evaluate(()=>{
   const root=document.documentElement,body=document.body;
   const invalidImages=[...document.images].filter(img=>img.complete&&img.naturalWidth===0&&img.getBoundingClientRect().width>0).map(img=>img.getAttribute('src'));
   return {viewport:root.clientWidth,documentWidth:Math.max(root.scrollWidth,body.scrollWidth),invalidImages};
  });
  if(task.screenshot)await page.screenshot({path:out+'/'+task.id+'-'+task.viewport.width+'.png',animations:'disabled',timeout:10000});
 }catch(error){result.error=String(error.message).slice(0,500);}
 finally{await page.close();results.push(result);}
}
const tasks=[];
for(const width of [320,390,768,1024,1440]){
 const viewport={width,height:width<=390?844:900};
 for(const [id,path,ready] of [['library','#/explore','.demo-card'],['learn','#/learn','.academy-overview'],['lesson','#/learn/cases/fundamentals','.academy-options'],['playground','#/playground','.pg-widget']]){
  const task={id,path,ready,viewport,screenshot:true};
  if(id==='playground')delete task.ready;
  if(id==='lesson')task.exercise=async page=>{await page.locator('[data-choice="1"]').click();await page.locator('[data-stage] .academy-visual').waitFor();await page.locator('[data-check]').click();assert.match(await page.locator('[data-feedback]').innerText(),/Prioritize/);};
  tasks.push(task);
 }
}
// Inspect the dashboard and a real completed design-system lab at each responsive width.
for(const width of [320,390,768,1024,1440]){
 const viewport={width,height:844};
 tasks.push({id:'learning-dashboard',path:'#/learn/cases/dashboard',ready:'.learning-dashboard',viewport,screenshot:true});
 tasks.push({id:'design-systems',path:'#/learn/cases/ui-design',ready:'.ds-overview',viewport,screenshot:true});
 tasks.push({id:'design-lab',path:'#/learn/cases/design-type',ready:'.ds-lab',viewport,screenshot:true,exercise:async page=>{
  await page.evaluate(()=>{localStorage.removeItem('retouch.design-systems.v1');});await page.reload();
  const set=async(k,v)=>page.locator('[data-ds-key="'+k+'"]').evaluate((el,value)=>{el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));},String(v));
  await set('titleSize',32);await set('bodySize',16);
  await page.locator('[data-ds-action="check"]').click();await page.locator('[data-ds-action="next"]').waitFor();
  assert.match(await page.locator('[data-ds-feedback]').innerText(),/Meets the brief/);
 }});
}
// Solve every design lab from its actual visible controls on narrow and wide layouts.
for(const slug of ['type','tokens','spacing','components','responsive','quality'])for(const width of [390,1440]){
 tasks.push({id:'design-module-'+slug,path:'#/learn/cases/design-'+slug,ready:'.ds-lab',viewport:{width,height:844},screenshot:true,exercise:async page=>{
  await page.evaluate(()=>localStorage.removeItem('retouch.design-systems.v1'));await page.reload();
  const cases=await page.evaluate(async slug=>{
   const {designModules}=await import(new URL('src/design-systems-data.js',document.baseURI).href);
   return designModules.find(m=>m.id==='design-'+slug).cases;
  },slug);
  for(let i=0;i<cases.length;i++){
   const q=cases[i];await page.locator('.ds-lab-heading h1').filter({hasText:q.title}).waitFor();
   await page.locator('[data-ds-action="check"]').click();
   assert.match(await page.locator('[data-ds-feedback]').innerText(),/Not quite/);
   for(const c of q.controls){
    const control=page.locator('[data-ds-key="'+c.key+'"]');
    if(c.type==='toggle')await control.setChecked(c.pass[0]);
    else if(c.type==='select')await control.selectOption(String(c.pass[0]));
    else await control.evaluate((el,value)=>{el.value=String(value);el.dispatchEvent(new Event('input',{bubbles:true}));},c.pass[0]);
   }
   await page.locator('[data-ds-action="check"]').click();
   await page.locator('[data-ds-action="next"]').waitFor();
   assert.match(await page.locator('[data-ds-feedback]').innerText(),/Meets the brief/);
   await page.locator('[data-ds-action="next"]').click();
  }
  await page.locator('.ds-overview h1').filter({hasText:'Module complete'}).waitFor();
  const count=await page.evaluate(()=>JSON.parse(localStorage.getItem('retouch.design-systems.v1')).completed.length);
  assert.equal(count,5);
 }});
}
// Exercise the actual account routes without real Google credentials.
for(const width of [320,390,768,1440]){
 const viewport={width,height:844};
 tasks.push({id:'verified-exam-paused',path:'#/learn/cases/exam',ready:'.verified-page h1',viewport,screenshot:true,exercise:async page=>{await page.getByText('Public certificate issuance is not open yet.',{exact:false}).waitFor();}});
 tasks.push({id:'certificate-fixture',path:'#/learn/cases/certificates',ready:'.verified-page h1',viewport,screenshot:true,exercise:async page=>{
  await page.evaluate(async()=>{
   const {mountVerifiedAcademy}=await import(new URL('src/academy-verified.js',document.baseURI).href);
   const host=document.createElement('div');document.querySelector('#main').replaceChildren(host);
   mountVerifiedAcademy(host,{mode:'certificates',session:async()=>({id:'qa'}),request:async()=>({status:'ok',certificates:[{code:'00000000-0000-0000-0000-000000000001',display_name:'QA fixture — not issued',score:80,issued_at:'2026-12-15T00:00:00Z',revoked:false}]})});
  });
  await page.locator('.certificate-sheet svg').waitFor({state:'visible'});
  assert.match(await page.locator('.certificate-sheet').innerText(),/QA fixture/);
  if(width===1440){const pdf=await page.pdf({path:out+'/certificate-fixture-not-issued.pdf',preferCSSPageSize:true,printBackground:true});assert.equal(pdf.subarray(0,5).toString(),'%PDF-');}
 }});
 tasks.push({id:'certificate-preview',path:'#/learn/cases/certificate-preview',ready:'.certificate-sheet',viewport,screenshot:true,exercise:async page=>{
  await page.locator('[data-v-preview-name]').fill('Alexandra Isabella Montgomery de la Cruz and Tanaka');
  await page.locator('.certificate-name').filter({hasText:'Alexandra Isabella'}).waitFor();
  assert.equal(await page.locator('.certificate-wordmark').innerText(),'retouch ui');
  assert.match(await page.locator('.certificate-sheet').innerText(),/DESIGN PREVIEW/);
  assert.equal(await page.locator('.certificate-verification a').innerText(),'retouch.valliant.works/verify');
  if(width===1440){
   const pdf=await page.pdf({path:out+'/certificate-centered-preview.pdf',preferCSSPageSize:true,printBackground:true});
   assert.equal(pdf.subarray(0,5).toString(),'%PDF-');
   await page.locator('[data-v-preview-name]').fill('界'.repeat(80));
   await page.locator('.certificate-name').filter({hasText:'界'.repeat(80)}).waitFor();
   await page.pdf({path:out+'/certificate-long-name-preview.pdf',preferCSSPageSize:true,printBackground:true});
  }
 }});
 tasks.push({id:'public-verify',path:'verify/',ready:'[data-verification] h1',viewport,screenshot:true});
}
// Every standalone specimen is loaded on a narrow and a wide viewport.
// Intentionally scrollable demonstrations are reported, not automatically treated as failures.
for(const demo of catalog)for(const width of [390,1280])tasks.push({id:demo.id,path:'examples/'+demo.id+'.html',ready:'#demo-root',viewport:{width,height:width===390?844:900},screenshot:width===390});
for(const target of ['react-ts','vue','svelte','nextjs','tailwind'])tasks.push({id:'framework-'+target,path:target==='nextjs'?'implementations/nextjs/examples/theme-system/':'implementations/'+target+'/?example=theme-system',viewport:{width:390,height:844},screenshot:true});
try{
 const createContext=async options=>{const context=await browser.newContext(options);await context.route('**/*',route=>{const url=new URL(route.request().url());return url.origin===local||url.protocol==='data:'||url.protocol==='blob:'?route.continue():route.abort();});return context;};
 let cursor=0;
 await Promise.all(Array.from({length:4},async()=>{const context=await createContext({reducedMotion:'reduce',colorScheme:'light'});try{while(cursor<tasks.length){const task=tasks[cursor++];await inspect(context,task);}}finally{await context.close();}}));
 const dark=await browser.newContext({reducedMotion:'no-preference',colorScheme:'dark'});
 await dark.route('**/*',route=>{const url=new URL(route.request().url());return url.origin===local||url.protocol==='data:'||url.protocol==='blob:'?route.continue():route.abort();});
 for(const task of tasks.filter(t=>['library','learn','lesson'].includes(t.id)&&[390,1440].includes(t.viewport.width)))await inspect(dark,{...task,id:task.id+'-dark'});
 await dark.close();
}finally{
 await browser.close();
 const failures=results.filter(r=>r.error||r.errors.length||r.failed.length||r.layout?.invalidImages?.length);
 const overflow=results.filter(r=>r.layout?.documentWidth>r.layout?.viewport+2);
 await writeFile(out+'/results.json',JSON.stringify({total:results.length,failures:failures.length,overflow:overflow.length,results},null,2));
 const lines=['# Browser audit','',results.length+' route/viewport checks; '+failures.length+' failures; '+overflow.length+' overflow candidates.','',...failures.map(r=>'- FAIL '+r.id+' @ '+r.viewport.width+': '+JSON.stringify({error:r.error,errors:r.errors,failed:r.failed,invalidImages:r.layout?.invalidImages}).slice(0,700)),...overflow.map(r=>'- OVERFLOW REVIEW '+r.id+' @ '+r.viewport.width+': '+r.layout.documentWidth+'px')];
 await writeFile(out+'/summary.md',lines.join('\n'));
 console.log(lines.join('\n'));
 if(failures.length)process.exitCode=1;
}
