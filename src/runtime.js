import {playgroundAssetRoot,publicAssetRoot,resolveDemoAssets} from './playground-assets.js';
import {playgroundSprite} from './playground-sprite.js';
import {fontFace} from './font.js';
import {attributionText,attributionUrl,projectLicenseText} from './attribution.js';

/** Shared runtime is embedded in exported examples; no hidden dependencies. */
export function demoRuntime() {
  window.$ = (selector) => document.querySelector(selector);
  window.$$ = (selector) => Array.from(document.querySelectorAll(selector));
  window.compact = document.documentElement.dataset.compact === 'true';
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  const speedFor = () => Number(root.dataset.speed) || 1;
  window.motionAllowed = () => root.dataset.motion !== 'reduce' && !preference.matches;
  window.scaledDuration = (ms) => motionAllowed() ? ms / speedFor() : 0;
  window.announce = (message) => { const target = $('#demo-announcement'); if (target) { target.textContent = ''; requestAnimationFrame(() => { target.textContent = message; }); } };
  window.safeStore = {
    get(key, fallback) { try { const raw = localStorage.getItem(`retouch.example.${key}`); return raw === null ? fallback : JSON.parse(raw); } catch { return fallback; } },
    set(key, value) { try { localStorage.setItem(`retouch.example.${key}`, JSON.stringify(value)); return true; } catch { announce('Storage is unavailable. Changes apply only while this page is open.'); return false; } }
  };
  const animations = new Set();
  const suspendedAnimations = new Set();
  let hostPaused = root.dataset.paused === 'true';
  let isPaused = hostPaused || document.hidden;
  const paused = () => isPaused;
  root.dataset.paused = String(isPaused);
  function setRate(animation) {
    const rate = speedFor();
    if(animation.updatePlaybackRate)animation.updatePlaybackRate(rate);
    else animation.playbackRate=rate;
  }
  window.animate = (element, keyframes, options = {}) => {
    if (!element?.animate) return null;
    const config = typeof options === 'number' ? { duration: options } : {...options};
    const useMotion = motionAllowed();
    const animation = element.animate(keyframes, {...config, duration: useMotion ? config.duration ?? 220 : 0, delay: useMotion ? config.delay ?? 0 : 0});
    if(speedFor()!==1)setRate(animation);
    animations.add(animation);
    if(paused()){animation.pause();suspendedAnimations.add(animation);}
    const forget=()=>{animations.delete(animation);suspendedAnimations.delete(animation);};
    animation.finished.then(forget,forget);
    return animation;
  };
  const springs = new Set();
  window.spring = ({from = 0, to = 1, stiffness = 260, damping = 24, mass = 1, velocity: initialVelocity = 0, onUpdate = () => {}, onComplete = () => {}} = {}) => {
    let position = from, velocity = Number.isFinite(initialVelocity) ? initialVelocity : 0, frame = 0, last = 0, elapsed = 0, cancelled = false;
    const finish = () => { if (cancelled) return; cancelled=true;cancelAnimationFrame(frame);springs.delete(control);onUpdate(to);onComplete(); };
    const cancel = () => { cancelled = true; cancelAnimationFrame(frame); springs.delete(control); };
    const control={cancel,finish,pause(){cancelAnimationFrame(frame);frame=0;last=0;},resume(){if(!cancelled&&!frame&&!paused())frame=requestAnimationFrame(step);}};
    if (!motionAllowed()) { finish(); return cancel; }
    stiffness = Math.max(1, stiffness); damping = Math.max(0.1, damping); mass = Math.max(0.05, mass);
    function step(now) {
      frame=0;
      if (cancelled) return;
      if (!motionAllowed()) { finish(); return; }
      if (paused()) {last=0;return;}
      const dt = Math.min((now - (last || now)) / 1000, 0.032) * speedFor();
      last = now; elapsed += dt;
      const subdivisions = Math.max(1, Math.ceil(dt / 0.004));
      const h = dt / subdivisions;
      for (let index = 0; index < subdivisions; index++) {
        velocity += (-stiffness * (position - to) - damping * velocity) / mass * h;
        position += velocity * h;
      }
      onUpdate(position);
      if ((Math.abs(position - to) < 0.001 && Math.abs(velocity) < 0.001) || elapsed > 12) finish();
      else if(!cancelled&&!paused())frame = requestAnimationFrame(step);
    }
    springs.add(control);control.resume();return cancel;
  };
  const settle=()=>{if(!motionAllowed()){for(const item of [...springs])item.finish();for(const animation of animations){try{animation.finish();}catch{animation.cancel();}}}};
  preference.addEventListener('change',settle);
  function syncVisibility() {
    const next = hostPaused || document.hidden;
    if(next===isPaused)return;
    isPaused=next;
    root.dataset.paused=String(next);
    if(next){
      for(const item of animations)if(item.playState==='running'){item.pause();suspendedAnimations.add(item);}
    }else{
      for(const item of suspendedAnimations)if(item.playState==='paused')item.play();
      suspendedAnimations.clear();
    }
    for(const item of [...springs])next?item.pause():item.resume();
    dispatchEvent(new CustomEvent('retouch-visibility',{detail:{paused:next}}));
  }
  document.addEventListener('visibilitychange',syncVisibility);
  let pointerFrame=0,latestPointer=null,focusTimer=0,focusFrame=0,lastEditing=false;
  const isEditing=()=>{
    if(!document?.documentElement)return false;
    if(document.activeElement?.matches?.('textarea,select,[contenteditable]:not([contenteditable="false"]),input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="reset"])'))return true;
    // Protect open choices and inner dialogs as well as text entry. No field
    // values or popup contents cross the frame boundary.
    const overlays=document.querySelectorAll('dialog[open],[role="dialog"],[data-pip-protect],[aria-haspopup]:not([aria-haspopup="false"])[aria-expanded="true"],[role="combobox"][aria-expanded="true"],[role="listbox"],[role="menu"],[popover]');
    return Array.from(overlays).some(element=>{
      if(element.closest('[hidden]')||!element.getClientRects().length)return false;
      const style=getComputedStyle(element);
      return style.display!=='none'&&style.visibility!=='hidden';
    });
  };
  const sendFocus=editing=>{if(parent!==window&&editing!==lastEditing){lastEditing=editing;parent.postMessage({type:'retouch-editor-focus',editing},'*');}};
  const reportFocus=()=>sendFocus(isEditing());
  const scheduleFocus=()=>{if(document?.documentElement&&parent!==window&&!focusFrame)focusFrame=requestAnimationFrame(()=>{focusFrame=0;reportFocus();});};
  const clearFocus=()=>sendFocus(false);
  addEventListener('focusin',reportFocus);
  addEventListener('focusout',()=>{clearTimeout(focusTimer);focusTimer=setTimeout(reportFocus,0);});
  addEventListener('blur',clearFocus);
  document.addEventListener('toggle',scheduleFocus,true);
  const focusObserver=parent!==window&&typeof MutationObserver==='function'?new MutationObserver(scheduleFocus):null;
  focusObserver?.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-expanded','hidden','open','class','data-state']});

  // Measure the specimen, not the iframe viewport. The host can then give a
  // form its natural height while keeping a single small control compact.
  const specimen=document.querySelector('#demo-root');
  let sizeFrame=0,lastSize='',disposed=false;
  const reportSize=()=>{
    sizeFrame=0;
    if(disposed||parent===window||!specimen)return;
    const height=Math.ceil(Math.max(specimen.getBoundingClientRect().height,specimen.scrollHeight));
    const width=window.innerWidth,isCompact=root.dataset.compact==='true';
    if(!height||!width)return;
    const key=[height,width,isCompact].join(':');
    if(key===lastSize)return;
    lastSize=key;
    parent.postMessage({type:'retouch-preview-resize',height,width,compact:isCompact},'*');
  };
  const scheduleSize=()=>{if(!disposed&&document?.documentElement&&parent!==window&&specimen&&!sizeFrame)sizeFrame=requestAnimationFrame(reportSize);};
  const sizeObserver=parent!==window&&typeof ResizeObserver==='function'?new ResizeObserver(scheduleSize):null;
  if(specimen)sizeObserver?.observe(specimen);
  document.addEventListener('load',scheduleSize,true);
  document.fonts?.ready.then(scheduleSize);
  addEventListener('resize',scheduleSize);
  scheduleSize();
  addEventListener('pointermove',event=>{
    if(parent===window||event.pointerType!=='mouse'||paused()||!motionAllowed())return;
    latestPointer={type:'retouch-preview-pointer',x:event.clientX,y:event.clientY,pointerType:'mouse',buttons:event.buttons,editing:isEditing()};
    if(!pointerFrame)pointerFrame=requestAnimationFrame(()=>{pointerFrame=0;parent.postMessage(latestPointer,'*');});
  },{passive:true});
  addEventListener('click',event=>{if(parent!==window&&event.target.closest?.('button,input[type="checkbox"],input[type="radio"]'))parent.postMessage({type:'retouch-preview-action'},'*');});
  addEventListener('keydown',event=>{
    if(parent===window||event.key!=='Escape'||event.defaultPrevented)return;
    let innerModal=null;try{innerModal=document.querySelector('dialog:modal');}catch{innerModal=document.querySelector('dialog[open][aria-modal="true"]');}
    if(innerModal)return;
    // Inner dropdowns/overlays handle Escape first. Only an unconsumed key
    // asks the host to close its inspector, across the browsing-context edge.
    event.preventDefault();parent.postMessage({type:'retouch-preview-escape'},'*');
  });
  const dispose=event=>{
    if(event.persisted)return;
    disposed=true;clearFocus();
    for(const item of [...springs])item.cancel();
    for(const animation of animations)animation.cancel();
    cancelAnimationFrame(pointerFrame);
    cancelAnimationFrame(focusFrame);
    cancelAnimationFrame(sizeFrame);
    focusObserver?.disconnect();sizeObserver?.disconnect();
    document.removeEventListener('toggle',scheduleFocus,true);
    document.removeEventListener('load',scheduleSize,true);
    removeEventListener('resize',scheduleSize);
    removeEventListener('blur',clearFocus);
    clearTimeout(focusTimer);
    preference.removeEventListener('change',settle);
    document.removeEventListener('visibilitychange',syncVisibility);
    removeEventListener('pagehide',dispose);
  };
  addEventListener('pagehide',dispose);
  addEventListener('message', (event) => {
    if (event.source !== parent || event.data?.type !== 'retouch-settings') return;
    const {theme,motion,speed,paused:nextPaused,compact:nextCompact,surface} = event.data;
    if(typeof nextPaused==='boolean')hostPaused=nextPaused;
    if(typeof nextCompact==='boolean'){window.compact=nextCompact;document.documentElement.dataset.compact=String(nextCompact);}
    if(surface==='transparent'||surface==='default')document.documentElement.dataset.surface=surface;
    if (theme === 'dark' || theme === 'light') document.documentElement.dataset.theme = theme;
    if (motion === 'reduce' || motion === 'system') document.documentElement.dataset.motion = motion;
    if([0.5,1,1.5,2].includes(Number(speed))&&Number(speed)!==speedFor()){
      root.dataset.speed=String(speed);
      for(const animation of animations)setRate(animation);
    }
    settle();
    syncVisibility();
    lastSize='';scheduleSize();scheduleFocus();
  });
}

