import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM,VirtualConsole} from 'jsdom';
import {componentDemos} from '../src/demos/components.js';
import {motionDemos} from '../src/demos/motion.js';
import {interactionDemos} from '../src/demos/interaction-studies.js';

// These checks exercise state, keyboard contracts, lifecycle, and the actual
// SVG mechanism. Optical appearance and mobile viewport layout need browsers.
function mount(id,{filters=true,touch=false,base=false}={}){
  const demo=[...componentDemos,...motionDemos,...interactionDemos].find(item=>item.id===id);
  const errors=[],output=new VirtualConsole();output.on('jsdomError',error=>errors.push(error.message));
  const dom=new JSDOM('<!doctype html>'+(base?'<head><base href="https://palcchi.github.io/retouch-ui/"></head>':'')+'<main id="demo-root">'+demo.html+'</main><button id="outside">After the example</button>',{url:'https://retouch.example/',runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:output});
  const w=dom.window,d=w.document,root=d.querySelector('#demo-root');let animations=0,serial=0;const timers=new Map();
  w.$=selector=>root.querySelector(selector);w.$$=selector=>[...root.querySelectorAll(selector)];
  w.matchMedia=query=>({matches:query.includes('reduced-motion')||touch&&query.includes('pointer:coarse'),addEventListener(){},removeEventListener(){}});
  if(filters){w.SVGFEImageElement=class{};w.SVGFEDisplacementMapElement=class{};}
  w.Element.prototype.setPointerCapture=function(){};w.Element.prototype.releasePointerCapture=function(){};w.Element.prototype.hasPointerCapture=()=>false;
  w.animate=()=>{animations++;return{finished:Promise.resolve(),cancel(){}};};w.motionAllowed=()=>false;w.announce=()=>{};
  w.spring=options=>{options.onUpdate?.(options.to);options.onComplete?.();return()=>{};};
  w.setTimeout=(fn,delay)=>{const id=++serial;timers.set(id,{fn,delay});return id;};w.clearTimeout=id=>timers.delete(id);
  const card=root.querySelector('#sticker-card');if(card){Object.defineProperty(card,'clientWidth',{value:300});Object.defineProperty(card,'clientHeight',{value:176});}
  w.eval('window.__cleanup=('+demo.setup.toString()+')();');
  const key=(node,key)=>{const event=new w.KeyboardEvent('keydown',{key,bubbles:true,cancelable:true});node.dispatchEvent(event);return event;};
  const pointer=(node,type,x=0,y=0,pointerType='touch')=>{const event=new w.MouseEvent(type,{button:0,clientX:x,clientY:y,bubbles:true,cancelable:true});Object.defineProperties(event,{pointerId:{value:1},pointerType:{value:pointerType}});node.dispatchEvent(event);return event;};
  return{w,d,root,errors,timers,$:w.$,key,pointer,get animations(){return animations;},close(){w.__cleanup?.();w.dispatchEvent(new w.Event('pagehide'));w.close();}};
}

test('custom select separates keyboard exploration from commit and skips unavailable options',()=>{
  const t=mount('custom-select');try{
    const trigger=t.$('#cs-trigger');trigger.focus();t.key(trigger,'Enter');
    assert.equal(trigger.getAttribute('aria-expanded'),'true');assert.equal(t.d.activeElement,trigger);
    t.key(trigger,'End');assert.equal(trigger.getAttribute('aria-activedescendant'),'cs-option-jules');
    t.key(trigger,'ArrowUp');assert.equal(trigger.getAttribute('aria-activedescendant'),'cs-option-aya');
    t.key(trigger,'Enter');assert.equal(t.$('#cs-value').textContent,'Aya Chen');assert.match(t.$('#cs-result').textContent,/Aya owns/);
    t.key(trigger,'Enter');t.key(trigger,'Home');t.key(trigger,'Escape');
    assert.equal(t.$('#cs-value').textContent,'Aya Chen');assert.equal(trigger.getAttribute('aria-expanded'),'false');assert.equal(t.d.activeElement,trigger);
    t.key(trigger,'t');t.key(trigger,'h');assert.equal(trigger.getAttribute('aria-activedescendant'),'cs-option-theo');t.key(trigger,'Enter');assert.equal(t.$('#cs-value').textContent,'Theo Park');
    t.key(trigger,'Enter');t.key(trigger,'Home');const tab=t.key(trigger,'Tab');assert.equal(tab.defaultPrevented,false);assert.equal(t.$('#cs-value').textContent,'Mira Ross');
    trigger.click();t.$('#cs-option-eli').click();assert.equal(t.$('#cs-value').textContent,'Mira Ross');assert.equal(trigger.getAttribute('aria-expanded'),'true');
    t.key(trigger,'End');t.pointer(t.d.querySelector('#outside'),'pointerdown');assert.equal(trigger.getAttribute('aria-expanded'),'false');assert.equal(t.$('#cs-value').textContent,'Mira Ross');assert.deepEqual(t.errors,[]);
  }finally{t.close();}
});

