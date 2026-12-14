import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM,VirtualConsole} from 'jsdom';
import {foundationDemos} from '../src/demos/foundations.js';
import {layoutDemos} from '../src/demos/layouts.js';
import {flowDemos} from '../src/demos/flows.js';
import {workspaceDemos} from '../src/demos/workspace.js';
import {buildDemoDocument} from '../src/runtime.js';

const examples=new Map([...foundationDemos,...layoutDemos,...flowDemos,...workspaceDemos].map(d=>[d.id,d]));
function openExample(id,{optical=true}={}){
  const errors=[],queries=[],observers=[],virtualConsole=new VirtualConsole();
  virtualConsole.on('jsdomError',e=>{if(e.type!=='not-implemented')errors.push(e.cause?.message||e.message);});
  const dom=new JSDOM(buildDemoDocument(examples.get(id),{motion:'reduce',compact:true}).replace(/<style>[\s\S]*?<\/style>/g,''),{url:'https://retouch.example/'+id,runScripts:'dangerously',pretendToBeVisual:true,virtualConsole,beforeParse(window){
    window.matchMedia=query=>{const listeners=new Map(),mq={media:query,matches:query.includes('reduced-motion'),listeners,addEventListener(type,fn){listeners.set(fn,type);},removeEventListener(type,fn){listeners.delete(fn);}};queries.push(mq);return mq;};
    window.ResizeObserver=class{constructor(callback){this.callback=callback;this.disconnected=false;observers.push(this);}observe(){}disconnect(){this.disconnected=true;}};
    window.IntersectionObserver=class{observe(){}disconnect(){}};
    window.CSS={supports:()=>true,escape:String};
    window.Element.prototype.animate=function(){return{finished:Promise.resolve(),cancel(){},play(){},pause(){},finish(){}};};
    window.Element.prototype.scrollIntoView=function(){};
    window.Element.prototype.setPointerCapture=function(){};
    window.Element.prototype.releasePointerCapture=function(){};
    window.Element.prototype.hasPointerCapture=()=>false;
    window.URL.createObjectURL=()=> 'blob:retouch-test';window.URL.revokeObjectURL=()=>{};
    window.scrollTo=()=>{};
    if(optical){window.SVGFEImageElement=class{};window.SVGFEDisplacementMapElement=class{};}
  }});
  const window=dom.window,document=window.document,$=selector=>document.querySelector(selector),$$=selector=>[...document.querySelectorAll(selector)];
  return{dom,window,document,$,$$,errors,queries,observers,close(){dom.window.close();}};
}
const change=(env,selector,value)=>{const el=env.$(selector);el.value=value;el.dispatchEvent(new env.window.Event('change',{bubbles:true}));};
const input=(env,selector,value)=>{const el=env.$(selector);el.value=value;el.dispatchEvent(new env.window.Event('input',{bubbles:true}));};

test('typography presets change the real controls without replacing the article',()=>{
  const e=openExample('type-scale');try{
    const article=e.$('.type-article');e.$('[data-type-preset=reading]').click();
    assert.equal(e.$('#type-size').value,'17');assert.equal(e.$('#type-leading').value,'1.8');assert.equal(article.style.getPropertyValue('--base'),'17px');
    e.$('[data-type-preset=editorial]').click();assert.equal(e.$('#type-weight').value,'400');assert.equal(e.$('.type-article'),article);
    input(e,'#type-size','19');assert.equal(e.$$('[data-type-preset][aria-pressed=true]').length,0);assert.equal(article.style.getPropertyValue('--base'),'19px');assert.deepEqual(e.errors,[]);
  }finally{e.close();}
});

test('surface border control preserves the document option and reports the actual state',()=>{
  const e=openExample('surface-hierarchy');try{
    const annotations=e.$('.surface-note input');annotations.checked=false;
    e.$('#surface-border').click();assert.equal(e.$('.surface-note').dataset.border,'false');assert.equal(annotations.checked,false);
    change(e,'#surface-mode','floating');assert.equal(e.$('.surface-stage').dataset.mode,'floating');assert.equal(annotations.checked,false);
    assert.deepEqual(e.errors,[]);
  }finally{e.close();}
});