export const demoBaseCSS = fontFace + `
:root{--bg:#fff;--surface:#fff;--surface-2:#f5f5f5;--ink:#18181b;--muted:#71717a;--line:#e4e4e7;--accent:#18181b;--accent-soft:#f4f4f5;--danger:#dc2626;--radius:12px;color-scheme:light;font-family:Geist,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:14px;font-synthesis:none}
:root[data-theme="dark"]{--bg:#111113;--surface:#171719;--surface-2:#232326;--ink:#fafafa;--muted:#a1a1aa;--line:#303034;--accent:#fafafa;--accent-soft:#27272a;--danger:#f87171;color-scheme:dark}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);line-height:1.5;min-height:100vh;display:grid;align-items:center;-webkit-font-smoothing:antialiased}#demo-root{width:100%;max-width:1000px;margin:auto;padding:32px}button,input,select,textarea{font:inherit;color:inherit}button,a,input,select,textarea{touch-action:manipulation}button{cursor:pointer}button:disabled{cursor:not-allowed;opacity:.5}button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible,[tabindex]:focus-visible{outline:2px solid #3b82f6;outline-offset:4px}button{border:1px solid var(--line);background:var(--surface);border-radius:8px;padding:9px 14px;min-height:40px;font-weight:500;transition:background .18s,box-shadow .18s}button:hover{background:var(--surface-2)}input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]),select,textarea{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:10px 12px;min-height:42px;max-width:100%;font-weight:400}input[type="range"]{max-width:100%;accent-color:var(--accent)}input[type="checkbox"],input[type="radio"]{accent-color:var(--accent);width:17px;height:17px}input[type="color"]{min-width:44px;min-height:44px;padding:3px;border:1px solid var(--line);background:var(--surface);border-radius:8px}label{font-size:13px;font-weight:500}h1,h2,h3,p{margin-top:0}h1,h2,h3{font-weight:600}h1{font-size:28px;line-height:1.2;letter-spacing:-1px}h2{font-size:22px;line-height:1.25;letter-spacing:-.65px}h3{font-size:15px;letter-spacing:-.2px}p{margin-bottom:12px}a{color:var(--ink)}svg{max-width:100%}img{max-width:100%;display:block}fieldset{min-width:0;border:1px solid var(--line);border-radius:10px;padding:14px}legend{padding:0 6px}.btn{display:inline-flex;gap:8px;align-items:center;justify-content:center;text-decoration:none;font-size:13px;font-weight:500;min-height:42px}.btn-primary{background:var(--accent);border-color:var(--accent);color:var(--bg)}.btn-primary:hover{background:var(--accent);opacity:.9}[data-theme="dark"] .btn-primary{color:var(--bg)}.btn-small{padding:7px 10px;min-height:36px;font-size:12px}.row{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.stack{display:grid;gap:16px}.panel{padding:22px;border:1px solid var(--line);background:var(--surface);border-radius:var(--radius)}.muted{color:var(--muted);font-size:12px}.eyebrow{font-size:11px;font-weight:500;letter-spacing:.04em;color:var(--muted)}.tag{display:inline-flex;align-items:center;padding:3px 7px;border-radius:4px;background:var(--surface-2);font-size:11px;font-weight:500}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}output{font-variant-numeric:tabular-nums}dialog{color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:14px;max-width:calc(100vw - 32px);box-shadow:0 20px 60px #0002}dialog::backdrop{background:#0005}table{border-collapse:collapse;width:100%}th,td{text-align:left;padding:10px;border-bottom:1px solid var(--line)}[hidden]{display:none!important}[data-compact="true"]{font-size:14px;overflow:auto;scrollbar-width:thin}[data-compact="true"] #demo-root{padding:20px;max-width:100%;min-height:0;display:grid;align-content:center}[data-compact="true"] body{min-height:100vh;height:auto;overflow:visible}[data-compact="true"] .panel{padding:16px}[data-compact="true"] h1{font-size:22px}[data-compact="true"] h2{font-size:19px}[data-motion="reduce"] *,[data-motion="reduce"] *::before,[data-motion="reduce"] *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}[data-paused="true"] *,[data-paused="true"] *::before,[data-paused="true"] *::after{animation-play-state:paused!important}
@media(max-width:420px){#demo-root{padding:20px}.panel{padding:16px}h1{font-size:24px}h2{font-size:20px}input:not([type="range"]),select,textarea{font-size:16px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
:root{-webkit-text-size-adjust:100%;text-size-adjust:100%}
:root[data-surface="transparent"],:root[data-surface="transparent"] body{background:transparent}
#demo-root{min-width:0}button,a{ -webkit-tap-highlight-color:transparent }
@media(pointer:coarse){button,.btn{min-height:44px}}
@media(max-width:900px),(pointer:coarse){#demo-root input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]):not([type="file"]):not([type="button"]):not([type="submit"]),#demo-root textarea,#demo-root select{font-size:16px!important;line-height:1.4}}

`;

