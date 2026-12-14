import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM,VirtualConsole} from 'jsdom';
import {readFile} from 'node:fs/promises';
import {interactionDemos} from '../src/demos/interaction-studies.js';

// These checks exercise native controls and cleanup. JSDOM does not render
// layout or interpolate CSS; physical appearance still requires browser QA.
function mount(id,{reduce=true,storageFailure=false,savedTool,styles=false}={}){
  const demo=interactionDemos.find(item=>item.id===id),errors=[],events=[];
  const console=new VirtualConsole();console.on('jsdomError',error=>{if(error.type!=='not-implemented')errors.push(error.message);});
  const dom=new JSDOM('<html data-theme="light"><head>'+(styles?'<style>'+demo.css+'</style>':'')+'</head><body><main id="demo-root">'+demo.html+'</main><div id="inspector"></div></body></html>',{url:'https://retouch.example/',runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:console});
  const w=dom.window,d=w.document,root=d.querySelector('#demo-root');
  w.matchMedia=()=>({matches:reduce,addEventListener(){},removeEventListener(){}});
  w.Element.prototype.setPointerCapture=function(){};w.Element.prototype.releasePointerCapture=function(){};w.Element.prototype.hasPointerCapture=()=>false;
  w.Element.prototype.animate=function(){return{finished:Promise.resolve(),cancel(){}};};
  let now=100000,serial=0;const frames=new Map(),timers=new Map();
  w.performance.now=()=>now;w.Date.now=()=>now;
  w.requestAnimationFrame=fn=>{const id=++serial;frames.set(id,fn);return id;};w.cancelAnimationFrame=id=>frames.delete(id);
  w.setTimeout=(fn,delay)=>{const id=++serial;timers.set(id,{fn,at:now+delay});return id;};w.clearTimeout=id=>timers.delete(id);
  function advance(ms){const end=now+ms;while(now<end){now=Math.min(end,now+16);for(const[id,task]of[...timers])if(task.at<=now){timers.delete(id);task.fn();}const pending=[...frames];frames.clear();pending.forEach(([,fn])=>fn(now));}}
  if(savedTool)w.localStorage.setItem('retouch.study.dock.v1',savedTool);
  if(storageFailure)w.Storage.prototype.setItem=function(){throw new Error('Storage is unavailable');};
  root.addEventListener('retouch:widget-action',event=>events.push(event.detail));
  const parent=new w.AbortController();w.__context={root,signal:parent.signal,announce:message=>{root.dataset.announcement=message;}};
  w.eval('window.__cleanup=('+demo.setup.toString()+')(window.__context);');
  return{w,d,root,errors,events,frames,timers,parent,advance,$:selector=>root.querySelector(selector),close(){w.__cleanup();w.close();}};
}
const input=(t,selector,value)=>{const element=t.$(selector);element.value=value;element.dispatchEvent(new t.w.Event('input',{bubbles:true}));};

