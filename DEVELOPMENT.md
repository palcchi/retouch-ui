# Retouch UI authoring contract

Retouch UI is a static ES-module site with no runtime package dependency. Version 3 opens on the guided Playground: twelve composed app studies, nine optional lessons, and a native inspector with Preview, Code, and Design guide capsule tabs. The full library contains 101 examples across ten categories. Existing example and handbook routes remain available.

Use the current catalogue and lesson exports as the authority for counts. Documentation is generated from those sources; do not maintain a separate list of examples by hand.

## Source structure and example metadata

Source modules live in `src/demos/*.js` and export named arrays, including `foundationDemos`, `layoutDemos`, `componentDemos`, `motionDemos`, `stateDemos`, `flowDemos`, `accessibilityDemos`, `qualityDemos`, `workspaceDemos`, `practiceDemos`, and `appWidgetDemos`.

Each example object contains:

- `id`: unique, stable kebab-case identifier.
- `category`: `apps`, `foundations`, `layouts`, `components`, `motion`, `states`, `flows`, `accessibility`, `quality`, or `practice`.
- `title` and `summary`: short English title and one clear sentence.
- `tags`: an array of useful discovery terms.
- `html` and `css`: trusted authored markup and its styles.
- `setup`: the behavior function, which must work when serialized.
- `usage` and `steps`: purpose and exact actions to try.
- `accessibility` and `performance`: implemented behavior, practical limits, and remaining checks.
- `principles`: an array of `{title, body}` objects.
- `sources`: primary documentation URLs.
- Optional `featured`, `related` IDs, `previewHeight`, and `sourceModule`. Set `sourceModule` when the module differs from the category default.
- App-study composition may also use `size`, `rowSpan`, and `columnSpan`. Keep semantic reading order independent of visual spans.

Register arrays in `src/catalog.js` and categories in `src/icons.js`. Preserve stable IDs and existing deep links. The Playground uses `#/playground`, with inspector state such as `#/playground?sample=app-weather&tab=guide`. Established `#/example/<id>` and handbook links remain valid.

## Serialized example contract

Library previews run inside independent iframes. Full HTML exports contain the same markup, styles, setup, shared runtime, and licensed Geist font. Native app studies also run directly in the Playground.

A setup function is serialized with `.toString()`. It MUST NOT close over module variables or imported functions. Put required runtime behavior inside the serialized function or use the provided document helpers. Markup and CSS may be composed by module helpers before export because their resulting strings are included in the document.

The shared iframe runtime provides:

- `$ = selector => document.querySelector(selector)` and `$$ = selector => [...document.querySelectorAll(selector)]`.
- `motionAllowed()`, which returns false when reduced motion is active.
- `scaledDuration(ms)` for the speed and reduced-motion settings.
- `animate(element, keyframes, options)`, a reduced-motion-aware WAAPI wrapper returning an Animation or null. Handle `?.finished` safely.
- `spring({from, to, stiffness, damping, mass, onUpdate, onComplete})`, a physical damped-oscillator RAF animation returning a cancel function. Reduced motion snaps to the result.
- `announce(text)` for a concise polite status.
- `safeStore.get(key, fallback)` and `safeStore.set(key, value)` for guarded JSON localStorage.
- `compact`, the small-preview boolean.

Built-in CSS roles are `--bg`, `--surface`, `--surface-2`, `--ink`, `--muted`, `--line`, `--accent`, `--accent-soft`, `--danger`, and `--radius`. Existing shared classes include `.btn`, `.btn-primary`, `.btn-small`, `.row`, `.stack`, `.panel`, `.muted`, `.eyebrow`, `.tag`, and `.sr-only`.

Use explicit labels and native controls. Only trusted authored markup belongs in HTML strings; insert user text through text properties. Do not use custom `window.alert` or `window.prompt`. Keep compact previews useful at their actual allocated width, with their primary action visible.

## Native app-widget lifecycle

`src/demos/app-widgets.js` exports the twelve studies under category `apps`. Each setup supports `setup(context = {})` and returns a cleanup function.

The host may provide:

- `context.root`: the widget's native DOM root. Scope queries and updates to this root.
- `context.signal`: an AbortSignal that ends the widget lifecycle.
- `context.announce(text)`: the host announcement function.

Without a context, initialize from `document.querySelector('#demo-root')` and the widget's own status region. This fallback is required for the standalone export. Avoid duplicate document IDs across widgets; use scoped relationships or unique IDs for disclosures.

