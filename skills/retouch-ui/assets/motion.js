/** Small dependency-free motion helpers. Import as an ES module. */
export function prefersReducedMotion() {
  const chosen = globalThis.document?.documentElement?.dataset?.motion;
  return chosen === 'reduced' ||
    Boolean(globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

function applyLastFrame(element, keyframes) {
  const frame = Array.isArray(keyframes) ? keyframes.at(-1) : keyframes;
  for (const [property, value] of Object.entries(frame || {})) {
    if (['offset', 'easing', 'composite', 'computedOffset'].includes(property)) continue;
    const finalValue = Array.isArray(value) ? value.at(-1) : value;
    if (finalValue == null) continue;
    if (property.startsWith('--')) element.style.setProperty(property, String(finalValue));
    else element.style[property] = String(finalValue);
  }
}

/**
 * Animate explicit start/end keyframes. Returns { finished, cancel, animation }.
 * finished resolves to { status: 'finished' | 'cancelled' }; cancellation is not an error.
 * After completion, persist the final frame and release the animation object.
 */
export function animateElement(element, keyframes, options = {}) {
  if (!element?.style) throw new TypeError('animateElement requires a styled element.');
  let animation = null;
  let settled = false;
  let resolveFinished;
  let preference;
  const finished = new Promise(resolve => { resolveFinished = resolve; });
  function settle(status) {
    if (settled) return;
    settled = true;
    if (status === 'finished') applyLastFrame(element, keyframes);
    preference?.removeEventListener?.('change', onPreference);
    animation?.cancel();
    resolveFinished({ status });
  }
  function onPreference(event) {
    if (event.matches) settle('finished');
  }
  if (prefersReducedMotion() || typeof element.animate !== 'function') {
    settle('finished');
  } else {
    try {
      animation = element.animate(keyframes, {
        duration: 220,
        easing: 'cubic-bezier(.2,.8,.2,1)',
        fill: 'both',
        ...options,
      });
      animation.finished.then(() => settle('finished'), () => settle('cancelled'));
      preference = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
      preference?.addEventListener?.('change', onPreference);
    } catch (error) {
      settle('cancelled');
      throw error;
    }
  }
  return { finished, animation, cancel: () => settle('cancelled') };
}

/**
 * Numerically integrate a damped spring. Units are arbitrary but consistent.
 * Return a cancel function; call it on unmount or before replacing this animation.
 * Pass the latest value/velocity when retargeting to preserve continuity.
 */
export function spring({
  from = 0, to = 1, velocity = 0, stiffness = 260, damping = 24, mass = 1,
  positionTolerance = .001, velocityTolerance = .01, maxDuration = 5000,
  onUpdate, onComplete = () => {}, reduce = prefersReducedMotion,
} = {}) {
  const finite = [from, to, velocity, stiffness, damping, mass,
    positionTolerance, velocityTolerance, maxDuration].every(Number.isFinite);
  if (!finite || stiffness <= 0 || damping < 0 || mass <= 0 ||
      positionTolerance <= 0 || velocityTolerance <= 0 || maxDuration <= 0 ||
      typeof onUpdate !== 'function' || typeof reduce !== 'function') {
    throw new TypeError('Supply finite spring parameters, positive limits, and an onUpdate callback.');
  }
  let x = from;
  let v = velocity;
  let frame = 0;
  let cancelled = false;
  let started;
  let previous;
  function finish() {
    if (cancelled) return;
    cancelled = true;
    onUpdate(to, 0);
    onComplete();
  }
  if (reduce()) {
    finish();
    return () => {};
  }
  function tick(now) {
    if (cancelled) return;
    if (started === undefined) started = now;
    if (previous === undefined) previous = now;
    if (reduce() || now - started >= maxDuration) { finish(); return; }
    // Bound long background-tab gaps; subdivide for stable, repeatable integration.
    let remaining = Math.min((now - previous) / 1000, .064);
    previous = now;
    while (remaining > 0) {
      const dt = Math.min(remaining, 1 / 240);
      const acceleration = (-stiffness * (x - to) - damping * v) / mass;
      v += acceleration * dt;
      x += v * dt;
      remaining -= dt;
    }
    onUpdate(x, v);
    if (Math.abs(x - to) <= positionTolerance && Math.abs(v) <= velocityTolerance) {
      finish();
    } else {
      frame = requestAnimationFrame(tick);
    }
  }
  onUpdate(x, v);
  frame = requestAnimationFrame(tick);
  return () => {
    cancelled = true;
    cancelAnimationFrame(frame);
  };
}

/** Preserve the content update even when the visual transition is unsupported. */
export async function transitionView(update) {
  if (typeof update !== 'function') throw new TypeError('Pass a content update function.');
  if (prefersReducedMotion() || !globalThis.document?.startViewTransition) {
    await update();
    return;
  }
  const transition = document.startViewTransition(update);
  // Attach visual-effect rejection handlers before waiting for application work.
  const finished = transition.finished.catch(() => {});
  transition.ready?.catch(() => {});
  // A failing update is a real application error and must remain visible to the caller.
  await transition.updateCallbackDone;
  // A skipped visual effect must not block a successfully updated interface.
  await finished;
}
