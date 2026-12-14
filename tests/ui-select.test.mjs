import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {enhanceSelect} from '../src/ui-select.js';

function createSelect({disabled=false,signal=false}={}){
  const dom=new JSDOM('<form id="settings"><span id="before"></span><label for="mode">Preview width</label><select id="mode" name="mode"'+(disabled?' disabled':'')+'><option value="auto">Auto</option><option value="blocked" disabled>Blocked</option><option value="beta">Beta</option><option value="bravo">Bravo</option><option value="gamma">Gamma</option></select><button type="button" id="after">Next control</button></form>',{url:'https://retouch.example/',pretendToBeVisual:true});
  const window=dom.window,document=window.document,select=document.querySelector('select'),events=[],timers=new Map(),frames=new Map();let serial=0;
  window.setTimeout=(callback,delay)=>{const id=++serial;timers.set(id,{callback,delay});return id;};
  window.clearTimeout=id=>timers.delete(id);
  window.requestAnimationFrame=callback=>{const id=++serial;frames.set(id,callback);return id;};
  window.cancelAnimationFrame=id=>frames.delete(id);
  window.Element.prototype.scrollIntoView=function(){};
  select.addEventListener('input',()=>events.push('input:'+select.value));select.addEventListener('change',()=>events.push('change:'+select.value));
  const abort=signal?new window.AbortController():null,controller=enhanceSelect(select,{signal:abort?.signal}),button=controller.button,wrapper=button.closest('.rt-select'),list=wrapper.querySelector('[role=listbox]');
  button.getBoundingClientRect=()=>({left:40,top:40,right:190,bottom:84,width:150,height:44});
  Object.defineProperty(list,'scrollHeight',{configurable:true,value:230});
  list.getBoundingClientRect=()=>({left:0,top:0,right:180,bottom:Math.min(230,Number.parseFloat(list.style.maxHeight)||230),width:180,height:Math.min(230,Number.parseFloat(list.style.maxHeight)||230)});
  const key=value=>{const event=new window.KeyboardEvent('keydown',{key:value,bubbles:true,cancelable:true});button.dispatchEvent(event);return event;};
  const active=()=>document.getElementById(button.getAttribute('aria-activedescendant'));
  return{dom,window,document,select,events,timers,frames,abort,controller,button,wrapper,list,key,active,paint(){const pending=[...frames.values()];frames.clear();for(const callback of pending)callback(0);},expire(){const pending=[...timers];timers.clear();for(const [,timer]of pending)timer.callback();},close(){controller.destroy();dom.window.close();}};
}

test('combobox Arrow, Home, and End navigate usable options without committing a pending choice',()=>{
  const s=createSelect();try{
    s.button.focus();assert.equal(s.button.getAttribute('aria-label'),'Preview width');assert.equal(s.select.hidden,true);
    assert.equal(s.key('ArrowDown').defaultPrevented,true);assert.equal(s.list.hidden,false);assert.equal(s.active().textContent,'Auto');
    s.key('ArrowDown');assert.equal(s.active().textContent,'Beta');assert.equal(s.select.value,'auto');
    s.key('ArrowDown');assert.equal(s.active().textContent,'Bravo');s.key('ArrowUp');assert.equal(s.active().textContent,'Beta');
    s.key('End');assert.equal(s.active().textContent,'Gamma');s.key('ArrowDown');assert.equal(s.active().textContent,'Gamma');
    s.key('Home');assert.equal(s.active().textContent,'Auto');s.key('ArrowUp');assert.equal(s.active().textContent,'Auto');
    assert.equal(s.document.activeElement,s.button);assert.deepEqual(s.events,[]);
    s.key('End');s.key('Enter');assert.equal(s.select.value,'gamma');assert.equal(s.list.hidden,true);assert.equal(s.button.hasAttribute('aria-activedescendant'),false);assert.deepEqual(s.events,['input:gamma','change:gamma']);
  }finally{s.close();}
});

test('disabled options cannot be committed by a pointer and disabled selects do not open',()=>{
  const s=createSelect(),disabled=createSelect({disabled:true});try{
    s.button.click();const option=s.list.querySelector('[aria-disabled=true]');option.click();assert.equal(s.select.value,'auto');assert.equal(s.button.getAttribute('aria-expanded'),'true');assert.deepEqual(s.events,[]);assert.equal(s.document.activeElement,s.button);
    assert.equal(disabled.button.disabled,true);disabled.button.click();assert.equal(disabled.list.hidden,true);assert.deepEqual(disabled.events,[]);
  }finally{s.close();disabled.close();}
});

