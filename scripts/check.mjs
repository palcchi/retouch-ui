import {readdir,readFile} from 'node:fs/promises';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {demos} from '../src/catalog.js';
import {buildDemoDocument} from '../src/runtime.js';
const categories=new Set(['foundations','layouts','components','motion','states','flows','accessibility','quality','practice','apps','studies']);
const ids=new Set();let failed=0;
for(const demo of demos){
 for(const key of ['id','title','category','summary','html','css','usage'])if(typeof demo[key]!=='string'||!demo[key].trim()){console.error(`${demo.id}: missing ${key}`);failed++;}
 for(const key of ['tags','steps','accessibility','performance','principles','sources'])if(!Array.isArray(demo[key])||!demo[key].length){console.error(`${demo.id}: missing ${key}`);failed++;}
 if(ids.has(demo.id)||!categories.has(demo.category)||!/^[a-z][a-z0-9-]+$/.test(demo.id)){console.error('Invalid or duplicate ID/category',demo.id);failed++;}ids.add(demo.id);
 try{new Function(`return (${demo.setup.toString()})`);const doc=buildDemoDocument(demo);if(!doc.includes('<!doctype html>')||!doc.includes('demo-announcement'))throw new Error('Incomplete export');}catch(error){console.error(demo.id,error.message);failed++;}
}
for(const demo of demos)for(const related of demo.related||[])if(!ids.has(related)){console.error(demo.id,'unknown related example',related);failed++;}
async function walk(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const target=path.join(dir,entry.name);if(entry.isDirectory())await walk(target);else if(target.endsWith('.js')||target.endsWith('.mjs'))try{execFileSync(process.execPath,['--check',target],{stdio:'pipe'});}catch(error){console.error(target,error.stderr?.toString());failed++;}}}
await walk('src');await walk('scripts');
const index=await readFile('index.html','utf8');if(!index.includes('lang="en"')||!index.includes('name="viewport"')){console.error('Missing document language or viewport');failed++;}
console.log(`${demos.length} examples; ${ids.size} unique IDs; ${categories.size} categories. Syntax, catalog, related links, and standalone serialization checked.`);
if(failed)process.exit(1);