test('Liquid Glass displaces a bounded scene while keeping the existing form state',()=>{
  const e=openExample('visual-language-lab');try{
    const form=e.$('#style-form'),name=e.$('#style-name');name.value='Preserved project';change(e,'#style-direction','liquid-glass');
    assert.equal(e.$('#style-optics').hidden,false);assert.equal(e.$('#style-stage').dataset.optics,'refraction');assert.match(e.$('#vl-refraction-map').getAttribute('href'),/^data:image\/svg\+xml,/);
    input(e,'#style-refraction','42');assert.equal(e.$('#vl-displacement').getAttribute('scale'),'42');
    change(e,'#style-direction','editorial');assert.equal(e.$('#style-optics').hidden,true);assert.equal(e.$('#style-form'),form);assert.equal(name.value,'Preserved project');
    e.window.dispatchEvent(new e.window.Event('pagehide'));assert.ok(e.observers.every(o=>o.disconnected));assert.deepEqual(e.errors,[]);
  }finally{e.close();}
});

test('unsupported optical primitives leave the form available with a labeled fallback',()=>{
  const e=openExample('visual-language-lab',{optical:false});try{
    change(e,'#style-direction','liquid-glass');assert.equal(e.$('#style-stage').dataset.optics,'fallback');assert.equal(e.$('#style-refraction').disabled,true);assert.match(e.$('#style-optics p').textContent,/fallback/);assert.equal(e.$('#style-name').disabled,false);assert.deepEqual(e.errors,[]);
  }finally{e.close();}
});

test('the foundation theme stops observing system appearance after page exit',()=>{
  const e=openExample('theme-system');try{
    const query=e.queries.find(m=>m.media==='(prefers-color-scheme:dark)');assert.equal(query.listeners.size,1);e.window.dispatchEvent(new e.window.Event('pagehide'));assert.equal(query.listeners.size,0);
  }finally{e.close();}
});

test('dashboard destinations render their own dataset and selected destination',()=>{
  const e=openExample('dashboard-shell');try{
    assert.equal(e.$$('#dash-items li').length,2);e.$('[data-section=Projects]').click();assert.equal(e.$$('#dash-items li').length,3);assert.match(e.$('#dash-items').textContent,/Atlas/);
    e.$('[data-section=Activity]').click();assert.match(e.$('#dash-items').textContent,/Keyboard review completed/);assert.doesNotMatch(e.$('#dash-items').textContent,/Wallet experience/);assert.equal(e.$('#dash-nav [aria-current]').dataset.section,'Activity');assert.deepEqual(e.errors,[]);
  }finally{e.close();}
});

test('settings Revert restores the saved snapshot including temporarily hidden delivery values',()=>{
  const e=openExample('settings-layout');try{
    change(e,'#settings-frequency','daily');change(e,'#settings-time','14:30');e.$('#settings-product').click();
    e.$('#settings-form').dispatchEvent(new e.window.Event('submit',{bubbles:true,cancelable:true}));e.$('#settings-digest').click();assert.equal(e.$('#settings-options').hidden,true);assert.equal(e.$('#settings-time').disabled,true);
    e.$('#settings-product').click();e.$('#settings-revert').click();assert.equal(e.$('#settings-options').hidden,false);assert.equal(e.$('#settings-time').disabled,false);assert.equal(e.$('#settings-time').value,'14:30');assert.equal(e.$('#settings-frequency').value,'daily');assert.equal(e.$('#settings-product').checked,true);assert.deepEqual(e.errors,[]);
  }finally{e.close();}
});

test('checkout validation names the failed confirmation and preserves the editable order',()=>{
  const e=openExample('checkout-flow');try{
    change(e,'#checkout-quantity','3');e.$('#checkout-submit').click();assert.equal(e.document.activeElement.id,'checkout-agree');assert.equal(e.$('#checkout-agree').getAttribute('aria-invalid'),'true');
    e.$('#checkout-agree').click();assert.equal(e.$('#checkout-agree').hasAttribute('aria-invalid'),false);e.$('#checkout-submit').click();assert.equal(e.$('#checkout-success').hidden,false);assert.match(e.$('#checkout-receipt').textContent,/3 Alpine print/);
    e.$('#checkout-edit').click();assert.equal(e.$('#checkout-quantity').value,'3');assert.equal(e.document.activeElement.id,'checkout-quantity');assert.deepEqual(e.errors,[]);
  }finally{e.close();}
});

