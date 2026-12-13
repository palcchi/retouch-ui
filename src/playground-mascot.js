const escapeAttribute = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));

/** Pip is original interface markup: a circle and two capsule eyes. */
export function pipMarkup({className='',label='',mood='idle'}={}) {
  const classes = 'pip-face' + (String(className).trim() ? ' ' + String(className).trim() : '');
  const name = String(label ?? '').trim();
  const expression = ['idle','happy','curious'].includes(mood) ? mood : 'idle';
  return '<span class="' + escapeAttribute(classes) + '" data-pip-mood="' + expression + '" ' +
    (name ? 'role="img" aria-label="' + escapeAttribute(name) + '"' : 'aria-hidden="true"') +
    '><span class="pip-eye pip-eye-left"></span><span class="pip-eye pip-eye-right"></span></span>';
}

/**
 * Bind once to the document or a stable container. Resolve faces on pointer
 * events so replaced tour markup works without observers or animation loops.
 */
export function bindPip(scope,{signal}={}) {
  const root = scope || globalThis.document;
  if (!root?.querySelectorAll || !root?.addEventListener || signal?.aborted) return () => {};
  const document = root.ownerDocument || root;
  const view = document.defaultView;
  if (!view) return () => {};
  const controller = new view.AbortController();
  const motion = view.matchMedia?.('(prefers-reduced-motion: reduce)');
  const tracked = new Set();
  let disposed = false;
  const faces = () => {
    const found = [...root.querySelectorAll('.pip-face')];
    if (root.matches?.('.pip-face')) found.unshift(root);
    return found;
  };
  const clearFace = face => {
    face.style.removeProperty('--pip-look-x');
    face.style.removeProperty('--pip-look-y');
  };
  const reset = () => {
    for (const face of new Set([...tracked,...faces()])) clearFace(face);
    tracked.clear();
  };
  const follow = event => {
    if (disposed || event.pointerType === 'touch') return;
    if (motion?.matches) { reset(); return; }
    const current = faces();
    const present = new Set(current);
    for (const face of tracked) if (!present.has(face)) { clearFace(face); tracked.delete(face); }
    // Read every face before writing styles, keeping geometry reads together.
    const positions = current.map(face => ({face,rect:face.getBoundingClientRect()}));
    for (const {face,rect} of positions) {
      if (!rect.width || !rect.height || face.closest('[data-motion="reduce"]')) { clearFace(face); continue; }
      const dx = event.clientX - rect.left - rect.width / 2;
      const dy = event.clientY - rect.top - rect.height / 2;
      const distance = Math.hypot(dx,dy);
      const limit = Math.min(3.6,Math.min(rect.width,rect.height) * .06);
      const scale = distance ? Math.min(1,limit / distance) : 0;
      const x = (dx * scale).toFixed(2) + 'px';
      const y = (dy * scale).toFixed(2) + 'px';
      if (face.style.getPropertyValue('--pip-look-x') !== x) face.style.setProperty('--pip-look-x',x);
      if (face.style.getPropertyValue('--pip-look-y') !== y) face.style.setProperty('--pip-look-y',y);
      tracked.add(face);
    }
  };
  const leave = event => { if (!event.relatedTarget?.nodeType || !root.contains(event.relatedTarget)) reset(); };
  const preferenceChanged = () => { if (motion.matches) reset(); };
  root.addEventListener('pointermove',follow,{passive:true,signal:controller.signal});
  root.addEventListener('pointerout',leave,{passive:true,signal:controller.signal});
  root.addEventListener('pointercancel',reset,{passive:true,signal:controller.signal});
  if (motion?.addEventListener) motion.addEventListener('change',preferenceChanged);
  else motion?.addListener?.(preferenceChanged);

  function cleanup() {
    if (disposed) return;
    disposed = true;
    controller.abort();
    if (motion?.removeEventListener) motion.removeEventListener('change',preferenceChanged);
    else motion?.removeListener?.(preferenceChanged);
    signal?.removeEventListener('abort',cleanup);
    reset();
  }
  signal?.addEventListener('abort',cleanup,{once:true});
  return cleanup;
}
