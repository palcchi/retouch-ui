import {readdir,readFile,writeFile,mkdir,cp,stat} from 'node:fs/promises';
import {spawn} from 'node:child_process';
import path from 'node:path';
import {implementationTargets,implementationPatterns} from '../src/implementation-targets.js';
import {zipFiles} from './archive.mjs';

export const implementationExcluded = new Set(['node_modules','dist','dist-native','out','build','.next','.svelte-kit','.dart_tool','.gradle','.build','.expo','.cxx','Pods','.git','__pycache__','.DS_Store','coverage']);
export async function projectFiles(directory,relative='') {
  const result=[];
  for(const item of await readdir(path.join(directory,relative),{withFileTypes:true})) {
    if(implementationExcluded.has(item.name)||item.name.endsWith('.tsbuildinfo')||item.name.startsWith('.env'))continue;
    const name=path.posix.join(relative,item.name);
    if(item.isDirectory())result.push(...await projectFiles(directory,name));
    else if(item.isFile())result.push(name);
  }
  return result.sort();
}
const language=file=>({tsx:'tsx',ts:'typescript',jsx:'jsx',js:'javascript',mjs:'javascript',vue:'vue',svelte:'svelte',css:'css',html:'html',json:'json',md:'markdown',swift:'swift',dart:'dart',kt:'kotlin',kts:'kotlin',yaml:'yaml',yml:'yaml',toml:'toml',xml:'xml',sh:'shell',properties:'properties'})[file.split('.').at(-1)]||'text';
function run(command,args,cwd,env={}) {
  return new Promise((resolve,reject)=>{const proc=spawn(command,args,{cwd,stdio:'inherit',env:{...process.env,...env}});proc.on('error',reject);proc.on('exit',code=>code===0?resolve():reject(new Error(command+' '+args.join(' ')+' failed ('+code+')')));});
}

export async function buildImplementations(root,out,{compile=true}={}) {
  const catalogue=[];
  await mkdir(path.join(out,'downloads'),{recursive:true});
  for(const target of implementationTargets) {
    const project=path.join(root,'implementations',target.id),destination=path.join(out,'implementations',target.id);
    const manifest=JSON.parse(await readFile(path.join(project,'manifest.json'),'utf8'));
    if(manifest.target!==target.id)throw new Error('Mismatched implementation target: '+target.id);
    const ids=new Set(manifest.demos.map(demo=>demo.id));
    if(ids.size!==implementationPatterns.length||implementationPatterns.some(pattern=>!ids.has(pattern.id)))throw new Error('Incomplete implementation catalogue: '+target.id);
    const names=await projectFiles(project),nameSet=new Set(names);
    if(!nameSet.has('LICENSE')||!nameSet.has('NOTICE')||!nameSet.has('README.md'))throw new Error('Missing project instructions or attribution: '+target.id);
    for(const demo of manifest.demos) {
      if(!Array.isArray(demo.files)||!demo.files.length||!demo.entry||!nameSet.has(demo.entry)||demo.files.some(file=>!nameSet.has(file)))throw new Error('Invalid implementation source mapping: '+target.id+'/'+demo.id);
    }
    if(target.family==='web') {
      if(compile) {
        await run('npm',['run','check','--workspace','implementations/'+target.id],root);
        await run('npm',['run','build','--workspace','implementations/'+target.id],root,target.id==='nextjs'?{RETOUCH_BASE_PATH:(process.env.RETOUCH_SITE_BASE_PATH||'').replace(/\/$/,'')+'/implementations/nextjs',NEXT_TELEMETRY_DISABLED:'1'}:{});
      }
      const compiled=path.join(project,target.id==='nextjs'?'out':'dist');
      await stat(path.join(compiled,target.id==='nextjs'?'examples/theme-system/index.html':'index.html'));
      await cp(compiled,destination,{recursive:true});
    }else await mkdir(destination,{recursive:true});
    const entries=[],files=[];
    for(const file of names) {
      const content=await readFile(path.join(project,file)),info=await stat(path.join(project,file));
      entries.push({path:'retouch-'+target.id+'/'+file,content,executable:!!(info.mode&0o111)});
      if(!content.includes(0)&&content.length<800000)files.push({path:file,language:language(file),content:content.toString('utf8')});
    }
    const record={...target,...manifest,target:target.id,label:target.label,family:target.family,files,download:'./downloads/retouch-'+target.id+'.zip',previewStatus:target.family==='web'?'Compiled web preview':'Native source; run in its platform tools'};
    await writeFile(path.join(destination,'source.json'),JSON.stringify(record));
    await cp(path.join(project,'LICENSE'),path.join(destination,'LICENSE'));
    await cp(path.join(project,'NOTICE'),path.join(destination,'NOTICE'));
    if(nameSet.has('THIRD_PARTY.md'))await cp(path.join(project,'THIRD_PARTY.md'),path.join(destination,'THIRD_PARTY.md'));
    if(names.some(file=>file.startsWith('licenses/')))await cp(path.join(project,'licenses'),path.join(destination,'licenses'),{recursive:true});
    await writeFile(path.join(out,'downloads','retouch-'+target.id+'.zip'),zipFiles(entries));
    catalogue.push({id:target.id,label:target.label,family:target.family,examples:manifest.demos.map(demo=>demo.id),previewStatus:record.previewStatus,validation:manifest.validation||null});
  }
  await writeFile(path.join(out,'implementations','catalog.json'),JSON.stringify(catalogue,null,2));
  console.log('Built '+catalogue.length+' target projects, '+catalogue.reduce((sum,item)=>sum+item.examples.length,0)+' explicit implementation records, and complete source archives.');
}