test('canvas local zoom leaves browser zoom gestures alone and keeps layer keyboard focus',()=>{
  const e=openExample('canvas-workspace');try{
    e.$('[data-layer=b]').click();assert.equal(e.document.activeElement.dataset.layer,'b');assert.equal(e.$('#ws-selection').textContent,'Circle');
    const stage=e.$('#ws-stage'),before=e.$('#ws-zoom').textContent;
    const browserZoom=new e.window.WheelEvent('wheel',{ctrlKey:true,deltaY:-20,cancelable:true,bubbles:true});stage.dispatchEvent(browserZoom);assert.equal(browserZoom.defaultPrevented,false);assert.equal(e.$('#ws-zoom').textContent,before);
    const canvasZoom=new e.window.WheelEvent('wheel',{altKey:true,deltaY:-20,cancelable:true,bubbles:true});stage.dispatchEvent(canvasZoom);assert.equal(canvasZoom.defaultPrevented,true);assert.notEqual(e.$('#ws-zoom').textContent,before);
    const resizer=e.$('#ws-resizer');resizer.dispatchEvent(new e.window.KeyboardEvent('keydown',{key:'End',bubbles:true,cancelable:true}));assert.equal(resizer.getAttribute('aria-valuenow'),'230');
    e.window.dispatchEvent(new e.window.Event('pagehide'));assert.ok(e.observers.every(o=>o.disconnected));assert.deepEqual(e.errors,[]);
  }finally{e.close();}
});

test('timeline selection and deletion hand focus to the surviving keyframe',()=>{
  const e=openExample('timeline-editor');try{
    e.$('[data-keyframe="2"][data-track=opacity]').click();assert.equal(e.document.activeElement.dataset.keyframe,'2');assert.equal(e.document.activeElement.dataset.track,'opacity');assert.equal(e.$('#te-delete').disabled,false);
    e.$('#te-delete').click();assert.equal(e.document.activeElement.dataset.keyframe,'1');assert.equal(e.document.activeElement.dataset.track,'position');assert.equal(e.$$('[data-keyframe="2"]').length,0);
    e.window.dispatchEvent(new e.window.Event('pagehide'));assert.ok(e.observers.every(o=>o.disconnected));assert.deepEqual(e.errors,[]);
  }finally{e.close();}
});

test('chart presentation changes preserve exact values and selectable enlarged marks',()=>{
  const e=openExample('accessible-charts');try{
    const rows=e.$('#chart-table-body').textContent;change(e,'#chart-type','line');assert.equal(e.$('#chart-table-body').textContent,rows);const point=e.$('[data-chart-point="2"]');assert.ok(point.querySelector('.chart-hit'));point.dispatchEvent(new e.window.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));assert.equal(point.getAttribute('aria-pressed'),'true');assert.match(e.$('#chart-status').textContent,/completed tasks/);
    e.$('#chart-table-toggle').click();assert.equal(e.$('#chart-table-wrap').hidden,false);assert.deepEqual(e.errors,[]);
  }finally{e.close();}
});

test('recovery keeps the draft and returns focus after replacing the action',()=>{
  const e=openExample('system-recovery');try{
    e.$('#recovery-draft').value='Keep this working draft';e.$('#recovery-actions button').click();assert.equal(e.document.activeElement.textContent,'Run scenario again');assert.equal(e.$('#recovery-draft').value,'Keep this working draft');
    e.document.activeElement.click();assert.equal(e.document.activeElement.textContent,'Simulate access granted');assert.equal(e.$('#recovery-draft').value,'Keep this working draft');change(e,'#recovery-scenario','partial');assert.equal(e.$('#recovery-draft').value,'Keep this working draft');assert.equal(e.$('#recovery-preview').hidden,false);assert.deepEqual(e.errors,[]);
  }finally{e.close();}
});