test('custom select consumes Escape only while its popup is open',()=>{
  const t=mount('custom-select');try{
    const trigger=t.$('#cs-trigger'),propagated=[];trigger.focus();
    t.d.addEventListener('keydown',event=>{if(event.key==='Escape')propagated.push(event);});
    const closed=t.key(trigger,'Escape');assert.equal(closed.defaultPrevented,false);assert.deepEqual(propagated,[closed]);
    trigger.click();assert.equal(trigger.getAttribute('aria-expanded'),'true');
    const open=t.key(trigger,'Escape');assert.equal(open.defaultPrevented,true);assert.deepEqual(propagated,[closed]);
    assert.equal(trigger.getAttribute('aria-expanded'),'false');assert.equal(t.d.activeElement,trigger);
    const next=t.key(trigger,'Escape');assert.equal(next.defaultPrevented,false);assert.deepEqual(propagated,[closed,next]);assert.deepEqual(t.errors,[]);
  }finally{t.close();}
});

test('custom select empty state preserves its owner and cleanup cancels typeahead',()=>{
  const t=mount('custom-select',{touch:true});try{
    const empty=t.$('#cs-empty'),trigger=t.$('#cs-trigger');empty.checked=true;empty.dispatchEvent(new t.w.Event('change',{bubbles:true}));trigger.click();
    assert.equal(t.$('#cs-list').children.length,0);assert.equal(t.$('#cs-empty-message').hidden,false);assert.equal(trigger.hasAttribute('aria-activedescendant'),false);assert.equal(t.$('#cs-value').textContent,'Mira Ross');
    t.key(trigger,'Escape');t.$('#cs-reset').click();assert.equal(empty.checked,false);assert.equal(t.$('#cs-value').textContent,'Mira Ross');
    t.key(trigger,'j');assert.equal(t.timers.size,1);t.w.__cleanup();assert.equal(t.timers.size,0);assert.equal(trigger.getAttribute('aria-expanded'),'false');trigger.click();assert.equal(trigger.getAttribute('aria-expanded'),'false');assert.deepEqual(t.errors,[]);
  }finally{t.close();}
});

test('custom popup placement responds to the visible viewport during zoom or keyboard resize',()=>{
  const t=mount('custom-select');try{
    const viewport=new t.w.EventTarget();Object.assign(viewport,{width:280,height:180,offsetLeft:20,offsetTop:30});Object.defineProperty(t.w,'visualViewport',{value:viewport});
    const popup=t.$('#cs-popup');popup.getBoundingClientRect=()=>({width:256,height:120,left:0,top:0});t.$('#cs-trigger').click();
    assert.equal(popup.style.width,'256px');assert.equal(popup.style.maxHeight,'156px');assert.equal(popup.style.left,'32px');assert.equal(popup.style.top,'78px');
    // Resize listeners are attached during setup; window resize shares the same
    // measurement path and covers browsers without a VisualViewport event API.
    viewport.height=140;t.w.dispatchEvent(new t.w.Event('resize'));assert.equal(popup.style.maxHeight,'116px');assert.ok(parseFloat(popup.style.top)>=42);assert.deepEqual(t.errors,[]);
  }finally{t.close();}
});

test('editable combobox supports boundaries, disabled results, no results, and cancellation',()=>{
  const t=mount('combobox-filter');try{
    const input=t.$('#combo-input');input.focus();t.key(input,'End');assert.equal(input.getAttribute('aria-activedescendant'),'combo-option-5');t.key(input,'Enter');assert.equal(t.$('#combo-selection').textContent,'Product design');
    input.value='Atlas';input.dispatchEvent(new t.w.Event('input',{bubbles:true}));t.key(input,'ArrowDown');assert.equal(input.hasAttribute('aria-activedescendant'),false);assert.equal(t.$('#combo-list [role="option"]').getAttribute('aria-disabled'),'true');t.$('#combo-list [role="option"]').click();assert.equal(t.$('#combo-selection').textContent,'Product design');
    input.value='no match';input.dispatchEvent(new t.w.Event('input',{bubbles:true}));assert.equal(t.$('#combo-empty').hidden,false);t.key(input,'Escape');assert.equal(input.value,'Product design');assert.equal(input.getAttribute('aria-expanded'),'false');
    t.$('#combo-clear').click();assert.equal(t.$('#combo-selection').textContent,'No workspace selected');assert.equal(input.value,'');t.key(input,'Home');t.key(input,'Enter');assert.equal(t.$('#combo-selection').textContent,'Studio workspace');assert.deepEqual(t.errors,[]);
  }finally{t.close();}
});