test('Escape cancels pending navigation without closing a parent dialog',()=>{
  const s=createSelect();try{
    let escaped=0;s.document.addEventListener('keydown',e=>{if(e.key==='Escape')escaped++;});s.button.focus();s.button.click();s.key('End');
    const event=s.key('Escape');assert.equal(event.defaultPrevented,true);assert.equal(escaped,0);assert.equal(s.select.value,'auto');assert.equal(s.list.hidden,true);assert.equal(s.document.activeElement,s.button);assert.deepEqual(s.events,[]);
    s.button.click();assert.equal(s.active().textContent,'Auto');
  }finally{s.close();}
});

test('Tab commits the active option while leaving native focus traversal available',()=>{
  const s=createSelect();try{
    s.button.focus();s.key('ArrowDown');s.key('ArrowDown');const event=s.key('Tab');
    assert.equal(event.defaultPrevented,false);assert.equal(s.select.value,'beta');assert.equal(s.list.hidden,true);assert.deepEqual(s.events,['input:beta','change:beta']);
    assert.equal(new s.window.FormData(s.document.querySelector('form')).get('mode'),'beta');
    s.button.click();s.key('Tab');assert.deepEqual(s.events,['input:beta','change:beta']);
  }finally{s.close();}
});

test('typeahead matches case-insensitive prefixes, skips disabled options, and resets after its delay',()=>{
  const s=createSelect();try{
    s.key('B');assert.equal(s.select.value,'beta');s.key('r');assert.equal(s.select.value,'bravo');assert.equal(s.timers.size,1);assert.equal([...s.timers.values()][0].delay,550);
    s.expire();s.key('g');assert.equal(s.select.value,'gamma');s.expire();s.key('b');s.key('l');assert.equal(s.select.value,'beta');assert.notEqual(s.select.value,'blocked');
    s.expire();s.button.click();s.key('g');assert.equal(s.active().textContent,'Gamma');assert.equal(s.select.value,'beta');s.key('Escape');assert.equal(s.select.value,'beta');
  }finally{s.close();}
});

test('outside pointer and focus close the popup without committing a pending option',()=>{
  const s=createSelect();try{
    s.button.focus();s.button.click();s.key('End');const after=s.document.querySelector('#after');after.dispatchEvent(new s.window.MouseEvent('pointerdown',{bubbles:true,cancelable:true}));
    assert.equal(s.list.hidden,true);assert.equal(s.select.value,'auto');assert.deepEqual(s.events,[]);
    s.button.click();s.key('End');after.focus();assert.equal(s.list.hidden,true);assert.equal(s.select.value,'auto');assert.equal(s.document.activeElement,after);
  }finally{s.close();}
});

test('pointer selection retains the native value, emits one change, and returns focus to the combobox',()=>{
  const s=createSelect();try{
    s.button.click();
    const option=s.list.children[3];
    assert.equal(option.tagName,'BUTTON');assert.equal(option.tabIndex,-1);
    for(const pointerType of ['touch','mouse']){
      const press=new s.window.Event('pointerdown',{bubbles:true,cancelable:true});
      Object.defineProperty(press,'pointerType',{value:pointerType});
      option.dispatchEvent(press);
      assert.equal(press.defaultPrevented,pointerType==='mouse');
    }
    option.click();assert.equal(s.select.value,'bravo');assert.equal(s.list.hidden,true);assert.equal(s.document.activeElement,s.button);assert.equal(s.list.children[3].getAttribute('aria-selected'),'true');assert.deepEqual(s.events,['input:bravo','change:bravo']);
    s.button.click();s.list.children[3].click();assert.deepEqual(s.events,['input:bravo','change:bravo']);
    s.select.value='gamma';s.select.dispatchEvent(new s.window.Event('change',{bubbles:true}));assert.equal(s.button.firstElementChild.textContent,'Gamma');assert.equal(s.list.children[4].getAttribute('aria-selected'),'true');
  }finally{s.close();}
});

test('abort cleanup cancels typeahead and restores the same native select in its form position',()=>{
  const s=createSelect({signal:true});try{
    const parent=s.document.querySelector('form'),after=s.document.querySelector('#after'),oldButton=s.button;
    s.button.click();s.key('b');s.window.dispatchEvent(new s.window.Event('resize'));assert.equal(s.frames.size,1);assert.equal(s.timers.size,1);s.abort.abort();
    assert.equal(s.timers.size,0);assert.equal(s.frames.size,0);assert.equal(s.document.querySelector('.rt-select'),null);assert.equal(s.select.parentElement,parent);assert.equal(s.select.nextElementSibling,after);assert.equal(s.select.hidden,false);assert.equal(s.select.hasAttribute('data-enhanced'),false);
    const value=s.select.value,eventCount=s.events.length;oldButton.dispatchEvent(new s.window.KeyboardEvent('keydown',{key:'End',bubbles:true,cancelable:true}));oldButton.click();assert.equal(s.select.value,value);assert.equal(s.events.length,eventCount);
    s.controller.destroy();assert.equal(s.select.parentElement,parent);
    s.window.dispatchEvent(new s.window.Event('resize'));s.document.dispatchEvent(new s.window.Event('scroll'));assert.equal(s.frames.size,0);
  }finally{s.close();}
});

