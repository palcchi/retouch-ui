import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { JSDOM } from 'jsdom';
import { initLanding } from '../shared/app.js';
import { initComparison } from '../app.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const markup = {};
for (const variant of ['generic','retouch']) markup[variant] = await readFile(new URL(`../${variant}/index.html`, import.meta.url), 'utf8');
const comparisonMarkup = await readFile(new URL('../index.html', import.meta.url), 'utf8');
function environment(html, path, { reduce = false, wide = true } = {}) {
  const dom = new JSDOM(html, { url: `https://retouch.test/comparisons/${path}`, pretendToBeVisual: true });
  const win = dom.window;
  const doc = win.document;
  const queries = new Map();
  win.matchMedia = (query) => {
    if (!queries.has(query)) {
      const value = new win.EventTarget();
      value.matches = query.includes('reduced-motion') ? reduce : query.includes('1001px') ? wide : false;
      value.media = query;
      value.set = (matches) => { value.matches = matches; value.dispatchEvent(new win.Event('change')); };
      queries.set(query, value);
    }
    return queries.get(query);
  };
  const viewport = new win.EventTarget();
  Object.assign(viewport, { scale: 1, height: 800, offsetTop: 0 });
  win.visualViewport = viewport;
  const frames = new Map(), intervals = new Map(), animations = [];
  let serial = 0, now = 0;
  win.Date.now = () => now;
  win.requestAnimationFrame = (fn) => { const id = ++serial; frames.set(id, fn); return id; };
  win.cancelAnimationFrame = (id) => frames.delete(id);
  win.setInterval = (fn, delay) => { const id = ++serial; intervals.set(id, { fn, delay }); return id; };
  win.clearInterval = (id) => intervals.delete(id);
  win.Element.prototype.animate = function (keyframes, options) {
    const animation = { node: this, keyframes, options, cancelled: false, cancel() { this.cancelled = true; }, finished: new Promise(() => {}) };
    animations.push(animation); return animation;
  };
  win.HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', ''); };
  win.HTMLDialogElement.prototype.close = function () { if (!this.open) return; this.removeAttribute('open'); this.dispatchEvent(new win.Event('close')); };
  return { dom, win, doc, queries, viewport, frames, intervals, animations,
    $: (selector) => doc.querySelector(selector),
    all: (selector) => [...doc.querySelectorAll(selector)],
    event(node, type) { node.dispatchEvent(new win.Event(type, { bubbles: true, cancelable: true })); },
    paint() { const pending = [...frames.values()]; frames.clear(); pending.forEach((fn) => fn(now)); },
    advance(ms) { now += ms; [...intervals.values()].forEach(({ fn }) => fn()); },
    close() { dom.window.close(); }
  };
}
function landing(variant, options) {
  const e = environment(markup[variant], `${variant}/index.html`, options);
  e.controller = initLanding(e.doc, { layoutMotion: variant === 'retouch' });
  const oldClose = e.close;
  e.close = () => { e.controller.destroy(); oldClose(); };
  return e;
}