Keep one state model and one owner for timers, media, observers, and listeners. Opening an inspector moves the existing widget DOM between containers. It must not mount a second instance, reset the draft, restart playback, or duplicate the countdown. Reparenting is not disposal. Cleanup must release active work when the host actually destroys the widget, including any work started before an abort.

Emit meaningful transitions as a bubbling event from the widget root:

~~~js
root.dispatchEvent(new CustomEvent('retouch:widget-action', {
  bubbles: true,
  detail: { id: 'app-weather', action: 'unit-change', unit: 'F' }
}));
~~~

Use the actual widget ID and action. Include the relevant state payload. Emit after the result is established: a request to play is not successful playback, and a requested save is not confirmed storage. The music study emits `play` from its media `playing` event.

Stable tutorial actions and targets are:

| Widget | Actions used by the lesson | Target |
|---|---|---|
| `app-connectivity` | `wifi-toggle {enabled}` | `[data-tour="wifi-toggle"]` |
| `app-music` | `play` after real playback begins | `[data-tour="music-play"]` |
| `app-calendar` | `completion-toggle {date, completed}` | `[data-tour="calendar-complete"]` |
| `app-focus` | `focus-start {remaining}` | `[data-tour="focus-start"]` |

Keep the initial lesson state deliberate: Wi-Fi off, the selected calendar day incomplete, audio paused, and Focus ready. Other controls can emit their own documented actions, such as network selection, pause, seek, reset, unit changes, date changes, profile selection, and note saving.

## Lesson and guide content

`src/playground-learning.js` exports `playgroundLessons` and `widgetLessons`. The nine lessons teach Wi-Fi, real audio, Weather inspection, Code, Design guide, return to board, calendar completion, Focus, and Finish.

Each lesson uses:

~~~js
{
  id, title, message, widgetId, targetSelector,
  completion: { type: 'widget' | 'inspector' | 'tab' | 'close', action?, tab? },
  success,
  titleShort?
}
~~~

Keep instructions concise and English. Observe only the matching widget and action. A completed action unlocks Next; it does not advance the lesson automatically. Provide optional Start, Resume, Replay, Skip, and Finish behavior. Reconcile valid saved progress, preserve work when skipping, and keep tutorial reset separate from widget reset.

Every app-study ID has a `widgetLessons` entry with `eyebrow`, `summary`, `anatomy: [{label, detail}]`, `principles: [{title, body}]`, `application: {title, body}`, `accessibility`, `performance`, `challenge: {title, body}`, and `related` example IDs. Explain the actual composition, why it helps, when to use it, and how to adapt it. Related examples must resolve in the catalogue. Scope statements must agree with implementation.

## Presentation, inspection, and focus

All authored copy is English, including metadata, controls, helper text, validation, status, ARIA labels, source notes, and documentation. Preserve a quiet white/zinc library shell. Rich material, imagery, and color belong inside app studies when they support the requested composition.

Ordinary gallery iframes remain directly interactive. Use caption links for their detail pages; never cover controls with a navigation overlay.

In the native Playground, each `.pg-card[data-widget-id]` contains a live `.pg-widget` and a dedicated `[data-inspect-widget]` button. Non-control card space may open the same inspector. Exclude native controls, links, labels, summaries, editable content, explicit interactive descendants, opt-out surfaces, dragging, and text selection. One gesture must not both operate a control and open the inspector.

Use a native dialog with an accessible title, an explicit Close control, Escape, inert background, and focus restoration. Blur is presentation and does not replace modality. Keep the mascot coach inside the active dialog's own accessible subtree while the inspector is open.

The capsule tab IDs are `preview`, `code`, and `guide`, with `[data-inspector-tab]` selectors. Use tablist/tab/tabpanel semantics, a roving tab stop, arrow keys, Home/End, and visible selection. Keep Preview's live widget identity, source parity in Code, and the component-specific explanation in Design guide. Preserve meaningful URL, Back, reload, and return context.

Use view transitions or an appropriate bounded fallback to connect the board and detail. Preserve the correct final state when motion is reduced, interrupted, or unsupported. No task completion, focus move, cleanup, or DOM placement may depend solely on an animation finishing. Avoid auto-running infinite decoration.

## Public assets and standalone downloads