test('all ten studies serialize independently with complete metadata and real sprite symbols',async()=>{
  assert.equal(interactionDemos.length,10);assert.equal(new Set(interactionDemos.map(d=>d.id)).size,10);
  const sprite=await readFile(new URL('../assets/playground/phosphor-regular.svg',import.meta.url),'utf8');
  for(const demo of interactionDemos){
    assert.equal(demo.category,'studies');assert.equal(demo.sourceModule,'interaction-studies');assert.ok(demo.shortTitle);assert.ok(demo.steps.length>=3);assert.ok(demo.principles.length>=2);
    for(const match of demo.html.matchAll(/#(ph-[^" ]+)/g))assert.ok(sprite.includes('id="'+match[1]+'"'),match[1]);
    const t=mount(demo.id);try{assert.deepEqual(t.errors,[],demo.id);assert.equal(typeof t.w.__cleanup,'function');}finally{t.close();}
    const errors=[],console=new VirtualConsole();console.on('jsdomError',error=>errors.push(error.message));
    const dom=new JSDOM('<main id="demo-root">'+demo.html+'</main>',{url:'https://retouch.example/',runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:console});
    dom.window.matchMedia=()=>({matches:true});dom.window.eval('('+demo.setup.toString()+')();');assert.deepEqual(errors,[],demo.id+' standalone setup');dom.window.close();
  }
});

test('morph uses the same surface, validates the draft, retains input, and reverses',()=>{
  const t=mount('study-morph');try{
    const surface=t.$('.is-morph-surface'),field=t.$('.is-compose-title');t.$('[data-tour="morph-open"]').click();
    assert.equal(surface.dataset.morphState,'editing');assert.equal(t.$('[data-compose-step="editing"]').dataset.current,'true');assert.equal(t.d.activeElement,field);assert.equal(t.$('[data-tour="morph-open"]').getAttribute('aria-expanded'),'true');
    t.$('form').dispatchEvent(new t.w.Event('submit',{bubbles:true,cancelable:true}));assert.equal(field.getAttribute('aria-invalid'),'true');assert.equal(t.$('.is-compose-error').hidden,false);
    input(t,'.is-compose-title','Account menu');input(t,'.is-compose-note','Keep the current selection.');
    const original=t.root;t.d.querySelector('#inspector').append(original);assert.equal(t.$('.is-compose-title'),field);assert.equal(field.value,'Account menu');
    t.$('form').dispatchEvent(new t.w.Event('submit',{bubbles:true,cancelable:true}));assert.equal(surface.dataset.morphState,'created');assert.equal(t.$('.is-morph-result-title').textContent,'Account menu');assert.equal(t.$('.is-morph-meta').textContent,'1 draft this visit');assert.equal(t.$('[data-compose-step="created"]').dataset.current,'true');
    t.$('.is-morph-done').click();assert.equal(surface.dataset.morphState,'closed');assert.equal(t.$('.is-morph-surface'),surface);assert.equal(t.d.activeElement,t.$('[data-tour="morph-open"]'));
    t.$('[data-tour="morph-open"]').click();assert.equal(field.value,'Account menu');assert.equal(t.$('.is-compose-note').value,'Keep the current selection.');assert.ok(t.events.some(event=>event.action==='draft-create'));
  }finally{t.close();}
});

test('spring performs a real settling loop and supports reduced-motion keyboard release',()=>{
  const t=mount('study-spring',{reduce:false});try{
    assert.equal(t.$('[role="slider"]').getAttribute('aria-valuenow'),'-60');assert.equal(t.$('.is-spring-state').textContent,'Ready to release');t.$('[data-tour="spring-release"]').click();assert.equal(t.$('.is-spring-state').textContent,'Settling');
    t.advance(100);const moving=Number(t.$('[role="slider"]').getAttribute('aria-valuenow'));assert.notEqual(moving,-60);assert.notEqual(moving,0);
    t.advance(6500);assert.equal(t.$('[role="slider"]').getAttribute('aria-valuenow'),'0');assert.equal(t.frames.size,0);assert.equal(t.$('.is-spring-state').textContent,'At rest');assert.equal(t.$('.is-spring-track').style.getPropertyValue('--is-distance'),'0px');
    t.$('[data-spring-preset="snappy"]').click();assert.equal(t.$('[role="slider"]').getAttribute('aria-valuenow'),'-60');assert.equal(t.$('.is-spring-state').textContent,'Ready to release');t.$('[data-tour="spring-release"]').click();assert.equal(t.$('.is-spring-state').textContent,'Settling');t.parent.abort();assert.equal(t.frames.size,0);
  }finally{t.close();}
  const reduced=mount('study-spring');try{const handle=reduced.$('[role="slider"]');handle.dispatchEvent(new reduced.w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true,cancelable:true}));assert.equal(handle.getAttribute('aria-valuenow'),'-48');handle.dispatchEvent(new reduced.w.KeyboardEvent('keydown',{key:' ',bubbles:true,cancelable:true}));assert.equal(handle.getAttribute('aria-valuenow'),'0');assert.equal(reduced.events.at(-1).action,'spring-release');}finally{reduced.close();}
});

test('type controls change live typography while layout preserves item identity',()=>{
  const type=mount('study-type');try{input(type,'[data-type-size]','72');input(type,'[data-type-weight]','800');assert.equal(type.$('.is-type-sample').style.fontSize,'72px');assert.equal(type.$('.is-type-sample').style.fontWeight,'800');assert.equal(type.$('[data-type-size-value]').textContent,'72 px');const specimen=type.$('.is-type-sample');type.$('[data-type-text="Ag"]').click();assert.equal(type.$('.is-type-letter').textContent,'Ag');assert.equal(specimen.getAttribute('aria-label'),'Ag typography specimen');assert.equal(specimen.style.fontSize,'72px');assert.equal(specimen.style.fontWeight,'800');type.$('[data-type-text="Rr"]').click();assert.equal(type.$('.is-type-sample'),specimen);assert.equal(type.$('.is-type-letter').textContent,'Rr');assert.equal(type.root.querySelectorAll('[data-type-text][aria-pressed="true"]').length,1);assert.equal(type.events.at(-1).action,'type-specimen');}finally{type.close();}
  const layout=mount('study-layout');try{const items=[...layout.root.querySelectorAll('li')];layout.$('[data-tour="layout-change"]').click();assert.equal(layout.$('.is-layout-items').dataset.layout,'list');assert.equal(layout.$('[data-layout-choice="list"]').getAttribute('aria-pressed'),'true');assert.deepEqual([...layout.root.querySelectorAll('li')],items);layout.$('[data-layout-choice="grid"]').click();assert.equal(layout.$('.is-layout-items').dataset.layout,'grid');assert.equal(layout.events.length,2);}finally{layout.close();}
});