for (const variant of ['generic','retouch']) {
  test(`${variant}: task views retain node identity, completion, and native semantics`, () => {
    const e = landing(variant); try {
      const inputs = e.all('[data-task]');
      inputs[0].click(); assert.equal(e.$('[data-task-progress]').value, 2);
      const list = e.$('[data-view=list]'); list.focus(); list.click();
      assert.equal(e.$('.task-collection').dataset.viewMode, 'list');
      assert.equal(list.getAttribute('aria-pressed'), 'true');
      assert.equal(e.doc.activeElement, list);
      assert.equal(e.$('[data-task="0"]'), inputs[0]);
      assert.equal(inputs[0].checked, true); assert.equal(inputs[3].checked, true);
      e.$('[data-view=grid]').click(); assert.equal(e.$('[data-task="0"]'), inputs[0]);
      assert.equal(e.$('[data-progress-copy]').textContent, '2 of 4 complete');
      inputs[1].click(); inputs[2].click(); assert.match(e.$('[data-task-status]').textContent, /All four tasks complete/);
      assert.equal(e.$('[data-task-progress]').value, 4);
    } finally { e.close(); }
  });
  test(`${variant}: billing shows correct monthly/yearly totals with no invented discount`, () => {
    const e = landing(variant); try {
      e.$('[name=billing][value=yearly]').click();
      assert.equal(e.$('[data-team-price]').textContent, '$144');
      assert.equal(e.$('[data-team-period]').textContent, '/ member / year');
      assert.equal(e.$('[data-starter-period]').textContent, '/ year');
      assert.match(e.$('[data-team-billing]').textContent, /Equivalent to \$12 per month/);
      assert.match(e.$('[data-billing-status]').textContent, /No annual discount/);
      e.$('[name=billing][value=monthly]').click();
      assert.equal(e.$('[data-team-price]').textContent, '$12');
      assert.equal(e.$('[data-team-period]').textContent, '/ member / month');
    } finally { e.close(); }
  });
  test(`${variant}: signup validates, preserves drafts, renders text safely, and restores the actual opener`, () => {
    const e = landing(variant); try {
      const opener = e.$('.price-card-team [data-signup]');
      opener.focus(); opener.click();
      assert.equal(e.$('dialog').open, true); assert.equal(e.doc.activeElement, e.$('#signup-email'));
      assert.match(e.$('[data-selected-plan]').textContent, /^Team/);
      e.event(e.$('[data-signup-form]'), 'submit');
      assert.equal(e.$('#signup-email').getAttribute('aria-invalid'), 'true');
      assert.equal(e.$('#signup-workspace').getAttribute('aria-invalid'), 'true');
      assert.equal(e.doc.activeElement, e.$('#signup-email'));
      e.$('#signup-email').value = 'not-an-email'; e.$('#signup-workspace').value = 'Studio North';
      e.event(e.$('[data-signup-form]'), 'submit');
      assert.match(e.$('#signup-email-error').textContent, /email address/);
      e.$('.dialog-close').click(); assert.equal(e.doc.activeElement, opener);
      opener.click(); assert.equal(e.$('#signup-workspace').value, 'Studio North');
      e.$('#signup-email').value = '  maya@example.com  '; e.$('#signup-workspace').value = '<img src=x>';
      e.event(e.$('#signup-email'), 'input'); e.event(e.$('[data-signup-form]'), 'submit');
      assert.equal(e.$('[data-signup-form]').hidden, true);
      assert.equal(e.$('[data-signup-success]').hidden, false);
      assert.equal(e.$('[data-workspace-created]').textContent, '<img src=x>');
      assert.equal(e.$('[data-workspace-created] img'), null);
      assert.equal(e.doc.activeElement, e.$('#signup-success-title'));
      assert.equal(e.$('dialog').getAttribute('aria-labelledby'), 'signup-success-title');
      e.$('[data-signup-success] [data-dialog-close]').click(); assert.equal(e.doc.activeElement, opener);
      opener.click(); assert.equal(e.$('[data-signup-success]').hidden, false);
      e.$('[data-edit-signup]').click();
      assert.equal(e.$('#signup-email').value, 'maya@example.com');
      assert.equal(e.$('#signup-workspace').value, '<img src=x>');
      assert.equal(e.doc.activeElement, e.$('#signup-email'));
      assert.equal(e.$('dialog').getAttribute('aria-labelledby'), 'signup-title');
      assert.equal(e.win.localStorage.length, 0);
    } finally { e.close(); }
  });
  test(`${variant}: notes remain local and recover from empty validation`, () => {
    const e = landing(variant); try {
      const note = e.$('[data-note]'); note.value = '  '; e.event(e.$('[data-note-form]'), 'submit');
      assert.equal(note.getAttribute('aria-invalid'), 'true'); assert.equal(e.doc.activeElement, note);
      note.value = 'A useful next step.'; e.event(note, 'input'); e.event(e.$('[data-note-form]'), 'submit');
      assert.equal(note.hasAttribute('aria-invalid'), false);
      assert.equal(note.value, 'A useful next step.');
      assert.match(e.$('[data-note-status]').textContent, /Saved in this page. No message was sent/);
      assert.equal(e.win.localStorage.length, 0);
    } finally { e.close(); }
  });
  test(`${variant}: focus timer has no idle work, pauses without drift, completes, and cleans up`, () => {
    const e = landing(variant); try {
      assert.equal(e.intervals.size, 0); assert.equal(e.$('[data-focus-time]').getAttribute('aria-live'), 'off');
      e.$('[data-focus-start]').click(); assert.equal(e.intervals.size, 1);
      e.advance(65000); assert.equal(e.$('[data-focus-time]').textContent, '23:55');
      e.$('[data-focus-start]').click(); assert.equal(e.intervals.size, 0);
      e.advance(90000); assert.equal(e.$('[data-focus-time]').textContent, '23:55');
      e.$('[data-focus-start]').click(); e.advance(1435000);
      assert.equal(e.$('[data-focus-time]').textContent, '00:00'); assert.equal(e.intervals.size, 0);
      assert.match(e.$('[data-focus-status]').textContent, /Session complete/);
      e.$('[data-focus-reset]').click(); assert.equal(e.$('[data-focus-time]').textContent, '25:00');
      e.$('[data-focus-start]').click();
      Object.defineProperty(e.doc, 'hidden', { configurable: true, value: true }); e.event(e.doc, 'visibilitychange');
      assert.equal(e.intervals.size, 0); assert.match(e.$('[data-focus-status]').textContent, /page is hidden/);
      e.controller.destroy(); e.$('[data-focus-start]').click(); assert.equal(e.intervals.size, 0);
    } finally { e.close(); }
  });
}

