import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,readFile,writeFile,rm,stat} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {JSDOM,VirtualConsole} from 'jsdom';
import {mountImplementationLibrary} from '../src/implementation-library.js';
import {implementationTargets,implementationPatterns,implementationPreviewURL,implementationRoute,bindComponentSource,renderComponentSource} from '../src/implementation-targets.js';
import {buildImplementations,projectFiles} from '../scripts/build-implementations.mjs';
import {zipFiles,crc32} from '../scripts/archive.mjs';

const exec=promisify(execFile);
const flush=async()=>{for(let n=0;n<8;n++)await Promise.resolve();};
function sourceRecord(target='react-ts') {
  return {target,files:[
    {path:'src/Theme.tsx',content:'// Exact source file, not a snippet.\nexport const appearance = "system";\n',language:'tsx'},
    {path:'README.md',content:'# Runnable project\nInstall and run the complete project.\n',language:'markdown'},
    {path:'src/Other.tsx',content:'export const other = true;\n',language:'tsx'}
  ],demos:implementationPatterns.map(pattern=>({id:pattern.id,entry:'src/Theme.tsx',files:['src/Theme.tsx','README.md'],description:'Local interaction implementation.'})),download:'./downloads/retouch-'+target+'.zip',commands:{install:'npm install',check:'npm run check',run:'npm run dev'},validation:{status:'source-ready',details:'Compiler/device validation pending.'}};
}
function host({fetcher,reduce=true,hash=''}={}) {
  const errors=[],console=new VirtualConsole();console.on('jsdomError',error=>{if(error.type!=='not-implemented')errors.push(error.message);});
  const dom=new JSDOM('<main id="home"></main>',{url:'https://retouch.test/retouch-ui/'+hash,pretendToBeVisual:true,virtualConsole:console});
  const view=dom.window,document=view.document,home=document.getElementById('home');
  const media=new Map(),animations=[],messages=[],copied=[],notifications=[];
  view.matchMedia=query=>{if(!media.has(query)){const event=new view.EventTarget();Object.assign(event,{matches:query.includes('reduced-motion')&&reduce,media:query});media.set(query,event);}return media.get(query);};
  view.ResizeObserver=class{observe(){}unobserve(){}disconnect(){}};
  view.IntersectionObserver=class{observe(){}unobserve(){}disconnect(){}};
  view.CSS={supports:()=>true,escape:value=>String(value)};
  view.Element.prototype.scrollIntoView=function(){};view.Element.prototype.scrollTo=function(){};
  view.Element.prototype.getBoundingClientRect=function(){
    if(this.hidden||this.closest('[hidden]'))return{left:0,top:0,right:0,bottom:0,width:0,height:0};
    const width=this.classList.contains('pg-preview-layout')?900:400,height=420;
    return{left:30,top:100,right:30+width,bottom:100+height,width,height};
  };
  view.Element.prototype.animate=function(frames,options){const animation={node:this,frames,options,cancelled:false,finished:Promise.resolve(),cancel(){this.cancelled=true;},finish(){},pause(){},play(){}};animations.push(animation);return animation;};
  view.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','');};
  view.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new view.Event('close'));};
  let calls=0;view.fetch=async(url,options)=>{calls++;return fetcher?fetcher(url,options,calls):{ok:true,json:async()=>sourceRecord(String(url).split('/')[2])};};
  const controller=mountImplementationLibrary(home,{settings:()=>({theme:'light',motion:reduce?'reduce':'full'}),notify:message=>notifications.push(message),copyText:text=>copied.push(text),onToggleTheme:()=>{}});
  const wireFrames=()=>home.querySelectorAll('iframe').forEach(frame=>{
    if(frame.dataset.testWired)return;frame.dataset.testWired='true';
    Object.defineProperty(frame,'clientWidth',{value:400});Object.defineProperty(frame,'clientHeight',{value:420});
    frame.contentWindow.postMessage=(data,origin)=>messages.push({frame,data,origin});
  });
  const route=(target='react-ts',example=null,tab='preview')=>{const params=new URLSearchParams({target});if(example)params.set('example',example);if(tab!=='preview')params.set('tab',tab);controller.syncRoute(params);wireFrames();};
  const receive=(frame,data,origin=view.location.origin)=>view.dispatchEvent(new view.MessageEvent('message',{source:frame?.contentWindow||view,origin,data}));
  return{dom,view,document,home,controller,animations,messages,copied,notifications,errors,media,route,receive,calls:()=>calls,
    $:selector=>home.querySelector(selector),all:selector=>[...home.querySelectorAll(selector)],
    event:(node,type)=>node.dispatchEvent(new view.Event(type,{bubbles:true,cancelable:true})),
    close(){controller.destroy();dom.window.close();}};
}