The app studies intentionally use publicly licensed media. `src/playground-assets.js` provides project-local URLs and Phosphor sprite helpers; `assets/playground/` vendors the original or documented derivative files. Read [asset credits](docs/asset-credits.md) and the [manifest](assets/playground/manifest.json) for exact sources, versions, authors, licenses, hashes, and modifications.

Retain required notices in `licenses/`. The guide uses Microsoft Fluent Emoji artwork; icons use Phosphor; Weather uses the credited Simon Joseph photograph; Music uses the original Samplelib melody. These source names identify provenance without implying endorsement. Do not invent a commercial album or artist for the sample audio.

App-study full HTML downloads embed the runtime, Geist, and the licensed Phosphor SVG symbol sprite with its MIT notice. Images and audio use the published library as their asset base and remain linked public assets. Those downloads therefore require network access for the media. Embedding the sprite avoids cross-origin SVG-use restrictions when an HTML file is opened locally. Document the linked-media boundary clearly in the UI and generated references.

For an offline or independently hosted derivative, copy the credited assets, adjust their URLs or embed suitable resources, and retain required license notices. An exported font must retain its accompanying license. Raw HTML/CSS/JavaScript snippets may require the full document's styles or helpers; the Full example is the complete runtime integration.

Use native media state and deliberate loading. No audio starts on page load, inspector open, tab change, or tutorial replay. Handle rejected playback and failed media loads without reporting success. Reserve image dimensions and stop unnecessary animation or polling when inactive.

Local asset loading is allowed. The sample widgets must not silently make provider/account requests or change device settings. Public asset fetching does not imply weather, airline, network, conferencing, sensor, or hardware integration.

## Sample scope and state boundaries

| Study | Scope |
|---|---|
| Connectivity | Local Wi-Fi and sample-network state; no device networking change. |
| Flight | Fixed itinerary and local boarding/progress state; no booking or live flight service. |
| Activity | A labeled sample walk; no sensor reading or physical-activity measurement. |
| Focus | Real elapsed countdown with duration, pause, reset, and completion. |
| Tasks | Local checkboxes with derived count and progress. |
| Meeting | Local joined, microphone, and camera intent; no call, capture, or permission request. |
| Weather | Fixed forecast data, day selection, and derived temperature conversion. |
| Calendar | Local date selection and per-date completion. |
| Music | Real licensed audio playback, pause, seek, mute, and end-of-track. |
| Team | Illustrative profiles and local selection; no live presence claim. |
| Charging | Bounded local charging simulation; no battery reading or hardware control. |
| Notes | Local draft with an honest save outcome and preserved text on storage failure. |

Report persistence only after the actual boundary succeeds. Use “Saved locally” after a successful browser-storage write; preserve the draft and explain session-only retention when storage is unavailable. Derive secondary values from source state so counts, progress, unit conversion, and selected-date details agree.

The existing handbook remains a 43-topic taxonomy with explicit sample mappings and coverage boundaries. Adding app studies does not by itself make every subtechnique, platform API, research method, or named design system implemented.

## Documentation and verification

`scripts/docs.mjs` imports the catalogue, category metadata, lessons, and handbook map. It generates:

- `README.md` with the current Playground, example counts, lesson sequence, and export scope.
- `docs/handbook-coverage.md` with the existing topic mappings and boundaries.
- `skills/retouch-ui/references/examples.md` with current category lists and source/asset contracts.
- `skills/retouch-ui/references/handbook.md` with the complete topic map.

Run `npm run docs` for the project copy. The `--skill-root /absolute/path/to/canonical-skill` option writes the same generated references into the canonical personal skill directory. It also regenerates README and handbook coverage. Preserve the authored experiential-library guidance when generating references, and validate the canonical skill with the official skill-creator workflow before saving it.

Run the relevant existing checks for a changed behavior. Verify native controls do not accidentally inspect, lesson gating follows actual results, repeated inspection preserves one live instance, exports include helpers and working asset URLs, and cleanup stops owned work. Check keyboard/focus, narrow layout, text enlargement, actual image contrast, reduced motion, and representative error recovery. Distinguish verified behavior from untested targets.

See the [Playground design brief](docs/playground-design.md) for the full acceptance checklist. Primary references remain [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [WAI-ARIA patterns](https://www.w3.org/WAI/ARIA/apg/patterns/), and [MDN](https://developer.mozilla.org/).

Agents must write only assigned files. Root owns shell/runtime/style/build/README and integration. Do not commit or deploy from subagents.
