import {cp,mkdir,rm,writeFile,readFile,readdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {demos} from '../src/catalog.js';
import {buildDemoDocument} from '../src/runtime.js';
import {buildImplementations,projectFiles} from './build-implementations.mjs';
import {zipFiles} from './archive.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out=path.join(root,'dist');
async function filesWithin(dir){const files=[];for(const entry of await readdir(dir,{withFileTypes:true})){const full=path.join(dir,entry.name);if(entry.isDirectory())files.push(...await filesWithin(full));else files.push(full);}return files.sort();}
const sourceFiles=await filesWithin(path.join(root,'src'));
await rm(out,{recursive:true,force:true});
await mkdir(path.join(out,'examples'),{recursive:true});
for(const name of ['index.html','preview.html','favicon.svg','src','skills','licenses','assets','docs','LICENSE','ATTRIBUTION.md','NOTICE','llms.txt'])await cp(path.join(root,name),path.join(out,name),{recursive:true});
await cp(path.join(root,'comparisons'),path.join(out,'comparisons'),{recursive:true,filter:file=>!file.split(path.sep).includes('tests')});
await buildImplementations(root,out,{compile:!process.argv.includes('--reuse-compiled')});
const skillFiles=await projectFiles(path.join(root,'skills/retouch-ui'));
await writeFile(path.join(out,'downloads/retouch-ui-skill.zip'),zipFiles(await Promise.all(skillFiles.map(async file=>({path:'retouch-ui/'+file,content:await readFile(path.join(root,'skills/retouch-ui',file))})))));
const implementationFiles=(await projectFiles(path.join(root,'implementations'))).map(file=>path.join(root,'implementations',file));
const comparisonFiles=(await projectFiles(path.join(root,'comparisons'))).map(file=>path.join(root,'comparisons',file));
const digest=createHash('sha256');for(const file of [...sourceFiles,...implementationFiles,...comparisonFiles]){digest.update(path.relative(root,file));digest.update(await readFile(file));}
const version=digest.digest('hex').slice(0,12);
// Version all source-module imports so an updated HTML entry cannot load stale code.
for(const file of sourceFiles){if(!file.endsWith('.js'))continue;const target=path.join(out,path.relative(root,file));let code=await readFile(target,'utf8');code=code.replace(/(from\s*['"])(\.[^'"\n]+\.js)(['"])/g,`$1$2?v=${version}$3`);code=code.replace(/(\.\/examples\/[^"'`\s]+\.html)/g,`$1?v=${version}`);await writeFile(target,code);}
// Keep both comparison documents and their shared runtime on the same release.
for(const file of comparisonFiles){
  if(file.split(path.sep).includes('tests')||!(/\.(html|js)$/.test(file)))continue;
  const target=path.join(out,path.relative(root,file));let code=await readFile(target,'utf8');
  if(file.endsWith('.html'))code=code.replace(/((?:src|href)=["'])(\.{1,2}\/[^"'?#]+\.(?:css|js|html))(["'])/g,`$1$2?v=${version}$3`).replace('</head>',`<meta name="retouch-build" content="${version}">\n</head>`);
  else code=code.replace(/(from\s*['"])(\.[^'"\n]+\.js)(['"])/g,`$1$2?v=${version}$3`);
  await writeFile(target,code);
}
let index=await readFile(path.join(root,'index.html'),'utf8');
index=index.replace(/\.\/src\/(font|styles|mascot|playground|library|studio|implementations|navigation)\.css/g,`./src/$1.css?v=${version}`).replace('./src/app.js',`./src/app.js?v=${version}`).replace('</head>',`<meta name="retouch-build" content="${version}">\n</head>`);
await writeFile(path.join(out,'index.html'),index);
let preview=await readFile(path.join(root,'preview.html'),'utf8');preview=preview.replaceAll('./index.html',`./index.html?v=${version}`).replace(/(data-src=")(\.\/comparisons\/(?:generic\/|retouch\/)?)"/g,`$1$2?v=${version}"`);await writeFile(path.join(out,'preview.html'),preview);
await writeFile(path.join(out,'.nojekyll'),'');
await writeFile(path.join(out,'404.html'),'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Not found — Retouch UI</title><body style="font:16px/1.6 system-ui;padding:48px;max-width:680px;margin:auto"><h1>This page has moved.</h1><p>Every example is available in the library.</p><a href="https://palcchi.github.io/retouch-ui/">Open Retouch UI →</a></body></html>');
for(const demo of demos)await writeFile(path.join(out,'examples',demo.id+'.html'),buildDemoDocument(demo,{standalone:true}));
await writeFile(path.join(out,'catalog.json'),JSON.stringify(demos.map(({id,category,title,summary,tags,usage,steps,accessibility,performance,principles,sources,variants})=>({id,category,title,summary,tags,usage,steps,accessibility,performance,principles,sources,...(variants?{variants}:{})})),null,2));
await writeFile(path.join(out,'build.json'),JSON.stringify({version,examples:demos.length,implementationTargets:9,implementations:36,landingPages:2}));
console.log(`Built gallery ${version}, ${demos.length} standalone examples, 36 cross-stack implementations, 2 comparison pages, and reusable skill into dist/.`);
