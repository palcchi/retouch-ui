/** Same-origin preview transport only. It never reads or sends input values. */
export function connectPreviewBridge(applyTheme: (theme: 'light' | 'dark') => void) {
  if (window.parent === window) return () => {};
  const controller = new AbortController(), signal = controller.signal;
  let lastHostTheme: 'light' | 'dark' | undefined;
  let pointerFrame = 0, focusTimer: ReturnType<typeof setTimeout> | undefined;
  let latest: { x: number; y: number; buttons: number } | undefined;
  const post = (message: object) => parent.postMessage(message, location.origin);
  const editing = () => !!document.activeElement?.matches('textarea,[contenteditable]:not([contenteditable="false"]),input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]):not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="file"])');
  const focus = () => post({ type: 'retouch-editor-focus', editing: editing() });
  addEventListener('message', event => {
    if (event.source !== parent || event.origin !== location.origin || event.data?.type !== 'retouch-settings') return;
    document.body.dataset.embedded = 'true';
    const { theme, motion, paused, surface } = event.data;
    if (surface === 'transparent' || surface === 'default') document.documentElement.dataset.surface = surface;
    if ((theme === 'dark' || theme === 'light') && theme !== lastHostTheme) { lastHostTheme = theme; applyTheme(theme); }
    if (motion === 'system' || motion === 'reduce') document.documentElement.dataset.motion = motion;
    if (typeof paused === 'boolean') document.documentElement.dataset.paused = String(paused);
    if (motion === 'reduce' || paused === true) document.getAnimations?.().forEach(animation => animation.cancel());
  }, { signal });
  addEventListener('focusin', focus, { signal });
  addEventListener('focusout', () => { clearTimeout(focusTimer); focusTimer = setTimeout(focus, 0); }, { signal });
  addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || document.documentElement.dataset.paused === 'true') return;
    latest = { x: event.clientX, y: event.clientY, buttons: event.buttons };
    if (!pointerFrame) pointerFrame = requestAnimationFrame(() => { pointerFrame = 0; post({ type: 'retouch-preview-pointer', ...latest, pointerType: 'mouse', editing: editing() }); });
  }, { signal, passive: true });
  const action = () => post({ type: 'retouch-preview-action' });
  addEventListener('click', action, { signal }); addEventListener('change', action, { signal });
  addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.defaultPrevented) return;
    let modal = false; try { modal = !!document.querySelector('dialog:modal'); } catch { modal = !!document.querySelector('dialog[open][aria-modal="true"]'); }
    if (modal) return;
    event.preventDefault(); post({ type: 'retouch-preview-escape' });
  }, { signal });
  post({ type: 'retouch-preview-ready' });
  return () => { controller.abort(); cancelAnimationFrame(pointerFrame); clearTimeout(focusTimer); };
}
