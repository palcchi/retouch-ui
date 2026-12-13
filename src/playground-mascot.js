const escapeAttribute = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
const pipMoods = new Set(['idle','happy','curious','speaking','celebrate','blink']);
const reactionDuration = {idle:0,blink:280,curious:620,happy:820,celebrate:1040,speaking:1320};

/** Pip is original interface markup: a circle and two capsule eyes. */
export function pipMarkup({className='',label='',mood='idle'}={}) {
  const classes = 'pip-face' + (String(className).trim() ? ' ' + String(className).trim() : '');
  const name = String(label ?? '').trim();
  const expression = pipMoods.has(mood) ? mood : 'idle';
  return '<span class="' + escapeAttribute(classes) + '" data-pip-mood="' + expression + '" ' +
    (name ? 'role="img" aria-label="' + escapeAttribute(name) + '"' : 'aria-hidden="true"') +
    '><span class="pip-eye pip-eye-left"></span><span class="pip-eye pip-eye-right"></span></span>';
}

/** React only inside the supplied face/container; content and focus stay put. */
export function reactPip(scope,mood='happy') {
  const target = scope || globalThis.document;
  const view = (target?.ownerDocument || target)?.defaultView;
  if (!target?.dispatchEvent || !view?.CustomEvent) return;
  target.dispatchEvent(new view.CustomEvent('retouch:pip-react',{
    bubbles:true,detail:{mood:pipMoods.has(mood) ? mood : 'happy'}
  }));
}

/**
 * CSS supplies visible-only breathing and blinking. Gaze follows input events;
 * there is no animation-frame or polling loop. One short timer per reacting
 * face restores its original expression independently of animation completion.
 */