/** Credits travel with copied fragments as well as complete HTML exports. */
export function sourceAttributionHeader(format='js') {
  const text=attributionText+' — '+attributionUrl+'\nRetain the license and required linked credit when reusing this source.\nAttribution: https://github.com/palcchi/retouch-ui/blob/main/ATTRIBUTION.md';
  return format==='html'?'<!--\n'+text.replaceAll('-->','--&gt;')+'\n-->':'/*\n'+text.replaceAll('*/','* /')+'\n*/';
}

export function buildDemoDocument(demo, options = {}) {
  const settings = {theme:'light',motion:'system',speed:1,compact:false,paused:false,surface:'default',...options};
  const safeTitle = demo.title.replace(/[<>&"]/g, (char) => ({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[char]));
  const assetRoot=settings.assetRoot||(settings.standalone?publicAssetRoot:playgroundAssetRoot());
  const assetBase='';
  const inlineIcons=settings.standalone&&['apps','studies'].includes(demo.category);
  const assets=source=>resolveDemoAssets(source,assetRoot);
  const markup=inlineIcons?assets(demo.html).replaceAll(assetRoot+'phosphor-regular.svg#','#'):assets(demo.html);
  const sprite=inlineIcons?'<!-- Phosphor Icons MIT; full notice included in the source module and repository licenses. -->\n'+playgroundSprite+'\n':'';
  const credit=settings.standalone===true&&!settings.compact;
  const escapeText=value=>String(value).replace(/[<>&"]/g,char=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[char]));
  const license=sourceAttributionHeader('html')+'\n<!--\n'+projectLicenseText.replaceAll('-->','--&gt;')+'\n-->\n';
  const creditStyle=credit?'\n/* A normal document footer: no fixed overlay over the example. */\nbody{grid-template-rows:minmax(0,1fr) auto}.retouch-attribution{position:static;width:100%;max-width:1000px;margin:0 auto;padding:16px 24px max(20px,env(safe-area-inset-bottom));font-size:12px;line-height:1.6;text-align:center;color:var(--muted);overflow-wrap:anywhere}.retouch-attribution a{display:inline-flex;align-items:center;min-height:44px;color:inherit;text-underline-offset:3px}.retouch-attribution a:focus-visible{outline:2px solid var(--ink);outline-offset:4px}.retouch-attribution span{padding-inline:7px}\n':'';
  const footer=credit?'<footer class="retouch-attribution" aria-label="Example attribution"><a href="'+escapeText(attributionUrl)+'" target="_blank" rel="noopener noreferrer">'+escapeText(attributionText)+'</a><span aria-hidden="true">·</span><a href="https://github.com/palcchi/retouch-ui/blob/main/ATTRIBUTION.md" target="_blank" rel="noopener noreferrer">Attribution &amp; license</a></footer>\n':'';
  const ready = settings.standalone ? '' : '\nif (parent !== window) { document.documentElement.dataset.previewReady = "true"; parent.postMessage({type:"retouch-preview-ready"}, "*"); }';
  const script = `(${demoRuntime.toString()})();\n(${assets(demo.setup.toString())})();${ready}`.replace(/<\/script/gi,'<\\/script');
  return `<!doctype html>\n${license}<html lang="en" data-theme="${settings.theme}" data-motion="${settings.motion}" data-speed="${settings.speed}" data-paused="${Boolean(settings.paused)}" data-compact="${settings.compact}" data-surface="${settings.surface}">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,interactive-widget=resizes-content">\n<title>${safeTitle} — Retouch UI</title>\n${assetBase}<style>\n${demoBaseCSS}\n${assets(demo.css)}\n${creditStyle}</style>\n</head>\n<body>\n${sprite}<main id="demo-root">\n${markup}\n</main>\n${footer}<div id="demo-announcement" class="sr-only" role="status" aria-live="polite"></div>\n<script>\n${script}\n</script>\n</body>\n</html>`;
}
