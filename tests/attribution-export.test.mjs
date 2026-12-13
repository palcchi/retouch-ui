import test from 'node:test';
import assert from 'node:assert/strict';
import {Script} from 'node:vm';
import {JSDOM} from 'jsdom';
import {buildDemoDocument,sourceAttributionHeader} from '../src/runtime.js';
import {attributionText,attributionUrl,projectLicenseText} from '../src/attribution.js';
import {fontFace} from '../src/font.js';
import {playgroundSprite} from '../src/playground-sprite.js';

const demo={id:'attribution-test',title:'An attributed example',category:'foundations',html:'<section><h1>A useful interaction</h1><button type="button" id="example-action">Try it</button></section>',css:'section{max-width:420px;margin:auto}',setup:function(){document.querySelector('#example-action').addEventListener('click',event=>event.currentTarget.textContent='Tried');}};
const scriptFor=html=>[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(match=>match[1]);

test('standalone HTML retains the complete original license and one ordinary linked footer',()=>{
  const html=buildDemoDocument(demo,{standalone:true});
  assert.ok(html.startsWith('<!doctype html>\n'+sourceAttributionHeader('html')));
  assert.ok(html.includes('<!--\n'+projectLicenseText+'\n-->'),'The complete original-material license travels in the document.');
  const dom=new JSDOM(html);
  try{
    const d=dom.window.document,footers=d.querySelectorAll('footer.retouch-attribution');assert.equal(footers.length,1);
    const footer=footers[0],credit=footer.querySelector('a');
    assert.equal(footer.parentElement,d.body);assert.equal(footer.previousElementSibling.id,'demo-root');
    assert.equal(credit.textContent,attributionText);assert.equal(credit.href,attributionUrl);assert.equal(footer.querySelector('svg,img,canvas'),null);
    assert.equal(dom.window.getComputedStyle(footer).position,'static');assert.equal(dom.window.getComputedStyle(footer).fontSize,'12px');
    assert.equal(d.querySelectorAll('#example-action').length,1);assert.equal(d.querySelector('meta[name=viewport]').content.includes('maximum-scale'),false);
    assert.ok(html.includes(fontFace),'Geist and its complete OFL notice remain embedded.');
    const scripts=scriptFor(html);assert.equal(scripts.length,1);assert.doesNotThrow(()=>new Script(scripts[0]));
  }finally{dom.window.close();}
});

test('branded host previews retain source notices without adding an obstructing second credit',()=>{
  for(const options of [{},{compact:true},{surface:'transparent'},{standalone:true,compact:true}]){
    const html=buildDemoDocument(demo,options);
    assert.ok(html.includes(projectLicenseText));
    assert.doesNotMatch(html,/<footer class="retouch-attribution"/);
    assert.doesNotMatch(html,/A normal document footer/);
  }
});

test('attributed icon exports retain their existing sprite, font, and asset base',()=>{
  const html=buildDemoDocument({...demo,category:'apps',html:demo.html+'<svg aria-hidden="true"><use href="/retouch-ui/assets/playground/phosphor-regular.svg#play"></use></svg>'},{standalone:true});
  assert.ok(html.includes(playgroundSprite));assert.ok(html.includes(fontFace));assert.match(html,/<base href="https:\/\/palcchi.github.io\/retouch-ui\/">/);
  assert.match(html,/<use href="#play">/);assert.ok(html.includes(projectLicenseText));
  assert.equal((html.match(/<footer class="retouch-attribution"/g)||[]).length,1);
});

test('snippet headers use valid comments and preserve an executable JavaScript fragment',()=>{
  for(const format of ['html','css','js']){
    const header=sourceAttributionHeader(format);assert.ok(header.includes(attributionText));assert.ok(header.includes(attributionUrl));assert.ok(header.includes('/ATTRIBUTION.md'));
    assert.ok(header.startsWith(format==='html'?'<!--':'/*'));assert.ok(header.endsWith(format==='html'?'-->':'*/'));
  }
  assert.doesNotThrow(()=>new Script(sourceAttributionHeader('js')+'\n('+demo.setup.toString()+')();'));
});
