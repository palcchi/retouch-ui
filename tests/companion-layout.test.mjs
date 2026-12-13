import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {mountPipCompanion} from '../src/playground-companion.js';

function mount({withObserver=true}={}) {
  const dom=new JSDOM('<main><input aria-label="Draft"></main><dialog open></dialog>',{pretendToBeVisual:true});
  const {window}=dom,document=window.document,home=document.querySelector('main'),dialog=document.querySelector('dialog');
  window.innerWidth=320;window.innerHeight=667;dialog.dataset.activeTab='preview';
  const observed=new Set();let resized;
  if(withObserver)window.ResizeObserver=class{
    constructor(callback){resized=callback;}
    observe(node){observed.add(node);}
    disconnect(){observed.clear();}
  };
  else window.ResizeObserver=undefined;
  window.requestAnimationFrame=()=>{throw new Error('Chat clearance must not start a frame loop.');};
  window.setInterval=()=>{throw new Error('Chat clearance must not poll geometry.');};
  const controller=new window.AbortController();
  const api=mountPipCompanion({home,dialog,signal:controller.signal});
  let height=231.78,bottom=100;
  api.element.getBoundingClientRect=()=>({height,bottom:window.innerHeight-bottom,top:window.innerHeight-bottom-height,width:280,left:14,right:294});
  const computed=window.getComputedStyle.bind(window);
  window.getComputedStyle=node=>node===api.element?{bottom:bottom+'px'}:computed(node);
  const move=tab=>{dialog.dataset.activeTab=tab;api.move(true,tab);};
  return {window,document,home,dialog,api,controller,observed,move,
    resize(){resized?.();},
    geometry(nextHeight,nextBottom=bottom){height=nextHeight;bottom=nextBottom;},
    clearance(){return Number.parseFloat(dialog.style.getPropertyValue('--pg-companion-clearance'));},
    toggle(){api.element.querySelector('[data-pip-toggle]').click();},
    dispose(){api.destroy();window.close();}
  };
}

test('mobile chat reserves its measured height, bottom offset, and gutter as its content changes',()=>{
  const host=mount();
  try{
    host.move('preview');host.toggle();
    assert.ok(Math.abs(host.clearance()-343.78)<.02);
    const previewBottom=667-host.clearance(),chatTop=667-100-231.78;
    assert.ok(chatTop-previewBottom>=12,'The reported overlap is replaced by a full 12px gap.');

    host.geometry(289.375,112);host.resize();
    assert.ok(Math.abs(host.clearance()-413.38)<.02,'Wrapped content and safe-area placement are included.');
    host.home.querySelector('input').focus();
    const focused=host.document.activeElement;
    host.geometry(250,112);host.api.setContext({title:'Weather',summary:'A changing forecast.',steps:[]});
    assert.equal(host.clearance(),374);assert.equal(host.document.activeElement,focused);

    host.toggle();assert.ok(Number.isNaN(host.clearance()),'Minimized chat does not reserve the expanded area.');
    host.toggle();host.move('code');assert.ok(Number.isNaN(host.clearance()));
    host.move('guide');host.api.setTour(true);host.api.setTour(false);
    assert.ok(Number.isNaN(host.clearance()));assert.equal(host.api.element.hidden,true);
    host.move('preview');assert.equal(host.clearance(),374);
    host.api.setTour(true);assert.ok(Number.isNaN(host.clearance()));
    host.api.setTour(false);assert.equal(host.clearance(),374);

    host.window.innerHeight=600;host.window.dispatchEvent(new host.window.Event('resize'));
    assert.ok(Number.isNaN(host.clearance()),'Short-height CSS retains control.');
    host.window.innerHeight=667;host.window.dispatchEvent(new host.window.Event('resize'));assert.equal(host.clearance(),374);
    host.document.documentElement.classList.add('pg-keyboard-open');host.resize();assert.ok(Number.isNaN(host.clearance()));
    host.document.documentElement.classList.remove('pg-keyboard-open');host.resize();assert.equal(host.clearance(),374);
    host.window.innerWidth=1024;host.window.dispatchEvent(new host.window.Event('resize'));
    assert.ok(Number.isNaN(host.clearance()),'Desktop keeps its side-by-side composition.');

    host.window.innerWidth=320;host.window.dispatchEvent(new host.window.Event('resize'));assert.equal(host.clearance(),374);
    host.controller.abort();assert.equal(host.observed.size,0);assert.equal(host.api.element.isConnected,false);
    assert.ok(Number.isNaN(host.clearance()));host.resize();host.window.dispatchEvent(new host.window.Event('resize'));
    assert.ok(Number.isNaN(host.clearance()),'A late observer or resize event cannot restore stale geometry.');
  }finally{host.dispose();}
});

test('without ResizeObserver the chat still measures on content, expansion, and viewport changes',()=>{
  const host=mount({withObserver:false});
  try{
    host.move('preview');host.toggle();assert.ok(Math.abs(host.clearance()-343.78)<.02);
    host.geometry(280);host.api.setContext({title:'Quick note',summary:'A longer description.',steps:[]});
    assert.equal(host.clearance(),392);
    host.geometry(300);host.window.dispatchEvent(new host.window.Event('resize'));assert.equal(host.clearance(),412);
    host.api.move(false);assert.ok(Number.isNaN(host.clearance()));
    host.move('preview');host.toggle();assert.equal(host.clearance(),412);
    host.api.destroy();assert.ok(Number.isNaN(host.clearance()));
  }finally{host.dispose();}
});
