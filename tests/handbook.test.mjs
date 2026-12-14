import test from 'node:test';
import assert from 'node:assert/strict';
import {access, readFile} from 'node:fs/promises';
import {demos, byId, sourceModules} from '../src/catalog.js';
import {handbookTopics} from '../src/handbook-data.js';
import {buildDemoDocument} from '../src/runtime.js';

test('all 43 handbook topics map to real examples and explain their coverage',()=>{
  assert.equal(handbookTopics.length,43);
  assert.equal(new Set(handbookTopics.map(topic=>topic.id)).size,43);
  for(let index=0;index<43;index++){
    const topic=handbookTopics[index];
    assert.equal(topic.id,String(index+1).padStart(2,'0'));
    assert.ok(topic.title?.length&&topic.summary?.length>30,topic.id+': missing useful topic copy');
    assert.ok(Array.isArray(topic.demos)&&topic.demos.length,topic.id+': no working example');
    assert.ok(topic.coverage?.length>20,topic.id+': coverage boundary is not explained');
    for(const id of topic.demos)assert.ok(byId.has(id),topic.id+': broken example '+id);
    for(const source of topic.sources||[])assert.equal(new URL(source).protocol,'https:',topic.id+': invalid source URL');
  }
});
test('each example source link points to its actual source module',async()=>{
  for(const demo of demos)await access(new URL('../src/demos/'+(demo.sourceModule||sourceModules[demo.category])+'.js',import.meta.url));
});
test('authored document language and copy are English',async()=>{
  const previousLanguage=/\b(?:untuk|dengan|Pilih|Simpan|Hapus|Tampilkan|sebelum|sesudah|pengguna|tersimpan|mengubah|tombol|Coba|Gunakan|Masukkan|dibuka|berhasil|kembali|Pencarian)\b/i;
  for(const demo of demos){
    const copy=[demo.title,demo.summary,demo.usage,...demo.steps,...demo.accessibility,...demo.performance,...demo.principles.flatMap(p=>[p.title,p.body]),demo.html].join('\n');
    assert.doesNotMatch(copy,previousLanguage,demo.id+': untranslated authored copy');
    assert.match(buildDemoDocument(demo),/<html lang="en"/);
  }
  for(const file of ['index.html','preview.html']){
    const html=await readFile(new URL('../'+file,import.meta.url),'utf8');
    assert.match(html,/<html lang="en"/);
  }
});
test('gallery controls remain directly interactive',async()=>{
  const css=await readFile(new URL('../src/styles.css',import.meta.url),'utf8');
  assert.doesNotMatch(css,/\.demo-cover iframe\s*\{[^}]*pointer-events\s*:\s*none/);
  assert.doesNotMatch(css,/\.demo-open\s*\{[^}]*position\s*:\s*absolute/);
  const script=await readFile(new URL('../src/app.js',import.meta.url),'utf8');
  const inspector=await readFile(new URL('../src/library-inspector.js',import.meta.url),'utf8');
  assert.ok(inspector.includes('renderComponentSource(demo)'));
  assert.ok(script.includes('!entry.isIntersecting'));
  assert.ok(inspector.includes('paused:true'));
});