test('short-height inspector bounds the fixed popup without moving it out of its dialog',()=>{
  const s=createSelect();try{
    const form=s.document.querySelector('form'),dialog=s.document.createElement('dialog'),body=s.document.createElement('div'),gallery=s.document.createElement('div');
    dialog.open=true;dialog.style.overflow='hidden';body.style.overflow='auto';gallery.style.overflow='hidden';body.className='pg-inspector-body';
    gallery.append(dialog);dialog.append(body);body.append(form);s.document.body.append(gallery);
    Object.defineProperties(s.window,{innerWidth:{configurable:true,value:568},innerHeight:{configurable:true,value:320}});
    dialog.getBoundingClientRect=()=>({left:0,top:0,right:568,bottom:320,width:568,height:320});
    body.getBoundingClientRect=()=>({left:0,top:83,right:568,bottom:235,width:568,height:152});
    gallery.getBoundingClientRect=()=>({left:0,top:1000,right:568,bottom:1400,width:568,height:400});
    s.button.getBoundingClientRect=()=>({left:250,top:90,right:400,bottom:134,width:150,height:44});
    const parent=s.list.parentElement;s.button.click();
    assert.equal(s.list.hidden,false);assert.equal(s.list.style.position,'fixed');assert.equal(s.list.parentElement,parent);assert.equal(s.list.closest('dialog'),dialog);
    assert.equal(Number.parseFloat(s.list.style.top),140);assert.equal(Number.parseFloat(s.list.style.maxHeight),87);assert.equal(Number.parseFloat(s.list.style.top)+Number.parseFloat(s.list.style.maxHeight),227);
    let top=154;s.button.getBoundingClientRect=()=>({left:250,top,right:400,bottom:top+44,width:150,height:44});
    body.dispatchEvent(new s.window.Event('scroll'));body.dispatchEvent(new s.window.Event('scroll'));assert.equal(s.frames.size,1);s.paint();
    assert.equal(s.wrapper.classList.contains('opens-up'),true);assert.equal(Number.parseFloat(s.list.style.top),91);assert.equal(Number.parseFloat(s.list.style.maxHeight),57);
    top=240;body.dispatchEvent(new s.window.Event('scroll'));s.paint();assert.equal(s.list.hidden,true);assert.equal(s.select.value,'auto');
  }finally{s.close();}
});

test('visual viewport offsets and resize clamp popup width and horizontal position',()=>{
  const s=createSelect();try{
    const viewport=new s.window.EventTarget();Object.assign(viewport,{offsetLeft:40,offsetTop:30,width:240,height:300});Object.defineProperty(s.window,'visualViewport',{configurable:true,value:viewport});
    // Re-enhance so the viewport listeners bind to this live viewport object.
    s.controller.destroy();const controller=enhanceSelect(s.select);const button=controller.button,list=button.closest('.rt-select').querySelector('[role=listbox]');
    button.getBoundingClientRect=()=>({left:45,top:45,right:195,bottom:89,width:150,height:44});Object.defineProperty(list,'scrollHeight',{value:230});
    list.getBoundingClientRect=()=>({left:0,top:0,width:Math.min(260,Number.parseFloat(list.style.maxWidth)||260),height:Math.min(230,Number.parseFloat(list.style.maxHeight)||230)});
    button.click();assert.equal(list.style.maxWidth,'224px');assert.equal(list.style.left,'48px');assert.equal(list.style.top,'95px');
    viewport.offsetLeft=60;viewport.width=160;viewport.dispatchEvent(new s.window.Event('resize'));s.paint();assert.equal(list.style.maxWidth,'144px');assert.equal(list.style.left,'68px');
    viewport.dispatchEvent(new s.window.Event('scroll'));assert.equal(s.frames.size,1);controller.destroy();assert.equal(s.frames.size,0);viewport.dispatchEvent(new s.window.Event('scroll'));assert.equal(s.frames.size,0);
  }finally{s.close();}
});