test('implementation routing names only real supported web previews and honest native sources',()=>{
  assert.equal(implementationTargets.length,9);assert.equal(implementationPatterns.length,4);
  for(const target of implementationTargets)for(const pattern of implementationPatterns){
    const url=implementationPreviewURL(target.id,pattern.id);
    if(target.family==='native')assert.equal(url,null);
    else if(target.id==='nextjs')assert.equal(url,'./implementations/nextjs/examples/'+pattern.id+'/');
    else assert.equal(url,'./implementations/'+target.id+'/?example='+pattern.id);
    const hash=implementationRoute(target.id,pattern.id,'code');const params=new URLSearchParams(hash.split('?')[1]);
    assert.equal(params.get('target'),target.id);assert.equal(params.get('example'),pattern.id);assert.equal(params.get('tab'),'code');
  }
  assert.equal(implementationPreviewURL('unknown','theme-system'),null);
  assert.equal(implementationPreviewURL('react-ts','missing-pattern'),null);
  assert.equal(implementationRoute('missing','missing','missing'),'#/implementations?target=react-ts');
});

test('Inspect, Code, Guide, close, and target changes retain the exact iframe, document, draft node, and parent',async()=>{
  const h=host();try{
    h.route();const frame=h.$('iframe[data-pattern="theme-system"]'),parent=frame.parentElement,win=frame.contentWindow,doc=frame.contentDocument;
    if(!doc.documentElement)doc.append(doc.createElement('html'));if(!doc.body)doc.documentElement.append(doc.createElement('body'));
    const draft=doc.createElement('input');draft.value='Work in progress';doc.body.append(draft);
    h.route('react-ts','theme-system');
    assert.equal(frame.closest('dialog').dataset.inspecting,'true');assert.equal(frame.parentElement,parent);
    h.$('[data-impl-tab=code]').click();await flush();
    assert.equal(frame.closest('.lib-live-panel').hidden,true);
    h.$('[data-impl-tab=guide]').click();h.$('[data-impl-tab=preview]').click();
    h.route();assert.equal(frame.closest('dialog').hasAttribute('data-inspecting'),false);
    h.route('vue');assert.equal(frame.closest('[data-implementation-board]').hidden,true);
    h.route('react-ts');
    assert.equal(h.$('iframe[data-implementation=react-ts][data-pattern="theme-system"]'),frame);
    assert.equal(frame.contentWindow,win);assert.equal(frame.contentDocument,doc);assert.equal(frame.parentElement,parent);
    assert.equal(doc.querySelector('input'),draft);assert.equal(draft.value,'Work in progress');assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('implementation board reserves the visible coach height and releases only its own clearance on teardown',()=>{
  const h=host();try{
    h.route();const coach=h.$('.pg-companion');
    coach.getBoundingClientRect=()=>({left:700,top:506,right:1000,bottom:746,width:300,height:240});
    h.event(h.view,'resize');
    assert.equal(h.home.style.getPropertyValue('--impl-coach-clearance'),'286px');
    assert.equal(h.home.classList.contains('impl-home'),true);
    h.route('react-ts','theme-system');h.event(h.view,'resize');
    assert.equal(h.home.style.getPropertyValue('--impl-coach-clearance'),'286px','Inspect must not collapse the board return position');
    h.route();
    coach.getBoundingClientRect=()=>({left:700,top:690,right:1000,bottom:746,width:300,height:56});
    h.event(h.view,'resize');assert.equal(h.home.style.getPropertyValue('--impl-coach-clearance'),'102px');
    h.controller.destroy();
    assert.equal(h.home.style.getPropertyValue('--impl-coach-clearance'),'');
    assert.equal(h.home.classList.contains('impl-home'),false);
  }finally{h.close();}
});

test('Code displays and copies the actual selected source manifest file',async()=>{
  const record=sourceRecord();const h=host({fetcher:async()=>({ok:true,json:async()=>record})});try{
    h.route('react-ts','theme-system','code');await flush();
    assert.equal(h.$('.impl-code code').textContent,record.files[0].content);
    h.$('[data-impl-copy]').click();assert.deepEqual(h.copied,[record.files[0].content]);
    const choice=h.$('#impl-source-file');choice.value='README.md';h.event(choice,'change');
    h.$('[data-impl-copy]').click();assert.equal(h.copied.at(-1),record.files[1].content);
    assert.equal(h.$('.impl-code a[download]').getAttribute('href'),record.download);
    assert.equal(h.calls(),1);assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('source download failures recover on retry without replacing a live preview',async()=>{
  const h=host({fetcher:async(_url,_options,call)=>call===1?{ok:false}:{ok:true,json:async()=>sourceRecord()}});try{
    h.route('react-ts','theme-system','code');const frame=h.$('iframe[data-pattern="theme-system"]');await flush();
    assert.match(h.$('.impl-code').textContent,/source could not load/);
    const retry=h.$('.impl-code .empty-state button');retry.focus();retry.click();await flush();
    assert.equal(h.document.activeElement,h.$('.impl-code [role=combobox]'));
    assert.equal(h.calls(),2);assert.equal(h.$('.impl-code code').textContent,sourceRecord().files[0].content);
    assert.equal(h.$('iframe[data-pattern="theme-system"]'),frame);
  }finally{h.close();}
});

test('an incomplete published source package can be fetched again after deployment is repaired',async()=>{
  const broken={...sourceRecord(),files:[]};const h=host({fetcher:async(_url,_options,call)=>({ok:true,json:async()=>call===1?broken:sourceRecord()})});try{
    h.route('react-ts','theme-system','code');await flush();assert.ok(h.$('.impl-code .empty-state'));
    h.$('.impl-code .empty-state button').click();await flush();
    assert.equal(h.calls(),2,'Try again must not reuse the unusable cached record');
    assert.equal(h.$('.impl-code code')?.textContent,sourceRecord().files[0].content);
  }finally{h.close();}
});

test('closing and reopening while source is pending gives the live inspector the shared result',async()=>{
  let resolveFetch;const pending=new Promise(resolve=>{resolveFetch=resolve;});const h=host({fetcher:()=>pending});try{
    h.route('react-ts','theme-system','code');const oldCode=h.$('.impl-code');h.route();
    h.route('react-ts','study-layout','guide');const newCode=h.$('.impl-code');
    assert.notEqual(oldCode,newCode);assert.equal(h.calls(),1);
    resolveFetch({ok:true,json:async()=>sourceRecord()});await flush();
    assert.equal(oldCode.isConnected,false);assert.equal(newCode.querySelector('code')?.textContent,sourceRecord().files[0].content);
    assert.match(h.$('.impl-guide').textContent,/Compiler\/device validation pending/);assert.deepEqual(h.errors,[]);
  }finally{h.close();}
});

test('native targets expose source and platform prerequisites without a fake browser preview',async()=>{
  const h=host({fetcher:async()=>({ok:true,json:async()=>sourceRecord('swiftui')})});try{
    h.route('swiftui');assert.equal(h.all('iframe').length,0);assert.equal(h.all('.impl-native').length,4);
    h.route('swiftui','theme-system');assert.equal(h.all('iframe').length,0);
    assert.match(h.$('.pg-inspector').textContent,/browser cannot render this native implementation/);
    assert.equal(h.$('.lib-preview-controls a[download]').getAttribute('href'),'./downloads/retouch-swiftui.zip');
    h.$('[data-impl-tab=guide]').click();await flush();assert.match(h.$('.impl-guide').textContent,/platform prerequisites/);
  }finally{h.close();}
});

test('closing returns focus to the exact Inspect caption that opened the implementation',()=>{
  const h=host();try{
    h.route();const caption=h.$('.demo-meta-bottom a');caption.focus();h.route('react-ts','theme-system');
    assert.equal(h.document.activeElement,h.$('[data-impl-close]'));h.route();
    assert.equal(h.document.activeElement,caption);
  }finally{h.close();}
});

test('direct Code and Guide links do not animate toward a hidden zero-width preview',async()=>{
  for(const tab of ['code','guide']){const h=host({reduce:false});try{
    h.route('react-ts','theme-system',tab);await flush();
    const inspectorAnimations=h.animations.filter(item=>item.node.classList.contains('pg-preview-layout'));
    assert.ok(inspectorAnimations.every(item=>item.frames.every(frame=>!String(frame.transform).includes('Infinity')&&!String(frame.transform).includes('NaN'))));
  }finally{h.close();}}
});

test('hidden panels and Pip guidance hand focus to the newly visible tab without stealing visible focus',async()=>{
  const h=host();try{
    h.route('react-ts','theme-system');const frame=h.$('iframe[data-pattern="theme-system"]');frame.focus();
    h.route('react-ts','theme-system','code');await flush();
    assert.equal(h.document.activeElement,h.$('[data-impl-tab=code]'));
    const sourceControl=h.$('.impl-code [role=combobox]');sourceControl.focus();
    h.route('react-ts','theme-system','code');assert.equal(h.document.activeElement,sourceControl);
    h.route('react-ts','theme-system','preview');
    const pipGuide=h.$('[data-pip-guide]');pipGuide.focus();pipGuide.click();await flush();
    assert.equal(h.document.activeElement,h.$('[data-impl-tab=guide]'));
  }finally{h.close();}
});

test('late iframe load and repeated route synchronization keep all hidden implementation work paused',()=>{
  const h=host();try{
    h.route();const frame=h.$('iframe[data-pattern="theme-system"]');h.route('react-ts','theme-system','code');
    h.messages.length=0;h.event(frame,'load');
    assert.equal(h.messages.at(-1).data.paused,true);
    h.messages.length=0;h.route('react-ts','theme-system','code');
    assert.ok(h.messages.length>=4);assert.ok(h.messages.every(({data})=>data.paused===true));
    h.$('[data-impl-tab=preview]').click();
    assert.equal(h.messages.at(-1).frame,frame);assert.equal(h.messages.at(-1).data.paused,false);
  }finally{h.close();}
});

function bindRouteHarness(h){
  const sync=()=>{if(h.view.location.hash.split('?')[0]==='#/implementations')h.controller.syncRoute(new URLSearchParams(h.view.location.hash.split('?')[1]));};
  h.view.addEventListener('hashchange',sync);sync();
  return()=>h.view.removeEventListener('hashchange',sync);
}
function nextHash(h,action){
  return new Promise((resolve,reject)=>{
    const timeout=setTimeout(()=>{h.view.removeEventListener('hashchange',changed);reject(new Error('Expected a hashchange'));},1500);
    const changed=()=>{clearTimeout(timeout);resolve();};h.view.addEventListener('hashchange',changed,{once:true});action();
  });
}

test('board Inspect tags its actual return entry; tabs replace and Close goes Back to the same focused caption',async()=>{
  const h=host({hash:'#/handbook'});let unbind;try{
    h.view.history.pushState(null,'','#/implementations?target=react-ts');unbind=bindRouteHarness(h);
    const caption=h.$('.demo-meta-bottom a');caption.focus();
    await nextHash(h,()=>caption.click());await flush();
    assert.equal(h.controller.isOpen(),true);
    assert.equal(h.view.history.state.retouchImplementationInspector.returnTo,'#/implementations?target=react-ts');
    const length=h.view.history.length;
    h.$('[data-impl-tab=code]').click();await flush();assert.equal(h.view.history.length,length);
    assert.equal(new URLSearchParams(h.view.location.hash.split('?')[1]).get('tab'),'code');
    await nextHash(h,()=>h.$('[data-impl-close]').click());
    assert.equal(h.view.location.hash,'#/implementations?target=react-ts');assert.equal(h.controller.isOpen(),false);
    assert.equal(h.document.activeElement,caption);assert.equal(h.view.history.length,length);
    await nextHash(h,()=>h.view.history.back());assert.equal(h.view.location.hash,'#/handbook');
  }finally{unbind?.();h.close();}
});

test('browser Back naturally closes an inspected implementation and restores its exact trigger',async()=>{
  const h=host({hash:'#/implementations?target=react-ts'});const unbind=bindRouteHarness(h);try{
    const caption=h.$('.demo-meta-bottom a');caption.focus();await nextHash(h,()=>caption.click());
    await nextHash(h,()=>h.view.history.back());
    assert.equal(h.controller.isOpen(),false);assert.equal(h.document.activeElement,caption);
  }finally{unbind();h.close();}
});

test('direct inspector links replace to the board on Close and do not invent a return-history tag',async()=>{
  const h=host({hash:'#/implementations?target=vue&example=theme-system&tab=code'});const unbind=bindRouteHarness(h);try{
    await flush();const length=h.view.history.length;
    assert.equal(h.view.history.state?.retouchImplementationInspector,undefined);
    h.$('[data-impl-close]').click();
    assert.equal(h.controller.isOpen(),false);assert.equal(h.view.location.hash,'#/implementations?target=vue');
    assert.equal(h.view.history.length,length);assert.equal(h.view.history.state?.retouchImplementationInspector,undefined);
  }finally{unbind();h.close();}
});

test('a route call made outside an owned board cannot claim a board history predecessor',async()=>{
  const h=host({hash:'#/handbook'});try{
    h.route('react-ts');
    h.view.history.pushState(null,'','#/implementations?target=react-ts&example=theme-system');
    h.route('react-ts','theme-system');
    assert.equal(h.view.history.state?.retouchImplementationInspector,undefined);
    const length=h.view.history.length;h.$('[data-impl-close]').click();
    assert.equal(h.view.location.hash,'#/implementations?target=react-ts');assert.equal(h.view.history.length,length);
  }finally{h.close();}
});

test('only visible, owned same-origin implementation frames can send actions or Escape',()=>{
  const h=host();try{
    h.route();const active=h.$('iframe[data-pattern="theme-system"]'),other=h.$('iframe[data-pattern="study-layout"]');
    h.route('react-ts','theme-system');const events=[];
    h.home.addEventListener('retouch:pip-pointer',event=>events.push(event.detail),true);
    h.home.addEventListener('retouch:pip-editing',event=>events.push(event.detail),true);
    const pointer={type:'retouch-preview-pointer',pointerType:'mouse',x:20,y:30,buttons:0};
    h.receive(active,pointer,'https://other.test');h.receive(null,pointer);h.receive(other,pointer);
    h.receive(active,{...pointer,x:Infinity});h.receive(active,{...pointer,x:401});
    assert.equal(events.length,0);
    h.receive(active,pointer);assert.equal(events.length,1);assert.equal(events[0].clientX,50);
    h.view.history.replaceState(null,'','https://retouch.test/retouch-ui/#/implementations?target=react-ts&example=theme-system');
    const initial=h.view.location.hash;
    h.receive(other,{type:'retouch-preview-escape'});assert.equal(h.view.location.hash,initial);
    h.$('[data-impl-tab=code]').click();const codeHash=h.view.location.hash;
    h.receive(active,{type:'retouch-preview-escape'});assert.equal(h.view.location.hash,codeHash);
    h.$('[data-impl-tab=preview]').click();h.receive(active,{type:'retouch-preview-escape'});
    assert.equal(h.view.location.hash,'#/implementations?target=react-ts');
    h.route('vue');h.receive(active,pointer);assert.equal(events.length,1);
  }finally{h.close();}
});

async function fixture(){
  const directory=await mkdtemp(path.join(tmpdir(),'retouch-implementations-test-')),out=path.join(directory,'site');
  for(const target of implementationTargets){
    const project=path.join(directory,'implementations',target.id);await mkdir(path.join(project,'src'),{recursive:true});
    const record=sourceRecord(target.id);
    const demos=implementationPatterns.map(pattern=>({id:pattern.id,entry:'src/example.txt',files:['src/example.txt','README.md']}));
    const files={'manifest.json':JSON.stringify({...record,files:undefined,demos}),'src/example.txt':`Exact ${target.id} source.\nUnicode: café · 你好.\n`,'README.md':'# Install this project\n','LICENSE':'Retained license\n','NOTICE':'Retained attribution\n','.env.local':'SECRET=not-for-export\n','asset.bin':Buffer.from([0,1,255,128]),'run.sh':'#!/bin/sh\nprintf "ready\\n"\n'};
    for(const [name,content]of Object.entries(files))await writeFile(path.join(project,name),content);
    await (await import('node:fs/promises')).chmod(path.join(project,'run.sh'),0o755);
    for(const dir of ['node_modules','dist','out','.git','.next','.build','coverage']){await mkdir(path.join(project,dir),{recursive:true});await writeFile(path.join(project,dir,'ignored.txt'),'generated or excluded');}
    const compiled=target.id==='nextjs'?'out/examples/theme-system':'dist';await mkdir(path.join(project,compiled),{recursive:true});await writeFile(path.join(project,compiled,'index.html'),'<title>Fixture compiled preview</title>');
  }
  return{directory,out,cleanup:()=>rm(directory,{recursive:true,force:true})};
}

test('source archives round-trip with Python zipfile, retaining UTF-8, binary bytes, and executable metadata',async()=>{
  const directory=await mkdtemp(path.join(tmpdir(),'retouch-zip-test-'));try{
    const archive=path.join(directory,'project.zip');
    await writeFile(archive,zipFiles([{path:'project/README.md',content:'# Café · 你好\n'},{path:'project/empty.txt',content:''},{path:'project/asset.bin',content:Buffer.from([0,1,2,254,255])},{path:'project/run.sh',content:'#!/bin/sh\nexit 0\n',executable:true}]));
    const {stdout}=await exec('python3',['-c','import sys,zipfile,json\nwith zipfile.ZipFile(sys.argv[1]) as z:\n assert z.testzip() is None\n assert z.read("project/README.md").decode()=="# Café · 你好\\n"\n assert z.read("project/empty.txt")==b""\n assert z.read("project/asset.bin")==bytes([0,1,2,254,255])\n assert (z.getinfo("project/run.sh").external_attr >> 16) & 0o777 == 0o755\n assert (z.getinfo("project/README.md").external_attr >> 16) & 0o777 == 0o644\n z.extractall(sys.argv[2])\n print(json.dumps(z.namelist()))',archive,path.join(directory,'extracted')]);
    assert.equal(JSON.parse(stdout).length,4);assert.equal(await readFile(path.join(directory,'extracted/project/run.sh'),'utf8'),'#!/bin/sh\nexit 0\n');
    assert.equal(crc32(Buffer.from('123456789')),0xcbf43926);
    assert.throws(()=>zipFiles([{path:'../outside.txt',content:'x'}]),/Unsafe archive path/);
    assert.throws(()=>zipFiles([{path:'/outside.txt',content:'x'}]),/Unsafe archive path/);
  }finally{await rm(directory,{recursive:true,force:true});}
});

test('build packages all nine real target contracts, excludes generated/private files, and exports exact source bytes',async()=>{
  const f=await fixture();try{
    await buildImplementations(f.directory,f.out,{compile:false});
    const catalogue=JSON.parse(await readFile(path.join(f.out,'implementations/catalog.json'),'utf8'));
    assert.equal(catalogue.length,9);assert.equal(catalogue.flatMap(entry=>entry.examples).length,36);
    for(const target of implementationTargets){
      const record=JSON.parse(await readFile(path.join(f.out,'implementations',target.id,'source.json'),'utf8'));
      assert.equal(record.files.find(file=>file.path==='src/example.txt').content,`Exact ${target.id} source.\nUnicode: café · 你好.\n`);
      assert.equal(record.files.some(file=>file.path==='asset.bin'),false);
      assert.equal(record.files.some(file=>/\.env|node_modules|ignored.txt/.test(file.path)),false);
      if(target.family==='web')await stat(path.join(f.out,'implementations',target.id,target.id==='nextjs'?'examples/theme-system/index.html':'index.html'));
      else assert.match(record.previewStatus,/Native source/);
    }
    const {stdout}=await exec('python3',['-c','import sys,pathlib,zipfile,json\nroot=pathlib.Path(sys.argv[1]); counts={}\nfor archive in root.glob("retouch-*.zip"):\n with zipfile.ZipFile(archive) as z:\n  assert z.testzip() is None\n  names=z.namelist()\n  assert any(n.endswith("/asset.bin") for n in names)\n  assert not any(".env" in n or "node_modules" in n or "ignored.txt" in n for n in names)\n  assert all(n.startswith(archive.stem+"/") for n in names)\n  assert all(any(n.endswith("/"+required) for n in names) for required in ["README.md","LICENSE","NOTICE","manifest.json"])\n  counts[archive.name]=len(names)\nprint(json.dumps(counts))',path.join(f.out,'downloads')]);
    assert.equal(Object.keys(JSON.parse(stdout)).length,9);
    const names=await projectFiles(path.join(f.directory,'implementations/react-ts'));assert.ok(names.includes('asset.bin'));assert.equal(names.includes('.env.local'),false);
  }finally{await f.cleanup();}
});

test('build rejects a manifest that names a missing actual component file',async()=>{
  const f=await fixture();try{
    const manifestPath=path.join(f.directory,'implementations/react-ts/manifest.json');const record=JSON.parse(await readFile(manifestPath,'utf8'));record.demos[0].entry='src/does-not-exist.tsx';await writeFile(manifestPath,JSON.stringify(record));
    await assert.rejects(buildImplementations(f.directory,f.out,{compile:false}),/Invalid implementation source mapping/);
  }finally{await f.cleanup();}
});

test('Get component copies the selected stack entry and offers its complete archive',async()=>{
  const dom=new JSDOM('<section></section>',{url:'https://retouch.test/retouch-ui/'});
  try{
    const panel=dom.window.document.querySelector('section'),demo=implementationPatterns[0],copied=[];
    panel.innerHTML=renderComponentSource(demo);
    const expected=sourceRecord('vue');
    let fetchPath;
    dom.window.fetch=async path=>{fetchPath=path;return {ok:true,json:async()=>expected};};
    bindComponentSource(panel,demo,{copy:text=>copied.push(text),webSource:()=>'<html>Runnable web example</html>'});
    const button=panel.querySelector('[data-copy-component]');
    button.click();
    assert.match(copied.at(-1),/Runnable web example/);
    panel.querySelector('[data-source-stack="vue"]').click();
    assert.equal(button.disabled,true);
    await flush();
    assert.equal(fetchPath,'./implementations/vue/source.json');
    assert.equal(button.disabled,false);
    button.click();
    assert.equal(copied.at(-1),expected.files[0].content);
    assert.equal(panel.querySelector('[data-source-download]').download,'retouch-vue.zip');
    assert.equal(panel.querySelector('[data-source-files]').hidden,false);
    panel.querySelector('[data-source-stack="web"]').click();
    assert.equal(panel.querySelector('[data-source-download]').download,'retouch-theme-system.html');
  }finally{dom.window.close();}
});