export function bindPip(scope,{signal}={}) {
  const root = scope || globalThis.document;
  if (!root?.querySelectorAll || !root?.addEventListener || signal?.aborted) return () => {};
  const document = root.ownerDocument || root;
  const view = document.defaultView;
  if (!view) return () => {};
  const controller = new view.AbortController();
  const motion = view.matchMedia?.('(prefers-reduced-motion: reduce)');
  const states = new Map();
  let disposed = false,bridgedEditing = false;
  const faces = () => {
    const found = [...root.querySelectorAll('.pip-face')];
    if (root.matches?.('.pip-face')) found.unshift(root);
    return found;
  };
  const clearGaze = face => {
    face.style.removeProperty('--pip-look-x');
    face.style.removeProperty('--pip-look-y');
  };
  const allowed = face => !disposed && document.visibilityState !== 'hidden' &&
    !motion?.matches && !face.closest('[data-motion="reduce"], [hidden], [inert], dialog:not([open])');
  const clearReaction = face => {
    const state = states.get(face);
    if (state?.timer) view.clearTimeout(state.timer);
    if (state) { state.timer = 0; state.pendingMood = ''; }
    delete face.dataset.pipReaction;
    delete face.dataset.pipBeat;
  };
  const syncFace = face => {
    const state = states.get(face);
    if (!state) return;
    const canAnimate = allowed(face);
    const active = canAnimate && state.intersecting;
    if (active && face.dataset.pipActive !== 'true' && !state.timer) clearReaction(face);
    face.dataset.pipActive = String(active);
    if (!active) {
      const pendingMood = canAnimate && !state.observed ? state.pendingMood : '';
      clearGaze(face); clearReaction(face);
      state.pendingMood = pendingMood;
    }
  };
  const intersection = view.IntersectionObserver ? new view.IntersectionObserver(entries => {
    if (disposed) return;
    for (const entry of entries) {
      const state = states.get(entry.target);
      if (state) {
        const pendingMood = state.pendingMood;
        state.observed = true;
        state.intersecting = entry.isIntersecting;
        syncFace(entry.target);
        if (pendingMood && entry.isIntersecting && allowed(entry.target)) react(entry.target,pendingMood);
      }
    }
  },{threshold:0}) : null;
  const register = face => {
    if (!states.has(face)) {
      states.set(face,{timer:0,beat:false,intersecting:!intersection,observed:!intersection,pendingMood:''});
      intersection?.observe(face);
      syncFace(face);
    }
    return states.get(face);
  };
  const release = face => {
    clearReaction(face); clearGaze(face);
    delete face.dataset.pipActive;
    intersection?.unobserve(face);
    states.delete(face);
  };
  const refresh = () => {
    if (disposed) return;
    const current = faces(),present = new Set(current);
    for (const face of states.keys()) if (!present.has(face)) release(face);
    for (const face of current) { register(face); syncFace(face); }
  };
  const resetGaze = () => { for (const face of states.keys()) clearGaze(face); };
  const react = (face,mood) => {
    const state = register(face);
    clearReaction(face);
    if (!pipMoods.has(mood) || mood === 'idle') return;
    // A static expression still acknowledges the action with reduced motion.
    // No delayed work is created while motion is reduced or the face is hidden.
    if (!allowed(face) || !state.intersecting) {
      if (motion?.matches || face.closest('[data-motion="reduce"]')) face.dataset.pipReaction = mood;
      else if (allowed(face) && !state.observed) state.pendingMood = mood;
      return;
    }
    state.beat = !state.beat;
    face.dataset.pipBeat = state.beat ? 'a' : 'b';
    face.dataset.pipReaction = mood;
    state.timer = view.setTimeout(() => { state.timer=0; clearReaction(face); },reactionDuration[mood]);
  };
  const reaction = event => {
    const target = event.target;
    if (!target?.querySelectorAll || disposed) return;
    const requested = event.detail?.mood;
    const mood = pipMoods.has(requested) ? requested : 'happy';
    const current = target.matches?.('.pip-face') ? [target] : [...target.querySelectorAll('.pip-face')];
    for (const face of current) if (root.contains(face) || root === face) react(face,mood);
  };
  const follow = event => {
    if (disposed) return;
    const editing = document.activeElement?.matches?.('textarea,select,[contenteditable]:not([contenteditable="false"]),input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]):not([type="file"])');
    if ((event.pointerType && event.pointerType !== 'mouse') || motion?.matches || document.visibilityState === 'hidden' || editing || bridgedEditing) { resetGaze(); return; }
    const current = faces(),present = new Set(current);
    for (const face of states.keys()) if (!present.has(face)) release(face);
    // Read every face before writing styles, keeping geometry reads together.
    const positions = current.map(face => ({face,rect:face.getBoundingClientRect()}));
    for (const {face,rect} of positions) {
      const state = register(face);
      if (!rect.width || !rect.height || !allowed(face) || !state.intersecting) { clearGaze(face); continue; }
      const dx = event.clientX - rect.left - rect.width / 2;
      const dy = event.clientY - rect.top - rect.height / 2;
      const distance = Math.hypot(dx,dy);
      const limit = Math.min(3.6,Math.min(rect.width,rect.height) * .06);
      const scale = distance ? Math.min(1,limit / distance) : 0;
      const x = (dx * scale).toFixed(2) + 'px';
      const y = (dy * scale).toFixed(2) + 'px';
      if (face.style.getPropertyValue('--pip-look-x') !== x) face.style.setProperty('--pip-look-x',x);
      if (face.style.getPropertyValue('--pip-look-y') !== y) face.style.setProperty('--pip-look-y',y);
    }
  };
  const faceFromControl = target => target?.closest?.('.pip-face') ||
    target?.closest?.('button, [data-pip-control]')?.querySelector('.pip-face');
  const engage = event => {
    const face = faceFromControl(event.target);
    if (!face || !root.contains(face)) return;
    // Crossing between children of the same control is not a new greeting.
    if (event.type === 'pointerover' && event.relatedTarget &&
        (face.contains(event.relatedTarget) || face.closest('button')?.contains(event.relatedTarget))) return;
    react(face,event.type === 'click' ? 'happy' : 'curious');
  };
  const leave = event => {
    if (!event.relatedTarget?.nodeType || !root.contains(event.relatedTarget)) resetGaze();
  };
  const preferenceChanged = () => refresh();
  root.addEventListener('pointermove',follow,{passive:true,signal:controller.signal});
  root.addEventListener('retouch:pip-pointer',event=>{
    const detail=event.detail;
    if(detail?.pointerType!=='mouse'||!Number.isFinite(detail.clientX)||!Number.isFinite(detail.clientY))return;
    if(typeof detail.editing==='boolean')bridgedEditing=detail.editing;
    follow(detail);
  },{capture:true,signal:controller.signal});
  root.addEventListener('retouch:pip-editing',event=>{if(typeof event.detail?.editing==='boolean'){bridgedEditing=event.detail.editing;if(bridgedEditing)resetGaze();}},{capture:true,signal:controller.signal});
  root.addEventListener('pointerout',leave,{passive:true,signal:controller.signal});
  root.addEventListener('pointercancel',resetGaze,{passive:true,signal:controller.signal});
  root.addEventListener('pointerover',engage,{passive:true,signal:controller.signal});
  root.addEventListener('focusin',event=>{if(event.target?.tagName!=='IFRAME')bridgedEditing=false;engage(event);},{signal:controller.signal});
  root.addEventListener('click',engage,{signal:controller.signal});
  root.addEventListener('retouch:pip-react',reaction,{signal:controller.signal});
  document.addEventListener('visibilitychange',refresh,{signal:controller.signal});
  if (motion?.addEventListener) motion.addEventListener('change',preferenceChanged);
  else motion?.addListener?.(preferenceChanged);
  const mutations = view.MutationObserver ? new view.MutationObserver(refresh) : null;
  mutations?.observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['data-motion','hidden','inert','open']});
  refresh();

  function cleanup() {
    if (disposed) return;
    disposed = true;
    controller.abort();
    mutations?.disconnect();
    intersection?.disconnect();
    if (motion?.removeEventListener) motion.removeEventListener('change',preferenceChanged);
    else motion?.removeListener?.(preferenceChanged);
    signal?.removeEventListener('abort',cleanup);
    for (const face of [...states.keys()]) release(face);
  }
  signal?.addEventListener('abort',cleanup,{once:true});
  return cleanup;
}
