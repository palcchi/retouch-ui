import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {bindComponentSource,implementationAssetURL,implementationPreviewURL,implementationTargets,renderComponentSource} from '../src/implementation-targets.js';

test('a fresh gallery revision requests matching uncached preview, source, and download URLs',()=>{
  const revision='abcdef123456';
  for(const target of implementationTargets){
    const preview=implementationPreviewURL(target.id,'custom-select',revision);
    if(target.family==='native'){assert.equal(preview,null);continue;}
    const url=new URL(preview,'https://palcchi.github.io/retouch-ui/');
    assert.equal(url.searchParams.get('v'),revision);
    if(target.id==='nextjs')assert.equal(url.pathname,'/retouch-ui/implementations/nextjs/examples/custom-select/');
    else assert.equal(url.searchParams.get('example'),'custom-select');
  }
  assert.equal(implementationAssetURL('./implementations/react-ts/source.json',revision),'./implementations/react-ts/source.json?v='+revision);
  assert.equal(implementationAssetURL('./downloads/retouch-react-ts.zip',revision),'./downloads/retouch-react-ts.zip?v='+revision);
});

test('source development keeps ordinary URLs and unknown revisions cannot become query content',()=>{
  const path='./implementations/vue/?example=study-layout';
  assert.equal(implementationAssetURL(path),path);
  assert.equal(implementationAssetURL(path,'bad&example=other'),path);
  assert.equal(implementationPreviewURL('unknown','custom-select','abcdef123456'),null);
});

test('component source combines vanilla files and follows the latest framework project selection',async()=>{
  const demo={id:'custom-select',title:'A choice with context'};
  const html='<!doctype html><style>button{color:red}</style><button>Choose</button><script>void 0</script>';
  const dom=new JSDOM('<main>'+renderComponentSource(demo)+'</main>',{url:'https://retouch.example/'});
  const {window}=dom;
  try{
    const panel=window.document.querySelector('main'),pending=new Map();
    const find=selector=>panel.querySelector(selector);
    const change=(select,value)=>{
      select.value=value;
      select.dispatchEvent(new window.Event('change',{bubbles:true}));
    };
    const copies=[];
    const manifest=(id,entry,content)=>({
      ok:true,
      json:async()=>({target:id,demos:[{id:demo.id,entry,files:[entry,'README.md']}],files:[
        {path:entry,content},{path:'README.md',content:'Run the project'}
      ]})
    });
    window.fetch=url=>new Promise(resolve=>pending.set(url,resolve));
    bindComponentSource(panel,{copy:source=>copies.push(source),webSource:()=>html});
    const toggle=find('[data-show-source]'),code=find('[data-source-code]'),stack=find('[data-source-stack]');
    assert.equal(stack.options.length,implementationTargets.length+1);
    assert.equal(code.hidden,true);
    toggle.click();
    assert.equal(code.textContent,html);
    assert.equal(code.querySelector('button'),null);
    find('[data-copy-component]').click();
    change(stack,'vue');
    change(stack,'swiftui');
    pending.get('./implementations/swiftui/source.json')(manifest('swiftui','Sources/Choice.swift','struct Choice: View {}'));
    await new Promise(resolve=>setImmediate(resolve));
    pending.get('./implementations/vue/source.json')(manifest('vue','src/Choice.vue','<template />'));
    await new Promise(resolve=>setImmediate(resolve));
    assert.equal(code.textContent,'struct Choice: View {}');
    assert.equal(find('[data-source-download]').download,'retouch-swiftui.zip');
    change(find('[data-source-files] select'),'README.md');
    assert.equal(code.textContent,'Run the project');
    find('[data-copy-component]').click();
    assert.deepEqual(copies,[html,'Run the project']);
    change(stack,'web');
    assert.equal(find('[data-source-download]').download,'retouch-custom-select.html');
    toggle.click();
    assert.equal(code.textContent,html);
  }finally{
    window.close();
  }
});