test('local save reports storage success, restores the previous value, and cancels pending work',()=>{
  const t=mount('study-feedback');try{
    t.w.localStorage.setItem('retouch.study.feedback.v1','previous');t.$('[data-feedback-save]').click();assert.equal(t.$('[data-feedback-save]').getAttribute('aria-busy'),'true');assert.equal(t.$('[data-feedback-save]').disabled,true);
    t.advance(699);assert.equal(t.$('.is-feedback-label').textContent,'Saving…');t.advance(1);assert.equal(t.$('.is-feedback-status').textContent,'Saved locally');assert.notEqual(t.w.localStorage.getItem('retouch.study.feedback.v1'),'previous');
    t.$('[data-feedback-undo]').click();assert.equal(t.w.localStorage.getItem('retouch.study.feedback.v1'),'previous');assert.equal(t.$('.is-feedback-label').textContent,'Save');
    t.$('[data-feedback-save]').click();t.parent.abort();t.advance(1000);assert.equal(t.w.localStorage.getItem('retouch.study.feedback.v1'),'previous');assert.equal(t.timers.size,0);
  }finally{t.close();}
  const failed=mount('study-feedback',{storageFailure:true});try{failed.$('[data-feedback-save]').click();failed.advance(700);assert.equal(failed.$('.is-feedback-label').textContent,'Retry');assert.equal(failed.$('.is-feedback-status').textContent,'Storage unavailable');assert.equal(failed.events.some(event=>event.action==='save-success'),false);}finally{failed.close();}
});

test('progress steps and glass material controls change their actual rendered properties',()=>{
  const progress=mount('study-progress');try{assert.equal(progress.root.querySelectorAll('[data-progress-step][data-complete="true"]').length,1);for(const expected of [50,75,100,0]){progress.$('[data-progress-advance]').click();assert.equal(progress.$('[role="progressbar"]').getAttribute('aria-valuenow'),String(expected));assert.equal(progress.root.querySelectorAll('[data-progress-step][data-complete="true"]').length,expected/25);}assert.equal(progress.events.at(-1).action,'progress-reset');assert.ok(Number(progress.$('.is-progress-value').style.strokeDashoffset)>250);}finally{progress.close();}
  const glass=mount('study-glass');try{assert.equal(glass.$('.is-glass-pane').style.backdropFilter,'blur(12px)');glass.$('[data-glass-mode="clear"]').click();assert.equal(glass.$('.is-glass-pane').style.backdropFilter,'blur(0px)');glass.$('[data-glass-contrast]').click();assert.equal(glass.$('[data-glass-contrast]').getAttribute('aria-checked'),'false');assert.equal(glass.$('.is-glass-pane').style.getPropertyValue('--is-glass-alpha'),'0.24');}finally{glass.close();}
});

test('dock restores and saves selection with keyboard focus and bounded magnification',()=>{
  const t=mount('study-dock',{savedTool:'draw',reduce:false});try{
    assert.equal(t.$('[data-tool="draw"]').getAttribute('aria-pressed'),'true');assert.equal(t.$('.is-dock-tool-name').textContent,'Draw');assert.equal(t.$('.is-dock-canvas').dataset.selectedTool,'draw');assert.match(t.$('.is-dock-canvas').getAttribute('aria-label'),/drawn path/);
    const draw=t.$('[data-tool="draw"]');draw.focus();draw.dispatchEvent(new t.w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true,cancelable:true}));assert.equal(t.d.activeElement,t.$('[data-tool="style"]'));t.d.activeElement.click();
    assert.equal(t.w.localStorage.getItem('retouch.study.dock.v1'),'style');assert.equal(t.$('.is-dock-tool-name').textContent,'Style');assert.equal(t.$('.is-dock-canvas').dataset.selectedTool,'style');assert.match(t.$('.is-dock-canvas').getAttribute('aria-label'),/applied slate color/);t.advance(1000);assert.equal(t.frames.size,0);assert.notEqual(t.$('[data-tool="style"] .is-icon').style.transform,'translateY(0px) scale(1)');
  }finally{t.close();}
});

