# States and complete flows

## Contents

- [Model the state explicitly](#model-the-state-explicitly)
- [Design useful intermediate and recovery states](#design-useful-intermediate-and-recovery-states)
- [Prevent stale results](#prevent-stale-results)
- [Make progressive disclosure and undo useful](#make-progressive-disclosure-and-undo-useful)
- [Complete common product flows](#complete-common-product-flows)
- [Apply the optional Moneta wallet recipe](#apply-the-optional-moneta-wallet-recipe)

## Model the state explicitly

Represent mutually exclusive states with a single status, not conflicting booleans. Keep independent concerns independent: request status, selected object, filter, and local form values need not share one enormous state machine.

```js
const state = {
  status: 'idle', // idle | loading | success | error
  items: [],
  error: null,
  query: '',
};
function setStatus(status, changes = {}) {
  Object.assign(state, changes, { status });
  render(state);
}
```

Define the behavior before rendering:

| State | User needs | Available next step |
|---|---|---|
| Initial | Understand the task | Start, search, add, or continue |
| Loading | Know work is happening and layout is stable | Wait; cancel when meaningful |
| Success | See the resulting object or change | Continue or return |
| Empty dataset | Understand why there is no content | Create/import the first item |
| No search results | Understand the query matched nothing | Clear or adjust filters |
| Error | Know what failed and whether input was preserved | Correct, retry, or use an alternative |
| Disabled | Understand why an action is unavailable | Satisfy the necessary condition |
| Offline/connection failure | Distinguish local work from server state | Retry while preserving local work |

## Design useful intermediate and recovery states

Reserve the final content's approximate area while loading to reduce disruptive layout movement. Use skeletons for recognizable structure and a concise status for short actions. Avoid implying a precise progress percentage unless the application can measure it.

Keep a submitted button's label understandable while pending. Prevent duplicate submissions in both UI and request logic where needed. A disabled button by itself may not explain the wait; pair it with status text.

Keep the original values after a validation or request error. Describe the problem and recovery in plain language. Avoid blaming the user for network failures. Distinguish permissions, validation, connectivity, and unexpected errors when that distinction changes the next step.

Treat retry as a real state transition. Clear stale errors when a new attempt starts and avoid displaying a previous success beside a failed attempt. Preserve the user's context, selection, and scroll position where useful.

Announce important changes with a concise status region rather than moving focus after every update. Use [W3C Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages) and [Error Identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification) for the relevant accessibility behavior.

## Prevent stale results

Cancel an obsolete request and check that its result still belongs to the latest intent. The following integration sketch assumes `render`, `endpointFor`, and a `state` object from the host application:

```js
let request = null;
let generation = 0;
async function load(query) {
  request?.abort();
  const ownRequest = new AbortController();
  request = ownRequest;
  const ownGeneration = ++generation;
  Object.assign(state, { status: 'loading', error: null, query });
  render(state);
  try {
    const response = await fetch(endpointFor(query), { signal: ownRequest.signal });
    if (!response.ok) throw new Error('The request could not be completed.');
    const items = await response.json();
    if (ownGeneration !== generation) return;
    Object.assign(state, { status: 'success', items });
  } catch (error) {
    if (error.name === 'AbortError' || ownGeneration !== generation) return;
    Object.assign(state, { status: 'error', error: error.message });
  } finally {
    if (ownGeneration === generation) render(state);
  }
}
```

Validate a real response's shape at the application boundary. Do not treat `navigator.onLine` alone as proof that the backend is reachable. Label simulated requests in examples and do not report them as live backend integrations.

## Make progressive disclosure and undo useful

Keep frequent decisions and the next action visible. Reveal advanced settings only after they become relevant. Preserve hidden choices or clearly explain when they are reset; do not silently discard user work when a section collapses.

For a reversible local action, an undo path can be more efficient than repeated confirmations. Store enough context to restore the item in its original position. Keep Undo reachable long enough for the expected task and avoid making it the only way to recover from a consequential irreversible operation.

For optimistic server changes, track the pending operation, roll back on failure, and reconcile the server response. Avoid claiming persistence before it occurs. Resolve overlapping edits with a defined strategy instead of allowing an older response to overwrite newer input.

## Complete common product flows

### Onboarding

Use a small number of meaningful steps. Show progress, allow Back, preserve entered values, validate at the right time, and give the final action a clear result. Make optional steps skippable when possible. Avoid requiring unrelated profile information before a user can achieve the product's value.

### Checkout

Show selected items, quantities, costs, and editable details before confirmation. Preserve choices when the user returns to edit. Distinguish pending, failed, and confirmed outcomes. In a static sample, identify the flow as a simulation and do not collect actual payment credentials.

### Search to detail

Preserve the query, filter, sort, and scroll context when returning from detail. Use a meaningful URL or local route. Make result activation work with keyboard and pointer. Keep empty results and loading distinguishable.

### Settings

Choose immediate save or explicit Save consistently. Show unsaved or pending state when needed, and confirm actual persistence. Make destructive settings visually distinct without turning every setting into a confirmation dialog.

## Apply the optional Moneta wallet recipe

Use this recipe only for a requested wallet/Moneta experience. Keep cards flat, use the coin-orbit mark and Moneta wordmark, and reserve gradients for card identity.

Persist a selected gradient with a stable ID; never generate a new one on each render:

```js
const palettes = [
  ['#253e6d', '#6f91ab'],
  ['#3d6555', '#a4b89b'],
  ['#704f47', '#bea48c'],
];
function createCard(name) {
  return {
    id: crypto.randomUUID(),
    name,
    palette: palettes[Math.floor(Math.random() * palettes.length)],
    stickers: [],
  };
}
function saveCards(cards) {
  try {
    localStorage.setItem('moneta.cards.v1', JSON.stringify(cards));
    return { saved: true };
  } catch {
    return { saved: false, message: 'Changes are available in this session, but could not be saved.' };
  }
}
```

Validate stored JSON and schema before reuse. Preserve known-good state when storage is invalid or unavailable. For larger image data, prefer IndexedDB or the product's existing storage rather than filling localStorage with unbounded data URLs.

For local PNG/JPG stickers:

1. Validate declared type, actual decoding, file size, and image dimensions.
2. Decode and resize oversized images to a practical working resolution.
3. Provide move, resize, remove, reset, and non-drag controls.
4. Store normalized positions so stickers remain proportional across card sizes.
5. Revoke temporary object URLs after use or replacement.
6. Keep placement reversible and persistence feedback truthful.

Use a small placement fold and brief card scale response. Reduced motion should show the final sticker directly. Avoid holograms and persistent 3D tilt unless the user explicitly changes the brief.

Describe background removal precisely. A plain-color mask handles a limited case; general photographic segmentation requires a real segmentation model or service. Do not label a white-background threshold as universal AI background removal. Preserve the original image so the user can undo a removal operation.