test('touch tooltip opens on the first tap and overlay cancellation preserves permissions',()=>{
  const t=mount('contextual-overlays',{touch:true});try{
    const info=t.$('#tooltip-trigger');t.pointer(info,'pointerdown');info.focus();info.click();assert.equal(t.$('#visibility-tooltip').hidden,false);
    t.pointer(t.d.querySelector('#outside'),'pointerdown');assert.equal(t.$('#visibility-tooltip').hidden,true);
    t.$('#permission-trigger').click();t.$('input[value="Everyone"]').checked=true;t.key(t.$('input[value="Everyone"]'),'Escape');assert.equal(t.$('#permission-popover').hidden,true);assert.equal(t.d.activeElement,t.$('#permission-trigger'));
    t.$('#permission-trigger').click();assert.equal(t.$('input[value="Editors"]').checked,true);t.$('input[value="Everyone"]').checked=true;t.$('#permission-done').click();assert.equal(t.$('#overlay-access').textContent,'Everyone can edit');
    const menu=t.$('#menu-trigger');t.key(menu,'ArrowUp');assert.equal(t.d.activeElement.dataset.action,'archive');t.key(t.d.activeElement,'Home');assert.equal(t.d.activeElement.dataset.action,'duplicate');t.key(t.d.activeElement,'Escape');assert.equal(t.$('#document-menu').hidden,true);assert.equal(t.d.activeElement,menu);assert.deepEqual(t.errors,[]);
  }finally{t.close();}
});