test('stack cycles through actual notes and token controls update coordinated semantic properties',async()=>{
  const stack=mount('study-stack');try{
    const card=stack.$('.is-stack-front');stack.$('[data-stack-next]').click();assert.equal(card.querySelector('strong').textContent,'Motion');card.dispatchEvent(new stack.w.KeyboardEvent('keydown',{key:'ArrowLeft',bubbles:true,cancelable:true}));assert.equal(card.querySelector('strong').textContent,'Structure');assert.equal(stack.$('.is-stack-position').textContent,'1 / 3');stack.$('[data-stack-previous]').click();assert.equal(card.querySelector('strong').textContent,'Detail');assert.equal(stack.$('.is-stack-position').textContent,'3 / 3');stack.$('[data-stack-next]').click();assert.equal(card.querySelector('strong').textContent,'Structure');
    for(const[type,x]of[['pointerdown',0],['pointermove',12],['pointercancel',12]]){const event=new stack.w.MouseEvent(type,{button:0,clientX:x,bubbles:true});Object.defineProperty(event,'pointerId',{value:1});card.dispatchEvent(event);}
    card.click();assert.equal(card.querySelector('strong').textContent,'Motion','A canceled swipe must not swallow the next keyboard activation.');
  }finally{stack.close();}
  const tokens=mount('study-tokens');try{tokens.$('[data-token="cobalt"]').click();assert.equal(tokens.$('[data-interaction-study]').style.getPropertyValue('--is-token-accent'),'#2b56d3');assert.equal(tokens.$('.is-token-name').textContent,'Cobalt');assert.equal(tokens.events.at(-1).action,'token-change');assert.equal(tokens.events.at(-1).token,'cobalt');tokens.$('.is-token-confirm').click();assert.match(tokens.$('.is-token-confirm').textContent,/Applied/);tokens.$('[data-token="lime"]').click();assert.match(tokens.$('.is-token-confirm').textContent,/Continue/);assert.equal(tokens.$('[data-interaction-study]').style.getPropertyValue('--is-token-on'),'#263014');}finally{tokens.close();}
});


