export function motionAllowed() { return document.documentElement.dataset.paused !== 'true' && document.documentElement.dataset.motion !== 'reduce' && !matchMedia('(prefers-reduced-motion: reduce)').matches; }
export function morphSurface(element: HTMLElement, before: DOMRect) {
  if (!motionAllowed() || !element.animate) return null;
  const after = element.getBoundingClientRect();
  const animation = element.animate([{ maxWidth: before.width + 'px', height: before.height + 'px' }, { maxWidth: after.width + 'px', height: after.height + 'px' }], { duration: 360, easing: 'cubic-bezier(.2,.8,.2,1)' });
  animation.finished.catch(() => {}); return animation;
}
