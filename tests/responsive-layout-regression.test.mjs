import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {qualityDemos} from '../src/demos/quality.js';

test('responsive width follows available content space while preserving the requested width and sample state',()=>{
  const demo=qualityDemos.find(item=>item.id==='responsive-lab');
  const dom=new JSDOM('<main id="demo-root">'+demo.html+'</main>',{runScripts:'outside-only',pretendToBeVisual:true});
  const w=dom.window,d=w.document,$=selector=>d.querySelector(selector);
  const stage=$('.responsive-stage'),sample=$('#responsive-sample'),slider=$('#responsive-width'),observers=[];
  let stageWidth=454;
  stage.style.padding='14px';
  Object.defineProperty(stage,'clientWidth',{get:()=>stageWidth});
  const actualWidth=()=>Math.min(Number.parseFloat(sample.style.width)||640,Math.max(0,stageWidth-28));
  Object.defineProperty(sample,'clientWidth',{get:()=>Math.max(0,actualWidth()-2)});
  sample.getBoundingClientRect=()=>({width:actualWidth()});
  w.$=$;w.CSS={supports:()=>true};
  w.ResizeObserver=class{
    constructor(callback){this.callback=callback;this.targets=new Set();this.disconnected=false;observers.push(this);}
    observe(target){this.targets.add(target);}
    disconnect(){this.disconnected=true;this.targets.clear();}
  };
  w.eval('window.__cleanup=('+demo.setup.toString()+')();');
  try{
    assert.equal(sample.style.width,'426px');assert.equal(slider.value,'640');
    assert.equal($('#responsive-requested').textContent,'640 px');assert.equal($('#responsive-actual').textContent,'426 px');
    assert.equal($('#responsive-mode').textContent,'Stacked');assert.match($('#responsive-note').textContent,/limited by the preview/);
    assert.ok(observers[0].targets.has(stage)&&observers[0].targets.has(sample));
    $('#responsive-action').click();
    stageWidth=900;observers[0].callback();
    assert.equal(sample.style.width,'640px');assert.equal($('#responsive-actual').textContent,'640 px');
    assert.equal($('#responsive-action').textContent,'Saved ✓','Reflow must not remount or reset the sample.');
    assert.match($('#responsive-note').textContent,/follows the slider/);
    slider.value='820';slider.dispatchEvent(new w.Event('input'));
    assert.equal(sample.style.width,'820px');assert.equal($('#responsive-mode').textContent,'Split / spacious');
    stageWidth=354;observers[0].callback();
    assert.equal(sample.style.width,'326px');assert.equal($('#responsive-requested').textContent,'820 px');
    slider.value='240';slider.dispatchEvent(new w.Event('input'));
    assert.equal(sample.style.width,'240px');assert.equal($('.responsive-copy h3').textContent,'A responsive component');
    w.__cleanup();assert.equal(observers[0].disconnected,true);
    stageWidth=900;slider.value='640';slider.dispatchEvent(new w.Event('input'));observers[0].callback();
    assert.equal(sample.style.width,'240px','Disposed observers and controls cannot change the retained specimen.');
  }finally{w.__cleanup();w.close();}
});
