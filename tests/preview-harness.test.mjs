import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {JSDOM} from 'jsdom';

const html=await readFile(new URL('../preview.html',import.meta.url),'utf8');

test('responsive harness opens standalone comparison routes and resizes without replacing the live page',()=>{
  const query=new URLSearchParams({width:'320',height:'480',page:'comparisons/retouch'});
  const dom=new JSDOM(html,{url:'https://retouch.test/retouch-ui/preview.html?'+query,runScripts:'dangerously',pretendToBeVisual:true});
  try{
    const {document}=dom.window,frame=document.querySelector('#site-preview'),viewport=document.querySelector('#device-size'),page=document.querySelector('#preview-page');
    assert.equal(frame.src,'https://retouch.test/retouch-ui/comparisons/retouch/');
    assert.equal(frame.style.width,'320px');assert.equal(frame.style.height,'480px');
    assert.match(frame.title,/Retouch landing page/);
    const child=frame.contentWindow,doc=frame.contentDocument;
    if(!doc.documentElement)doc.append(doc.createElement('html'));if(!doc.body)doc.documentElement.append(doc.createElement('body'));
    const draft=doc.createElement('input');draft.value='Keep this form draft';doc.body.append(draft);
    viewport.value='390';viewport.dispatchEvent(new dom.window.Event('change',{bubbles:true}));
    assert.equal(frame.style.width,'390px');assert.equal(frame.contentWindow,child);assert.equal(frame.contentDocument,doc);
    assert.equal(doc.querySelector('input'),draft);assert.equal(draft.value,'Keep this form draft');
    assert.equal(new URLSearchParams(dom.window.location.search).get('width'),'390');
    page.value='comparisons';page.dispatchEvent(new dom.window.Event('change',{bubbles:true}));
    assert.equal(frame.src,'https://retouch.test/retouch-ui/comparisons/');
    page.value='implementations?target=vue';page.dispatchEvent(new dom.window.Event('change',{bubbles:true}));
    assert.equal(frame.src,'https://retouch.test/retouch-ui/index.html#/implementations?target=vue');
    assert.equal(new URLSearchParams(dom.window.location.search).get('page'),'implementations?target=vue');
    assert.equal(frame.style.width,'390px');assert.equal(frame.style.height,'480px');
  }finally{dom.window.close();}
});