test('both variants keep identical meaningful content and task contract', () => {
  const a = environment(markup.generic, 'generic/index.html'), b = environment(markup.retouch, 'retouch/index.html');
  try {
    const text = (e, selector) => e.all(selector).map((node) => node.textContent.replace(/\s+/g, ' ').trim());
    for (const selector of ['main h1,main h2,main h3', '.hero-description', '.feature-copy p', '.task-title', '.faq-list summary,.faq-list p', '.price-card', '[data-signup-form]', '.signup-success']) assert.deepEqual(text(a,selector),text(b,selector),selector);
    for (const e of [a,b]) {
      assert.equal(e.$('html').lang, 'en');
      assert.equal(e.all('.feature-grid>.feature').length, 3);
      assert.equal(e.all('.faq-list details').length, 4);
      assert.equal(e.all('[data-signup]').length, 2);
      assert.equal(e.$('.hero-actions a.button-primary').getAttribute('href'),'../workspace/');
      assert.equal(e.all('input[type=checkbox][data-task]').length, 4);
      const ids=e.all('[id]').map(node=>node.id); assert.equal(new Set(ids).size,ids.length);
      assert.equal(e.$('meta[name=viewport]').content.includes('user-scalable=no'),false);
      assert.equal(e.$('a[href="https://palcchi.github.io/retouch-ui/"]').textContent, 'Built with Retouch UI');
    }
  } finally { a.close(); b.close(); }
});

test('Retouch motion is finite, cancelable, and immediately suppressed by reduced-motion changes', () => {
  const e = landing('retouch'); try {
    e.all('[data-task-card]').forEach((card, i) => { card.getBoundingClientRect = () => e.$('.task-collection').dataset.viewMode === 'grid' ? { left: (i % 2) * 250, top: Math.floor(i/2)*130, width:240,height:120 } : { left:0,top:i*65,width:490,height:60 }; });
    e.$('[data-view=list]').click(); assert.equal(e.animations.length, 4);
    assert.ok(e.animations.every(a => a.options.duration === 320 && !a.options.iterations));
    e.queries.get('(prefers-reduced-motion: reduce)').set(true);
    assert.ok(e.animations.every(a => a.cancelled));
    e.$('[data-view=grid]').click(); assert.equal(e.animations.length, 4);
    assert.equal(e.$('.task-collection').dataset.viewMode, 'grid');
    e.$('[data-signup]').click(); assert.equal(e.animations.length, 4);
    e.controller.destroy(); assert.equal(e.frames.size,0);
  } finally { e.close(); }
});

test('keyboard viewport resizing preserves zoom ownership and form drafts', () => {
  const e = landing('retouch'); try {
    e.$('[data-signup]').click(); e.$('#signup-email').value='draft@example.com';
    e.viewport.height=360; e.viewport.offsetTop=40; e.event(e.viewport,'resize'); e.paint();
    assert.equal(e.doc.documentElement.style.getPropertyValue('--dialog-vh'),'360px');
    assert.equal(e.doc.documentElement.style.getPropertyValue('--dialog-vtop'),'40px');
    e.viewport.scale=2; e.viewport.height=180; e.event(e.viewport,'resize'); e.paint();
    assert.equal(e.doc.documentElement.style.getPropertyValue('--dialog-vh'),'360px');
    assert.equal(e.$('#signup-email').value,'draft@example.com');
    e.controller.destroy(); e.viewport.scale=1;e.event(e.viewport,'resize');assert.equal(e.frames.size,0);
  } finally { e.close(); }
});