test('native glass uses a real displacement map independently of blur and tint',()=>{
  const t=mount('study-glass',{base:true});try{
    assert.match(t.$('.is-glass-refraction use').getAttribute('href'),/^https:\/\/retouch\.example\/#is-glass-/);assert.match(t.$('.is-glass-refraction use').getAttribute('filter'),/^url\(https:\/\/retouch\.example\/#is-glass-/);
    const map=t.$('[data-glass-map]').getAttribute('href'),displacement=t.$('[data-glass-displacement]');assert.match(map,/^data:image\/svg\+xml,/);assert.equal((decodeURIComponent(map).match(/<rect /g)||[]).length,640);assert.equal(displacement.getAttribute('scale'),'26');assert.deepEqual([...t.root.querySelectorAll('[data-glass-channel]')].map(channel=>Number(channel.getAttribute('scale'))),[26*.78,26,26*1.22]);
    const label=t.$('.is-glass-pane>span');assert.equal(label.closest('svg'),null);t.$('[data-glass-refraction]').click();assert.equal(displacement.getAttribute('scale'),'0');assert.equal(t.$('.is-glass-refraction').hidden,true);t.$('[data-glass-mode="clear"]').click();assert.equal(t.$('.is-glass-pane').style.backdropFilter,'blur(0px)');t.$('[data-glass-contrast]').click();assert.equal(t.$('.is-glass-pane').style.getPropertyValue('--is-glass-alpha'),'0.24');
    t.$('[data-glass-refraction]').click();assert.equal(displacement.getAttribute('scale'),'26');assert.equal(t.$('.is-glass-refraction').hidden,false);assert.deepEqual(t.errors,[]);
  }finally{t.close();}
  const fallback=mount('study-glass',{filters:false});try{assert.equal(fallback.$('[data-glass-refraction]').disabled,true);assert.equal(fallback.$('.is-glass-refraction').hidden,true);assert.match(fallback.$('.is-glass-description').textContent,/fallback/);assert.equal(fallback.$('.is-glass-pane').style.backdropFilter,'blur(12px)');}finally{fallback.close();}
});

test('glass toolbar preserves useful state with optical controls and a working fallback',()=>{
  const t=mount('liquid-distortion');try{
    const strength=t.$('#liquid-strength');strength.value='42';strength.dispatchEvent(new t.w.Event('input',{bubbles:true}));assert.equal(t.$('#liquid-displacement').getAttribute('scale'),'42');
    t.$('#liquid-button').click();assert.equal(t.$('#liquid-shapes').getAttribute('transform'),'translate(20 -12)');t.$('[data-glass-tool="Draw"]').click();assert.equal(t.$('.glass-tool-value').textContent,'Draw');assert.equal(t.$('[data-glass-tool="Draw"]').getAttribute('aria-pressed'),'true');t.$('[data-liquid-material="solid"]').click();assert.equal(t.$('.glass-lens').dataset.material,'solid');
    t.w.__cleanup();t.$('[data-liquid-material="clear"]').click();assert.equal(t.$('.glass-lens').dataset.material,'solid');assert.deepEqual(t.errors,[]);
  }finally{t.close();}
  const fallback=mount('liquid-distortion',{filters:false});try{assert.equal(fallback.$('#liquid-strength').disabled,true);assert.match(fallback.$('#liquid-status').textContent,/blur fallback/);fallback.$('[data-glass-tool="Frame"]').click();assert.equal(fallback.$('.glass-tool-value').textContent,'Frame');}finally{fallback.close();}
});

test('sticker cancellation restores its position and does not consume the next keyboard click',()=>{
  const t=mount('sticker-attachment');try{
    const sticker=t.$('#peel-sticker'),before=[sticker.style.left,sticker.style.top];t.pointer(sticker,'pointerdown',160,70);t.pointer(sticker,'pointermove',190,90);assert.notDeepEqual([sticker.style.left,sticker.style.top],before);t.pointer(sticker,'pointercancel',190,90);
    assert.deepEqual([sticker.style.left,sticker.style.top],before);assert.match(t.$('#sticker-status').textContent,/canceled/);const count=t.animations;sticker.click();assert.ok(t.animations>count);assert.match(t.$('#sticker-status').textContent,/placed/);
    t.pointer(sticker,'pointerdown',160,70);t.pointer(sticker,'pointermove',190,90);t.key(sticker,'Escape');assert.deepEqual([sticker.style.left,sticker.style.top],before);assert.equal(sticker.classList.contains('is-lifted'),false);t.w.__cleanup();const stopped=t.animations;sticker.click();assert.equal(t.animations,stopped);assert.deepEqual(t.errors,[]);
  }finally{t.close();}
});

test('a canceled pull does not consume the next keyboard refresh',()=>{
  const t=mount('pull-refresh');try{const handle=t.$('#pull-handle');t.pointer(handle,'pointerdown',10,10);t.pointer(handle,'pointermove',10,50);t.pointer(handle,'pointercancel',10,50);handle.click();assert.equal(t.$('#pull-refresh-button').disabled,true);assert.match(t.$('#pull-status').textContent,/Refreshing/);assert.deepEqual(t.errors,[]);}finally{t.close();}
});

test('card-stack cancellation leaves keyboard activation usable and follows the active card',()=>{
  const t=mount('card-stack');try{
    const front=t.$('.stacked-card');front.focus();t.pointer(front,'pointerdown',20,20);t.pointer(front,'pointermove',50,20);t.pointer(front,'pointercancel',50,20);front.click();
    assert.equal(t.$('#stack-count').textContent,'2 / 3');assert.equal(t.d.activeElement,[...t.root.querySelectorAll('.stacked-card')][1]);
    const details=t.$('#stack-inspect'),project=t.$('.stack-project'),close=t.$('#stack-close-project');
    details.click();
    assert.equal(project.open,true);
    assert.equal(t.$('#stack-project-title').textContent,'The winding side');
    assert.equal(t.d.activeElement,close);
    close.click();
    assert.equal(project.open,false);
    assert.equal(t.d.activeElement,details);
    assert.equal(t.$('#stack-count').textContent,'2 / 3');
    assert.deepEqual(t.errors,[]);
  }finally{t.close();}
});

test('reordering preserves button focus and restores the exact original order on cancellation',()=>{
  const t=mount('drag-reorder');try{
    const list=t.$('#reorder-list'),original=[...list.children],down=original[0].querySelector('[data-move="1"]');down.focus();down.click();assert.equal(list.children[1],original[0]);assert.equal(t.d.activeElement,down);
    t.$('#reorder-reset').click();assert.deepEqual([...list.children],original);const handle=original[0].querySelector('.reorder-handle');t.pointer(handle,'pointerdown',10,10);t.pointer(handle,'pointermove',10,100);assert.equal(list.lastElementChild,original[0]);t.pointer(handle,'pointercancel',10,100);assert.deepEqual([...list.children],original);assert.equal(t.d.activeElement,handle);assert.deepEqual(t.errors,[]);
  }finally{t.close();}
});
