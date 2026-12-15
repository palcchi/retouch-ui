import test from 'node:test';
import assert from 'node:assert/strict';
import {access,readFile} from 'node:fs/promises';
import {JSDOM} from 'jsdom';
import {renderCredits} from '../src/credits.js';

test('the credits page gives reusable linked attribution and resolves every bundled notice',async()=>{
  const dom=new JSDOM(renderCredits());
  try{
    const doc=dom.window.document;
    const html=doc.querySelector('[aria-label="Copy HTML credit"]').dataset.copy;
    const snippet=new JSDOM(html);
    assert.equal(snippet.window.document.querySelector('a').href,'https://palcchi.github.io/retouch-ui/');
    assert.equal(snippet.window.document.querySelector('a').textContent,'Built with Retouch UI');snippet.window.close();
    assert.match(doc.querySelector('[aria-label="Copy Markdown credit"]').dataset.copy,/\[Retouch UI\]\(https:\/\/palcchi.github.io\/retouch-ui\/\)/);
    for(const link of doc.querySelectorAll('a[href^="./"]'))await access(new URL('../'+link.getAttribute('href').slice(2),import.meta.url));
    assert.equal(doc.querySelectorAll('.credits-inventory tbody tr').length,7);
    assert.ok(doc.querySelector('.credits-inventory a[href="./licenses/QRCode-Generator-MIT.txt"]'));
  }finally{dom.window.close();}
});

test('the website brand is text-only and its entry point no longer requests the old icon',async()=>{
  const [source,index]=await Promise.all(['src/app.js','index.html'].map(path=>readFile(new URL('../'+path,import.meta.url),'utf8')));
  const match=source.match(/function brand\(\)\{return '([^\n]+?)';\}/);assert.ok(match);
  const dom=new JSDOM(match[1]);
  try{assert.equal(dom.window.document.querySelector('.brand').textContent,'retouch ui');assert.equal(dom.window.document.querySelector('svg,img'),null);}finally{dom.window.close();}
  assert.match(index,/<link rel="icon" href="data:,">/);assert.match(index,/src\/navigation\.css/);
});