function viewer(options) {
  const e=environment(comparisonMarkup,'index.html',options);
  e.messages=[]; e.all('iframe').forEach(frame=>{frame.contentWindow.postMessage=(message,origin)=>e.messages.push({frame,message,origin});});
  e.controller=initComparison(e.doc);const oldClose=e.close;e.close=()=>{e.controller.destroy();oldClose();};return e;
}
test('comparison preserves iframe browsing-context identities through modes and viewport changes',()=>{
  const e=viewer({wide:true});try{
    const frames=e.all('iframe'),windows=frames.map(frame=>frame.contentWindow);
    assert.equal(e.$('.preview-grid').dataset.mode,'split');
    assert.match(e.$('[data-comparison-status]').textContent,/^Both designs shown/);
    e.$('[name=design][value=generic]').click();assert.equal(e.$('[data-panel=retouch]').hidden,true);
    e.$('#viewport-width').value='390';e.event(e.$('#viewport-width'),'change');
    assert.equal(e.doc.documentElement.style.getPropertyValue('--preview-width'),'390px');
    e.$('[name=design][value=retouch]').click();
    assert.equal(e.$('[data-panel=generic]').hidden,true);assert.equal(e.$('[data-panel=retouch]').hidden,false);
    e.all('iframe').forEach((frame,i)=>{assert.equal(frame,frames[i]);assert.equal(frame.contentWindow,windows[i]);});
    assert.ok(e.messages.some(({message})=>message.paused===true));
    e.$('#theme-mode').value='dark';e.event(e.$('#theme-mode'),'change');
    assert.equal(e.doc.documentElement.dataset.theme,'dark');
    assert.ok(e.messages.slice(-2).every(({message,origin})=>message.theme==='dark'&&origin==='https://retouch.test'));
    e.$('#reduce-motion').click();assert.ok(e.messages.slice(-2).every(({message})=>message.motion==='reduce'));
  }finally{e.close();}
});
test('narrow comparison keeps one real page and hands focus off a disappearing split choice',()=>{
  const e=viewer({wide:true});try{
    const split=e.$('[name=design][value=split]');split.focus();
    e.queries.get('(min-width: 1001px)').set(false);
    assert.equal(e.$('.preview-grid').dataset.mode,'retouch');
    assert.equal(e.doc.activeElement,e.$('[name=design][value=retouch]'));
    assert.equal(e.all('[data-panel]').filter(panel=>!panel.hidden).length,1);
    e.queries.get('(min-width: 1001px)').set(true);assert.equal(e.$('.preview-grid').dataset.mode,'split');
    e.controller.destroy();e.event(e.win,'resize');assert.equal(e.frames.size,0);
  }finally{e.close();}
});
test('comparison accepts theme messages only from its same-origin child frames',()=>{
  const e=viewer();try{
    const message={type:'fieldwork-theme',theme:'dark'};
    e.win.dispatchEvent(new e.win.MessageEvent('message',{origin:'https://other.test',source:e.$('iframe').contentWindow,data:message}));
    assert.equal(e.doc.documentElement.dataset.theme,'light');
    e.win.dispatchEvent(new e.win.MessageEvent('message',{origin:'https://retouch.test',source:e.win,data:message}));
    assert.equal(e.doc.documentElement.dataset.theme,'light');
    e.win.dispatchEvent(new e.win.MessageEvent('message',{origin:'https://retouch.test',source:e.$('iframe').contentWindow,data:message}));
    assert.equal(e.doc.documentElement.dataset.theme,'dark');
  }finally{e.close();}
});

test('local page scripts/styles/icons/licenses resolve without a remote runtime or invented SVG symbol', async()=>{
  const symbols=await readFile(resolve(root,'../assets/playground/phosphor-regular.svg'),'utf8');
  for(const variant of ['generic','retouch']){
    const e=environment(markup[variant],`${variant}/index.html`);try{
      for(const node of e.all('script[src],link[rel=stylesheet],link[rel=license],use[href]')){
        const value=node.getAttribute('src')||node.getAttribute('href');assert.equal(/^https?:/.test(value),false);
        const [path,hash]=value.split('#');await access(resolve(root,variant,path));
        if(hash)assert.ok(symbols.includes(`id="${hash}"`),hash);
      }
    }finally{e.close();}
  }
  for(const filename of ['LICENSE','NOTICE','licenses/Geist.txt','licenses/Phosphor-Icons-MIT.txt'])await access(resolve(root,filename));
});