// Read the actual authored palette from CSSOM. JSDOM does not resolve var()
// into painted colors, so these are declared-palette contrast checks.
function contrast(a,b){
  const luminance=hex=>{let text=hex.replace('#','').trim();if(text.length===3)text=[...text].map(c=>c+c).join('');assert.match(text,/^[0-9a-f]{6}$/i);const rgb=[0,2,4].map(i=>parseInt(text.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;};
  const values=[luminance(a),luminance(b)].sort((a,b)=>a-b);return(values[1]+.05)/(values[0]+.05);
}
function palette(t){
  const style=t.w.getComputedStyle(t.$('.is-widget'));
  const read=name=>{const value=style.getPropertyValue(name).trim(),ref=/^var\((--[^)]+)\)$/.exec(value);return ref?read(ref[1]):value;};return read;
}

test('light and dark palettes preserve live study state and readable foreground pairs',()=>{
  const activate={
    'study-morph':t=>{t.$('[data-tour="morph-open"]').click();input(t,'.is-compose-title','Keep this draft');input(t,'.is-compose-note','A theme is not a reset.');t.$('.is-compose-title').setSelectionRange(2,7);},
    'study-spring':t=>{t.$('[data-spring-preset="snappy"]').click();t.$('[data-tour="spring-release"]').click();t.advance(80);},
    'study-type':t=>{input(t,'[data-type-size]','68');input(t,'[data-type-weight]','750');},
    'study-layout':t=>t.$('[data-layout-choice="list"]').click(),
    'study-feedback':t=>t.$('[data-feedback-save]').click(),
    'study-progress':t=>t.$('[data-progress-advance]').click(),
    'study-glass':t=>{t.$('[data-glass-mode="clear"]').click();t.$('[data-glass-contrast]').click();},
    'study-dock':t=>t.$('[data-tool="draw"]').click(),
    'study-stack':t=>t.$('[data-stack-next]').click(),
    'study-tokens':t=>{t.$('[data-token="cobalt"]').click();t.$('.is-token-confirm').click();},
  };
  for(const demo of interactionDemos){
    const t=mount(demo.id,{styles:true,reduce:demo.id!=='study-spring'});try{
      assert.deepEqual(t.errors,[],demo.id+' stylesheet parses');activate[demo.id](t);
      const nodes=[...t.root.querySelectorAll('*')],html=t.root.innerHTML,eventCount=t.events.length,focused=t.d.activeElement;
      let previousSurface;
      for(const theme of ['light','dark','light']){
        t.d.documentElement.dataset.theme=theme;const color=palette(t);
        if(previousSurface)assert.notEqual(color('--is-surface'),previousSurface,demo.id+' changes its interior palette');previousSurface=color('--is-surface');
        for(const background of ['--is-surface','--is-raised','--is-soft','--is-inset','--is-layer'])for(const foreground of ['--is-ink','--is-muted'])assert.ok(contrast(color(foreground),color(background))>=4.5,demo.id+' '+theme+' '+foreground+' on '+background);
        for(const [foreground,background,min]of[['--is-placeholder','--is-inset',4.5],['--is-cobalt','--is-raised',4.5],['--is-on-strong','--is-strong',4.5],['--is-error','--is-raised',4.5],['--is-focus','--is-raised',3],['--is-field-line','--is-inset',3]])assert.ok(contrast(color(foreground),color(background))>=min,demo.id+' '+theme+' '+foreground);
        assert.equal(t.root.innerHTML,html,demo.id+' retains its live state');assert.deepEqual([...t.root.querySelectorAll('*')],nodes);assert.equal(t.events.length,eventCount);assert.equal(t.d.activeElement,focused);
        if(demo.id==='study-morph'){assert.equal(t.$('.is-compose-title').selectionStart,2);assert.equal(t.$('.is-compose-title').selectionEnd,7);}
        if(demo.id==='study-glass')assert.equal(t.$('.is-glass-pane').style.getPropertyValue('--is-glass-alpha'),'0.24');
        if(demo.id==='study-tokens'){assert.ok(contrast(color('--is-token-on'),color('--is-token-accent'))>=4.5);assert.ok(contrast(color('--is-muted'),color('--is-token-soft'))>=4.5);assert.match(t.$('.is-token-confirm').textContent,/Applied/);}
      }
      if(demo.id==='study-spring'){assert.ok(t.frames.size>0);t.advance(6500);assert.equal(t.$('[role="slider"]').getAttribute('aria-valuenow'),'0');}
      if(demo.id==='study-feedback'){t.advance(700);assert.equal(t.$('.is-feedback-status').textContent,'Saved locally');}
    }finally{t.close();}
  }
});

test('mobile editing rules keep text at 16px and budget space for validation without blocking pinch zoom',()=>{
  const t=mount('study-morph',{styles:true});try{
    const mobile=[...t.d.styleSheets[0].cssRules].find(rule=>/max-width:\s*900px/.test(rule.media?.mediaText||''));
    assert.ok(mobile);assert.match(mobile.media.mediaText,/pointer:\s*coarse/);
    // Apply the authored mobile rule declarations directly; JSDOM does not
    // evaluate media viewports or lay out a virtual on-screen keyboard.
    const style=t.d.createElement('style');style.textContent=[...mobile.cssRules].map(rule=>rule.cssText).join('');t.d.head.append(style);
    t.$('[data-tour="morph-open"]').click();
    for(const selector of ['.is-compose-title','.is-compose-note']){const field=t.$(selector),rule=[...mobile.cssRules].find(rule=>rule.selectorText&&field.matches(rule.selectorText)&&rule.style.getPropertyValue('font-size')==='16px');assert.ok(rule,selector+' has an explicit 16px mobile font size');}
    input(t,'.is-compose-note','Retain this note on a validation error.');t.$('form').dispatchEvent(new t.w.Event('submit',{bubbles:true,cancelable:true}));
    assert.equal(t.$('.is-compose-error').hidden,false);assert.equal(t.$('.is-compose-note').value,'Retain this note on a validation error.');assert.equal(t.w.getComputedStyle(t.$('.is-morph-caption')).display,'none');
    const panel=parseFloat(t.w.getComputedStyle(t.$('.is-morph-surface')).height),widget=t.w.getComputedStyle(t.$('.is-widget'));assert.ok(panel+parseFloat(widget.paddingTop)+parseFloat(widget.paddingBottom)<=358,'The error panel fits within the declared hero height.');
    assert.equal(t.$('.is-compose-title').getAttribute('aria-invalid'),'true');assert.equal(t.d.activeElement,t.$('.is-compose-title'));
  }finally{t.close();}
  for(const id of ['study-spring','study-stack']){const demo=interactionDemos.find(d=>d.id===id);assert.match(demo.css,/touch-action:pan-y pinch-zoom/);assert.doesNotMatch(demo.css,/touch-action:none/);}
});
