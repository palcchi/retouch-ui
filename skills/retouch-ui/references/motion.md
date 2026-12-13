# Motion and interaction

## Contents

- [Choose purpose and mechanism](#choose-purpose-and-mechanism)
- [Set timing intentionally](#set-timing-intentionally)
- [Use actual springs](#use-actual-springs)
- [Preserve continuity](#preserve-continuity)
- [Design gestures and microfeedback](#design-gestures-and-microfeedback)
- [Respect reduced motion](#respect-reduced-motion)
- [Manage lifecycle and performance](#manage-lifecycle-and-performance)

## Choose purpose and mechanism

Name the user benefit before adding movement. Use motion to acknowledge input, connect an object to its details, explain hierarchy, or show a transition between states. Leave ordinary reading surfaces still.

| Need | Mechanism | Important boundary |
|---|---|---|
| Hover, press, simple reveal | CSS transition | Name explicit properties; keep focus equally clear |
| Replayable sequence | Web Animations API | Cancel replaced animations and handle rejected finished promises |
| Drag response or interruptible settling | Physical spring | Preserve current value/velocity when retargeting |
| List/grid or thumbnail/detail continuity | FLIP or View Transition API | Preserve identity; keep instant fallback |
| Compatible shape transformation | SVG geometry or CSS shape/radius interpolation | Keep start/end representations compatible |
| Page transition | Router lifecycle or View Transition API | Preserve URL, focus, history, and scroll behavior |

Avoid using a large animation library solely for a button press. Prefer an existing library when it already provides reliable layout projection, gesture behavior, or interruption handling. Check its current official documentation before depending on an API.

## Set timing intentionally

Use these as initial product defaults, then tune against distance and context:

| Interaction | Starting duration |
|---|---|
| Tiny press or state feedback | 100–160 ms |
| Small component transition | 160–240 ms |
| Disclosure or overlay entry | 200–320 ms |
| Shared element or page relationship | 280–450 ms |
| Stagger interval | 30–60 ms, with bounded total delay |

Treat these as design choices, not WCAG requirements. Keep exit transitions quick enough that dismissal feels immediate. Avoid chaining delays across many items. For repeated lists, animate a short visible group or the container rather than making the last item wait seconds.

```css
.action {
  transition: transform 120ms ease-out, background-color 160ms ease-out;
}
.action:active { transform: scale(.98); }
.action:focus-visible { outline: 3px solid var(--color-focus); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) {
  .action { transition: none; }
  .action:active { transform: none; }
}
```

## Use actual springs

Model a spring as acceleration from displacement and damping: `a = (-k * (x - target) - c * velocity) / mass`. A cubic-bezier curve can approximate a particular feel, but it does not provide a continuously retargetable physical spring.

Use the bundled helper for modest UI parameters. Start near stiffness 260, damping 24, mass 1; offer sensible bounded controls such as stiffness 80–500, damping 8–50, and mass 0.5–2. Keep an explicit settling limit. Extremely stiff systems or tiny masses need a different solver or adaptive numerical limits.

```js
import { spring } from './motion.js';
let cancel = () => {};
let current = 0;
let velocity = 0;
function moveTo(target) {
  cancel();
  cancel = spring({
    from: current,
    to: target,
    velocity,
    onUpdate(value, nextVelocity) {
      current = value;
      velocity = nextVelocity;
      marker.style.transform = `translateX(${value}px)`;
    },
  });
}
// Call cancel() when the component is removed.
```

Keep animation state separate from business state. A completed save should remain completed even if its confirmation spring is interrupted.

## Preserve continuity

For a shared-element transition, retain the same logical object and a stable key or transition name. Show its origin and destination clearly. Keep unrelated content from moving excessively.

For a framework-agnostic view transition:

```js
import { transitionView } from './motion.js';
async function showDetail(id) {
  await transitionView(() => renderDetail(id));
  document.querySelector('#detail-title')?.focus({ preventScroll: true });
}
```

The caller must implement `renderDetail`, URL/history changes, and focus strategy. Give the target heading `tabindex="-1"` if it is intentionally focused. Do not move focus on every minor visual update.

For live iframe specimens, keep the frame attached to the same parent while promoting its existing dialog into a modal. Reparenting a frame can replace its browsing context even when the element identity appears unchanged; saving a draft back into a new frame is not equivalent to retaining its timer, media, focus, and listeners. Change size and presentation in place, and reload only on an explicit reset.

For FLIP, measure old and new geometry once, calculate an inverse transform, then animate toward the final geometry. Batch layout reads before writes. Avoid continuously measuring every item each frame.

When morphing SVG paths, use compatible path structures or a deliberate morph implementation. When only border radius and dimensions change, describe it as that transformation; avoid overstating the mechanism. Keep a static endpoint available when motion is reduced.

Use the [MDN View Transition API reference](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) for current feature behavior and capability checks.

## Design gestures and microfeedback

Use pointer events with appropriate pointer capture for a drag. Preserve ordinary page scrolling; apply restrictive `touch-action` only to the necessary drag surface. Let Escape cancel a drag when practical. Make committed position and temporary pointer position separate values. Release pointer capture deliberately and restore committed state on cancellation. Clear any drag-click suppression on pointercancel and Escape so the next keyboard or assistive activation is not swallowed. After reordering DOM nodes, preserve focus on the moved control; after advancing a focused card, move focus to the new active card without taking it from a separate Next button. Preserve pinch zoom on gesture surfaces when the interaction allows it.

Provide Move up/Move down or destination buttons alongside reordering. Provide precise numeric controls when location/size matters. Keyboard equivalence and a non-drag single-pointer alternative address different needs; implement both. See [WCAG Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements).

Tie feedback to reality. Show “Copied” after clipboard success and provide a recoverable message after denial. A favorite animation should accompany a real selected state, ideally reflected with `aria-pressed`. A loading spinner should correspond to actual pending work or clearly labeled simulation.

For sticker placement, keep the image's final position and dimensions stable, animate a small peel/fold cue, and briefly scale the underlying card. Keep this local and short; do not make the entire wallet rotate in 3D unless requested.

## Respect reduced motion

Read `prefers-reduced-motion` and offer an additional user control if appropriate. A gallery can demonstrate different motion modes, but clearly scope any override. Do not silently override a system preference in the production interface.

Replace large translation, zoom, parallax, spinning, and long stagger sequences with an immediate update or short opacity change. Preserve feedback and meaningful state distinctions. Check JS/WAAPI springs as well as CSS.

Use a live media-query listener or read the current preference during active animation. When motion reduction becomes active, settle at the intended state. Do not wait for `transitionend`/`animationend` when the animation may be omitted.

The bundled `animateElement` resolves cancellation without an unhandled rejection and releases the completed animation. Its final keyframe must explicitly define the final values to retain. A product-local motion-toggle change should cancel/snap an already-running WAAPI animation; the helper automatically observes system media-query changes.

Reference: [MDN prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion).

## Manage lifecycle and performance

Animate `transform` and `opacity` for common movement. Inspect rendering cost before animating dimensions, filters, large shadows, blur, or paint-heavy SVG. Use `will-change` only after evidence of a useful optimization; excessive layers can consume resources.

Stop offscreen decorative motion and pause work when a view is not active. Tear down listeners, observers, timers, pointer capture, and RAF callbacks. In React, return cleanup from the relevant effect; in other frameworks, use their equivalent unmount hook. Avoid initiating animation side effects during render.

Check interrupted entry/exit, rapid repeated input, unmount during animation, background-tab resumption, and reduced-motion activation. Consult [web.dev animation performance guidance](https://web.dev/articles/animations-guide) and measure the actual target interface.
