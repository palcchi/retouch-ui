/** Viewer keeps both browsing contexts mounted; only presentation changes. */
export function initComparison(doc) {
  const win = doc.defaultView;
  const root = doc.documentElement;
  const $ = (selector) => doc.querySelector(selector);
  const $$ = (selector) => [...doc.querySelectorAll(selector)];
  const cleanups = [];
  const listen = (node, type, handler) => { node?.addEventListener(type, handler); cleanups.push(() => node?.removeEventListener(type, handler)); };
  const wide = win.matchMedia?.('(min-width: 1001px)');
  const reduced = win.matchMedia?.('(prefers-reduced-motion: reduce)');
  const panels = $$('[data-panel]');
  const frames = panels.map((panel) => panel.querySelector('iframe'));
  const params = new URLSearchParams(win.location.search);
  const requested = params.get('design');
  let mode = ['generic', 'retouch', 'split'].includes(requested) ? requested : wide?.matches ? 'split' : 'retouch';
  let lastSingle = mode === 'generic' ? 'generic' : 'retouch';
  let theme = root.dataset.theme || 'light';
  let widthFrame = 0;
  let motionExplicit = false;
  let destroyed = false;
  const viewport = $('#viewport-width');
  const themeSelect = $('#theme-mode');
  const motion = $('#reduce-motion');
  const status = $('[data-comparison-status]');
  const initialWidth = params.get('viewport');
  if (['fit', '320', '390', '768', '1200'].includes(initialWidth)) viewport.value = initialWidth;
  motion.checked = Boolean(reduced?.matches);
  const effectiveMode = () => mode === 'split' && !wide?.matches ? lastSingle : mode;
  const sendSettings = () => {
    panels.forEach((panel, i) => frames[i].contentWindow?.postMessage({ type: 'fieldwork-settings', theme, motion: motion.checked ? 'reduce' : 'system', paused: panel.hidden || doc.hidden }, win.location.origin));
  };
  const measureWidths = () => {
    widthFrame = 0;
    panels.forEach((panel, i) => {
      if (panel.hidden) return;
      const px = Math.round(frames[i].getBoundingClientRect().width);
      $(`[data-width-output="${panel.dataset.panel}"]`).textContent = `${px || (viewport.value === 'fit' ? 'Responsive' : viewport.value)}${px || viewport.value !== 'fit' ? ' px viewport' : ' viewport'}`;
    });
  };
  const queueMeasure = () => { if (!widthFrame) widthFrame = win.requestAnimationFrame(measureWidths); };
  const setViewport = () => {
    const fixed = ['320', '390', '768', '1200'].includes(viewport.value);
    root.style.setProperty('--preview-width', fixed ? `${viewport.value}px` : '100%');
    queueMeasure();
  };
  const renderMode = (announce = true) => {
    const visible = effectiveMode();
    const activeElement = doc.activeElement;
    $('.preview-grid').dataset.mode = visible;
    $$('input[name="design"]').forEach((input) => { input.checked = input.value === visible; });
    panels.forEach((panel) => { panel.hidden = visible !== 'split' && panel.dataset.panel !== visible; });
    const hiddenFocusedFrame = panels.some((panel) => panel.hidden && panel.contains(activeElement));
    if (hiddenFocusedFrame) $(`input[name="design"][value="${visible}"]`)?.focus({ preventScroll: true });
    if (announce) status.textContent = visible === 'split' ? 'Both designs shown at the same viewport setting. Each preview keeps its own local state.' : `${visible === 'retouch' ? 'Retouch UI design' : 'Generic SaaS design'} shown. The other page keeps its tasks and form draft.`;
    sendSettings(); queueMeasure();
  };
  const setTheme = (value, persist = false) => {
    if (!['light', 'dark'].includes(value)) return;
    theme = value; root.dataset.theme = value; themeSelect.value = value;
    $('meta[name="theme-color"]').setAttribute('content', value === 'dark' ? '#171a17' : '#fafaf8');
    if (persist) { try { win.localStorage.setItem('fieldwork.appearance', value); } catch {} }
    sendSettings();
  };
  $$('input[name="design"]').forEach((input) => listen(input, 'change', () => {
    if (!input.checked) return;
    mode = input.value;
    if (mode !== 'split') lastSingle = mode;
    renderMode();
  }));
  listen(wide, 'change', () => {
    // Keep the preferred mode but expose one usable page when two cannot fit.
    if (doc.activeElement?.closest('.split-choice') && !wide.matches) $(`input[name="design"][value="${lastSingle}"]`)?.focus({ preventScroll: true });
    renderMode();
  });
  listen(viewport, 'change', () => { setViewport(); status.textContent = viewport.value === 'fit' ? 'Both previews fit their available space. No scaling is applied.' : `Both preview viewports are ${viewport.value} CSS pixels wide. Scroll inside a preview if needed.`; });
  listen(themeSelect, 'change', () => setTheme(themeSelect.value, true));
  listen(motion, 'change', () => { motionExplicit = true; root.dataset.motion = motion.checked ? 'reduce' : 'system'; sendSettings(); });
  listen(reduced, 'change', () => { if (!motionExplicit) { motion.checked = reduced.matches; root.dataset.motion = motion.checked ? 'reduce' : 'system'; sendSettings(); } });
  listen(win, 'message', (event) => {
    if (event.origin !== win.location.origin || !frames.some((frame) => frame.contentWindow === event.source) || event.data?.type !== 'fieldwork-theme') return;
    setTheme(event.data.theme, true);
  });
  frames.forEach((frame) => listen(frame, 'load', () => { sendSettings(); queueMeasure(); }));
  listen(doc, 'visibilitychange', sendSettings);
  listen(win, 'resize', queueMeasure);
  const resizeObserver = win.ResizeObserver ? new win.ResizeObserver(queueMeasure) : null;
  panels.forEach((panel) => resizeObserver?.observe(panel));
  root.dataset.motion = motion.checked ? 'reduce' : 'system';
  setTheme(theme); setViewport(); renderMode(false);
  const destroy = () => {
    if (destroyed) return;
    destroyed = true;
    cleanups.splice(0).forEach((cleanup) => cleanup());
    resizeObserver?.disconnect();
    if (widthFrame) win.cancelAnimationFrame(widthFrame);
  };
  listen(win, 'pagehide', (event) => { if (!event.persisted) destroy(); });
  return { destroy };
}
if (typeof document !== 'undefined' && document.querySelector('[data-panel]')) initComparison(document);
