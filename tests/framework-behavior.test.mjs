import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {build} from 'vite';
import ts from 'typescript';
import {parse,compileScript} from '@vue/compiler-sfc';
import {compile} from 'svelte/compiler';
import {JSDOM,VirtualConsole} from 'jsdom';

// Exercise the shipped framework components, rather than a parallel selection model.
// JSDOM verifies state, semantics and focus; browser geometry/device QA is separate.
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const targets=['react-ts','vue','svelte','nextjs','tailwind'];
const componentCompiler={name:'framework-fixtures',enforce:'pre',transform(source,filename){
  if(filename.endsWith('.vue')){
    const {descriptor}=parse(source,{filename});
    const script=compileScript(descriptor,{id:'fixture',inlineTemplate:true}).content;
    return {code:ts.transpileModule(script,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText};
  }
  if(filename.endsWith('.svelte'))return {code:compile(source,{filename,generate:'client',dev:false}).js.code};
}};

async function mount(target,name){
  const suffix=target==='vue'?'vue':target==='svelte'?'svelte':'tsx';
  const entry=JSON.stringify(path.join(root,'implementations',target,'src/components',name+'.'+suffix));
  const contents=target==='vue'
    ? `import {createApp,nextTick} from 'vue';import Component from ${entry};
       const app=createApp(Component);app.mount(document.querySelector('#fixture'));
       window.fixture={ready:nextTick(),run:async action=>{action();await nextTick();await nextTick();},dispose:()=>app.unmount()};`
    : target==='svelte'
      ? `import {mount,unmount,flushSync,tick} from 'svelte';import Component from ${entry};
         const instance=mount(Component,{target:document.querySelector('#fixture')});flushSync();
         window.fixture={ready:tick(),run:async action=>{flushSync(action);await tick();},dispose:()=>unmount(instance)};`
      : `import React,{act} from 'react';import {createRoot} from 'react-dom/client';import {${name} as Component} from ${entry};
         window.IS_REACT_ACT_ENVIRONMENT=true;const app=createRoot(document.querySelector('#fixture'));
         window.fixture={ready:act(()=>app.render(React.createElement(Component))),run:action=>act(action),dispose:()=>act(()=>app.unmount())};`;
  const fixtureId=path.join(root,'tests','framework-fixture.tsx');
  const fixturePlugin={name:'fixture-entry',resolveId:id=>id===fixtureId?id:undefined,load:id=>id===fixtureId?contents:undefined};
  const bundled=await build({root,configFile:false,logLevel:'silent',plugins:[fixturePlugin,componentCompiler],build:{write:false,minify:false,lib:{entry:fixtureId,name:'RetouchBehaviorFixture',formats:['iife']}},define:{'process.env.NODE_ENV':'"development"','__VUE_OPTIONS_API__':'true','__VUE_PROD_DEVTOOLS__':'false','__VUE_PROD_HYDRATION_MISMATCH_DETAILS__':'false'}});
  const errors=[],console=new VirtualConsole();
  console.on('jsdomError',error=>errors.push(error.message));
  const dom=new JSDOM('<main id="fixture"></main><button id="after">After the example</button>',{url:'https://retouch.test/',runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:console});
  const view=dom.window;
  // React's async act uses the browser task channel, which JSDOM does not expose.
  view.MessageChannel=class {
    port1={onmessage:null};
    port2={postMessage:()=>setTimeout(()=>this.port1.onmessage?.(),0)};
  };
  view.matchMedia=query=>({matches:query.includes('reduced-motion'),media:query,addEventListener(){},removeEventListener(){}});
  view.HTMLElement.prototype.scrollIntoView=function(){};
  view.HTMLElement.prototype.showPopover=function(){};
  view.HTMLElement.prototype.hidePopover=function(){};
  const output=Array.isArray(bundled)?bundled[0].output:bundled.output;
  view.eval(output.find(item=>item.type==='chunk').code);
  await view.fixture.ready;
  const $=selector=>view.document.querySelector(selector),all=selector=>[...view.document.querySelectorAll(selector)];
  const run=action=>view.fixture.run(action);
  const click=element=>run(()=>element.click());
  const key=(element,key)=>run(()=>element.dispatchEvent(new view.KeyboardEvent('keydown',{key,bubbles:true,cancelable:true})));
  const pointer=(element,type)=>run(()=>{
    const event=new view.MouseEvent(type,{bubbles:true,cancelable:true});Object.defineProperty(event,'pointerType',{value:'mouse'});element.dispatchEvent(event);
  });
  const input=(element,value)=>run(()=>{
    const prototype=element.tagName==='TEXTAREA'?view.HTMLTextAreaElement.prototype:view.HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(prototype,'value').set.call(element,value);
    element.dispatchEvent(new view.Event('input',{bubbles:true}));
  });
  return {view,$,all,run,click,key,pointer,input,errors,async dispose(){await view.fixture.dispose();dom.window.close();}};
}

for(const target of targets){
  test(target+' dropdown retains selection through exploration, disabled options, empty data and Reset',async()=>{
    const h=await mount(target,'CustomSelect');
    try{
      const trigger=h.$('[role=combobox]'),value=()=>trigger.querySelector('strong').textContent;
      const active=()=>h.view.document.getElementById(trigger.getAttribute('aria-activedescendant'));
      assert.equal(h.$('.cs-project h2').textContent,'Website refresh');
      assert.equal(h.$('.cs-project-count').textContent,'04 / 08');
      assert.equal(value(),'Mira Ross');
      assert.equal(trigger.querySelector('small').textContent,'Product designer');
      trigger.focus();await h.click(trigger);
      assert.equal(h.all('[role=option]').length,5);
      assert.match(h.$('[role=option][aria-disabled=true]').textContent,/Eli Reed/);
      await h.key(trigger,'ArrowDown');assert.match(active().textContent,/Theo Park/);
      assert.equal(value(),'Mira Ross','exploration must not commit');
      await h.key(trigger,'Escape');assert.equal(trigger.getAttribute('aria-expanded'),'false');
      assert.equal(value(),'Mira Ross');assert.equal(h.view.document.activeElement,trigger);
      await h.key(trigger,'ArrowDown');await h.key(trigger,'End');assert.match(active().textContent,/Jules Ford/);
      await h.key(trigger,'ArrowUp');assert.match(active().textContent,/Aya Chen/,'disabled Eli is skipped');
      await h.key(trigger,'ArrowDown');await h.key(trigger,'Enter');assert.equal(value(),'Jules Ford');

      await h.click(trigger);await h.pointer(h.all('[role=option]')[1],'pointermove');
      await h.key(trigger,'Enter');assert.equal(value(),'Theo Park','mouse exploration and keyboard commit agree');
      await h.click(trigger);await h.click(h.$('[role=option][aria-disabled=true]'));
      assert.equal(value(),'Theo Park','an unavailable option cannot be committed');
      await h.pointer(h.$('#after'),'pointerdown');assert.equal(trigger.getAttribute('aria-expanded'),'false');
      assert.equal(value(),'Theo Park','outside dismissal preserves the committed choice');

      const unavailable=h.$('.cs-example-controls input');await h.click(unavailable);
      assert.equal(unavailable.checked,true);assert.match(h.$('.cs-assignment').textContent,/existing assignment is preserved/);
      await h.click(trigger);assert.equal(h.all('[role=option]').length,0);
      assert.match(h.$('.cs-empty-message').textContent,/current assignment is kept/);
      await h.key(trigger,'Enter');assert.equal(value(),'Theo Park');
      await h.key(trigger,'Escape');
      await h.click(h.$('.cs-example-controls button'));
      assert.equal(unavailable.checked,false);assert.equal(value(),'Mira Ross');
      assert.equal(h.view.document.activeElement,trigger);
      assert.match(h.$('.cs-assignment').textContent,/Mira owns the next design review/);
      assert.deepEqual(h.errors,[]);
    }finally{await h.dispose();}
  });

  test(target+' composer exposes its associated empty-title error and retains the draft after closing',async()=>{
    const h=await mount(target,'MorphStudy');
    try{
      const trigger=h.$('.morph-trigger');await h.click(trigger);
      const form=h.$('.morph-form'),title=h.$('input[name=title]'),note=h.$('textarea[name=note]');
      await h.run(()=>form.requestSubmit());
      assert.equal(title.getAttribute('aria-invalid'),'true');
      assert.equal(h.$('[role=alert]').hidden,false);assert.match(h.$('[role=alert]').textContent,/Give your component a name/);
      assert.equal(title.getAttribute('aria-describedby'),h.$('[role=alert]').id);
      assert.equal(h.view.document.activeElement,title);
      await h.input(title,'A retained draft');await h.input(note,'Keep this context.');
      await h.click(form.querySelector('[aria-label="Close composer"]'));
      await h.click(trigger);assert.equal(title.value,'A retained draft');assert.equal(note.value,'Keep this context.');
      await h.run(()=>form.requestSubmit());assert.equal(h.$('.morph-success').hidden,false);
      assert.match(h.$('.morph-success').textContent,/A retained draft/);
      await h.click(h.$('.morph-success button'));assert.equal(h.view.document.activeElement,trigger);
      assert.deepEqual(h.errors,[]);
    }finally{await h.dispose();}
  });
}
