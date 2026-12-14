# Retouch UI authoring contract

Retouch UI has a vanilla ES-module shell and original catalog. Five separate web starters publish their compiled framework runtimes; four native starters provide native source and platform setup. The term native study below refers to the Playground’s in-page DOM studies, not a SwiftUI, Flutter, Compose, or React Native executable. The Playground opens on all twelve app widgets, each with three named compositions. All twelve widgets retain their deep links. A second collection contains ten UI-pattern studies and nine optional lessons with Pip. A shared view keeps the live widget over a blurred board, with floating Preview, Code, and Design guide navigation. Pip uses animated expressions and optional floating chat bubbles. The Library opens at the site root and displays the full 112-example collection across eleven categories. The two later spatial studies retain direct links, bookmarks, and standalone exports. Widget versions belong to their existing examples. Existing example and handbook routes remain available.

Use the current catalogue and lesson exports as the authority for counts. Documentation is generated from those sources; do not maintain a separate list of examples by hand.

## Source structure and example metadata

Source modules live in `src/demos/*.js` and export named arrays, including `foundationDemos`, `layoutDemos`, `componentDemos`, `motionDemos`, `stateDemos`, `flowDemos`, `accessibilityDemos`, `qualityDemos`, `workspaceDemos`, `practiceDemos`, `appWidgetDemos`, and `interactionDemos`.

Each example object contains:

- `id`: unique, stable kebab-case identifier.
- `category`: `studies`, `apps`, `foundations`, `layouts`, `components`, `motion`, `states`, `flows`, `accessibility`, `quality`, or `practice`.
- `title` and `summary`: short English title and one clear sentence.
- `tags`: an array of useful discovery terms.
- `html` and `css`: trusted authored markup and its styles.
- `setup`: the behavior function, which must work when serialized.
- `usage` and `steps`: purpose and exact actions to try.
- `accessibility` and `performance`: implemented behavior, practical limits, and remaining checks.
- `principles`: an array of `{title, body}` objects.
- `sources`: primary documentation URLs.
- Optional `featured`, `related` IDs, `cardHeight`, `previewHeight`, and `sourceModule`. Set `sourceModule` when the module differs from the category default.
- Native-study composition may also use `size`, `rowSpan`, and `columnSpan`. Keep semantic reading order independent of visual spans.
- App widgets expose `variants: [{id, label, description}]`. Derive composition counts and version documentation from this array; do not count versions as additional examples.

Register arrays in `src/catalog.js` and categories in `src/icons.js`. Preserve stable IDs and existing deep links. `#/playground` defaults to App widgets; `?collection=apps` selects it explicitly, and `?collection=studies` selects UI studies. Shared-view links such as `#/playground?sample=study-glass&tab=guide` or `#/playground?sample=app-weather` select the matching collection automatically. Closing returns to that collection. Established `#/example/<id>` and handbook links remain valid.

## Serialized example contract

Library previews run inside independent iframes. Full HTML exports contain the same markup, styles, setup, shared runtime, and licensed Geist font. All ten pattern studies and twelve app widgets also run directly in the Playground. App-widget exports contain their complete version controls and begin from the initial example state.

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

## Whole-library inspection

`src/library-inspector.js` applies the same floating Preview / Get component / Design guide flow to every category. Each catalogue iframe is mounted inside an open **nonmodal** dialog from the start. Preview height follows the specimen's measured content; the inspector body provides page-level scrolling on small viewports. The gallery observer loads visible cards and pauses frames once they leave the viewport. Inspect initializes an empty frame after promotion. A ready message confirms setup so the stage can replace its loading state. A timed fallback exposes Retry if setup stalls. The tint fades on a separate layer while the surrounding catalog surfaces blur independently. The live iframe and its ancestors stay free of filters. Opening leaves the live iframe untransformed. Embedded documents use a transparent canvas, while the original component surfaces and standalone page themes remain available. Inspect closes and immediately promotes that same dialog with `showModal()`. The iframe and its ancestors are never reparented: moving an iframe between containers can reload its browsing context and discard edits. The native Playground separately moves ordinary scoped DOM nodes, which has a different lifecycle contract.

Use `cardHeight` and `previewHeight` as initial sizing hints. The runtime observes `#demo-root` and reports `retouch-preview-resize` with height, viewport width, and compact mode. The host accepts finite bounded heights only from the current mounted iframe, at its current width and mode; delayed measurements from a previous layout are ignored. It clamps gallery stages between category minimums and 1600px, and inspected content between 240px and 2400px. Extreme content can still scroll. Keep specimen sizing intrinsic: a root based on the iframe's `100vh` can cause a resize feedback loop. Never conceal a form action, error, result, search option, or recovery path to make a thumbnail fit. `retouch-settings` can change `compact` and `surface` without rerunning setup. Use `surface: 'transparent'` for the blurred inspector stage while retaining readable component surfaces. Use `shortTitle || title` consistently for the gallery and inspector heading.

A catalog-origin inspector uses a tagged history entry, so Close follows Back instead of adding a second catalog entry. Direct example links build the relevant category and clear incompatible restored search filters. Get component shows the same standalone document for Show code, Copy component, and Download HTML. CSS and JavaScript live inside that document. For demos with a published framework implementation, the Implementation menu reads the package manifest and exposes its actual files and ZIP. Supported stacks provides integration guidance. Get component/Guide changes replace the current URL. Focus returns to the actual opening link, and switching away from a focused preview or Pip bubble moves focus to the visible tab. Clipboard fallback must be inserted inside the active native dialog because content outside it is inert.

`src/ui-select.js` enhances the host width/speed settings while retaining the native select's value and change events. `custom-select` and `combobox-filter` are complete discoverable examples. Use named triggers, selected/disabled option state, keyboard movement, Enter/Space, Home/End, typeahead, Escape cancellation, Tab behavior, outside dismissal, and a bounded popup. A custom visual requires the complete interaction contract; use a native control when that contract is unnecessary.

The shared runtime pauses CSS, tracked WAAPI work, and physical springs offscreen. It dispatches `retouch-visibility` with `{paused}` for example-owned work. A paused spring keeps its position and velocity without scheduling idle animation frames; it resumes from that state and settles exactly once under reduced motion. Preview speed retimes active WAAPI animations and springs. Document visibility and inspector visibility both govern playback. Timers, observers, downloads, and example-owned work still require explicit cleanup.

The runtime's pointer/focus bridge sends pointer coordinates, mouse buttons, and a boolean interaction-protection state only. It never sends input values. The host accepts a message only when `event.source` is the current content window of a known mounted `iframe[data-demo]`, validates coordinates, and forwards a scoped `retouch:pip-pointer` or `retouch:pip-editing` event. It adds the verified iframe reference locally, never through postMessage. Text editing, focused range/color/file inputs, and visible menus, listboxes, popovers, or dialogs protect the interaction. An authored inline action panel can opt into the same protection with `data-pip-protect` without changing its semantics. The viewport helper follows same-origin iframe focus and translates field bounds without replacing focus, selection, draft content, or browser zoom.

## Pointer-following Pip

`src/playground-follow.js` gives a minimized Pip an optional, persisted Follow cursor setting on fine-pointer desktops. A near-critical spring keeps the avatar beside the cursor and within the viewport. The loop ends at rest. Approaching the avatar freezes its hit target; while moving it cannot steal page clicks. Open tips, keyboard focus, protected interactions, touch/coarse devices, zoom, reduced motion, background pages, and unrelated modal dialogs keep it docked. Docking chooses a clear corner outside active controls and protected frames, temporarily hiding the avatar if no clear position exists. Disconnected, hidden, offscreen, and inactive inspector frames do not leave stale blockers. Nonmodal library cards must not be mistaken for a blocking modal.

`mountPipCompanion().setDialog(nextDialog)` transfers the same companion to the active native dialog without losing user dismissal or context. Moving the mascot is safe; moving a preview iframe is not. Scoped pointer/focus bridges allow desktop response over embedded examples without collecting any field content. Authored tips describe how to try an interaction; generic clicks never claim task completion.

## Native study lifecycle

`src/demos/interaction-studies.js` exports `interactionDemos`: ten native patterns under category `studies`. The twelve examples in `src/demos/app-widgets.js` remain under category `apps`. Both use `setup(context = {})` and return a cleanup function. All 22 native instances stay mounted when changing Playground collections; inactive collections must not expose their controls to keyboard or accessibility navigation.

The host may provide:

- `context.root`: the study's native DOM root. Scope queries and updates to this root.
- `context.signal`: an AbortSignal that ends the study lifecycle.
- `context.announce(text)`: the host announcement function.

Without a context, initialize from `document.querySelector('#demo-root')` and the study's own status region. This fallback is required for the standalone export. Avoid duplicate document IDs across studies; use scoped relationships or unique IDs for disclosures.

Keep one state model and one owner for animation, timers, media, observers, and listeners. Opening the shared view moves existing study DOM between containers. It must not mount a second instance, reset a draft, lose a selected token, or duplicate a spring loop. Reparenting is not disposal. Cleanup must release active work when the host actually destroys the study, including work started before an abort.

## App-widget versions

Keep each widget's three compositions meaningfully different in arrangement, density, or focal visualization. Preserve the same task contract, selected values, draft, timing, media, and local save state across versions. Do not remount setup or duplicate lifecycle owners just to change presentation. Retain useful controls at the compact size, in the inspector, and in standalone exports.

Use `[data-aw-variant-choice]` buttons with descriptive accessible names and accurate `aria-pressed` state. Set `data-aw-variant` on the widget root and emit a bubbling `retouch:widget-action` event with `{id, action: 'variant-change', variant}` after a deliberate choice. A version selector is a widget control, not an Inspect shortcut. Keep hidden alternatives out of focus and accessibility navigation; derive repeated visual representations from the same state.

The generated README and skill example reference derive every version name and description from `variants`. Preserve the existing twelve app IDs and their honest local/sample integration boundaries.

## Meaningful widget events

Emit meaningful transitions as a bubbling event from the study root:

~~~js
root.dispatchEvent(new CustomEvent('retouch:widget-action', {
  bubbles: true,
  detail: { id: 'study-tokens', action: 'token-change', token: 'cobalt' }
}));
~~~

Use the actual study ID and action. Include the relevant state payload. Emit after the meaningful transition is established. A requested save is not confirmed storage; a pending animation must not fabricate a completion. Reduced motion must still reach the correct result and emit its meaningful action.

Stable tutorial actions and targets are:

| Study | Actions used by the lesson | Target |
|---|---|---|
| `study-morph` | `morph-open` | `[data-tour="morph-open"]` |
| `study-spring` | `spring-release` | `[data-tour="spring-release"]` |
| `study-layout` | `layout-change` | `[data-tour="layout-change"]` |
| `study-tokens` | `token-change {token: 'cobalt'}` | `[data-tour="token-change"][data-token="cobalt"]` |

Keep the initial lesson state deliberate: morph closed, spring pulled −60 px, Grid selected, and Graphite active. The host also observes opening Glass, selecting Code and Design guide, closing the shared view, and Finish. Other study controls may emit their own documented actions without completing an unrelated lesson.

## Lesson and guide content

`src/playground-learning.js` exports `playgroundLessons` and `widgetLessons`. Pip's nine lessons teach morphing, spring response, layout change, Glass inspection, Code, Design guide, return to board, Cobalt tokens, and Finish.

Each lesson uses:

~~~js
{
  id, title, message, widgetId, targetSelector,
  completion: { type: 'widget' | 'inspector' | 'tab' | 'close', action?, tab? },
  success,
  titleShort?
}
~~~

Keep instructions concise and English. Observe only the matching study and action. A completed action unlocks Next; it does not advance the lesson automatically. Provide optional Start, Resume, Replay, Skip, and Finish behavior. Reconcile valid saved progress, preserve work when skipping, and keep tutorial reset separate from study reset. Pip uses `retouch.playground.tour.v2` and version 2 so a completed older tour does not skip this sequence.

Every Playground ID has a `widgetLessons` entry: 22 guides with `eyebrow`, `coachTitle`, `tryThis`, `summary`, `anatomy: [{label, detail}]`, `principles: [{title, body}]`, `application: {title, body}`, `accessibility`, `performance`, `challenge: {title, body}`, and `related` original-library IDs. Keep `coachTitle` to roughly two to six words and `tryThis` to one actionable sentence. Keep each summary to one clear sentence of roughly 14–22 words. Explain the implemented mechanism, why it helps, when to use it, and how to adapt it. App guidance combines curated coaching/anatomy with the demo's usage, principles, accessibility, performance, and version metadata. Detailed scope belongs in the guide rather than the preview introduction.

## Floating Pip guidance

Keep ambient coaching separate from the optional nine-step tour. Starting the tour selects UI studies. Ambient chat bubbles provide authored local explanations and additional tips for the current context; they do not call a remote chat service or listen to a microphone. Use named minimize/reopen controls with an accurate expanded state. Preserve dismissal until a deliberate reopen, avoid focus theft, and announce meaningful new guidance without repeating the widget's status on every frame.

`src/playground-companion.js` owns one floating companion and reparents it into the dialog when needed. It displays a context heading, one tip, a Next tip action, and either Design guide or Show me around. Tips start collapsed at widths of 700 px or less. The companion yields to an active tour, hides outside the Preview tab, and reduces competing guidance during mobile editing or a short inspector. Its authored messages do not require timers or a network service.

`src/playground-mascot.js` retains `pipMarkup({className, label, mood})` and `bindPip(scope, {signal})`. Request a brief reaction through a bubbling `retouch:pip-react` event with `detail: {mood}`. Supported host moods include `speaking`, `happy`, `celebrate`, `curious`, and `blink`. Use real completion events for success reactions. Keep gaze bounded, pause hidden or inactive work, and release timers, animation frames, observers, and listeners when disposed. Reduce or settle motion on dynamic preference changes without hiding the instructional text.

Keep floating bubbles inside the visible viewport and the active modal's accessible subtree. Reserve room for persistent navigation, inputs, submission actions, Close, and focus indicators. On small screens and during editing, minimize or hide secondary tips before they obscure the task, retaining a clear reopen path. An animated face must never be the only carrier of an instruction or status.

## Presentation, inspection, and focus

All authored copy is English, including metadata, controls, helper text, validation, status, ARIA labels, source notes, and documentation. Preserve a quiet neutral library shell: white/zinc in light mode and corresponding dark surfaces in dark mode. Give the ten pattern studies original compositions that explain their mechanism; reserve material, color, and movement for a purpose inside each specimen.

Compose each study around a focal object, a usable control area, and feedback derived from the same state model. Budget its smallest card before refining the expanded view. Use consistent 11–12 px compact labels and roughly 34–40 px controls where the specimen allows them; these are project sizing choices, not universal accessibility guarantees. Mobile editable text retains its separate 16 px minimum. Recompose or enlarge a specimen before shrinking essential text, focus rings, or controls.

Keep added details functional: the Aa/Ag/Rr choices change the type specimen, the spring ruler explains displacement, the four progress steps agree with the percentage, the dock preview follows the selected tool, Previous reverses stack navigation, and semantic-role labels describe the selected token set. Preserve the existing event, tutorial, source/export, reduced-motion, and lifecycle contracts while refining presentation. Keep utility icons from the licensed Phosphor family and avoid unrelated decorative metrics.

Ordinary gallery iframes remain directly interactive. Use caption links for their detail pages; never cover controls with a navigation overlay.

In the native Playground, each `.pg-card[data-widget-id]` contains a live `.pg-widget` and a dedicated `[data-inspect-widget]` button. Non-control card space may open the same inspector. Exclude native controls, links, labels, summaries, editable content, explicit interactive descendants, opt-out surfaces, dragging, and text selection. One gesture must not both operate a control and open the inspector.

Inspect protected nodes along `event.composedPath()` when testing outside clicks. A control may replace its nested SVG before the event reaches the dialog, so relying only on the mutated target's ancestors can dismiss a view after a legitimate action. Exercise nested SVG/use elements in the theme-control regression.

Use a transparent full-viewport native dialog with an accessible title, an explicit Close control, Escape, inert background, and focus restoration. The visual presentation is the selected study over the blurred board, with a floating navbar. Preview must not acquire an extra enclosing modal card or dashboard window. Get component and Design guide can use a readable bounded content area. Blur is presentation and does not replace modality. Keep Pip's coach inside the active dialog's own accessible subtree.

Let the study's own silhouette define the expanded presentation. Remove a redundant outer stage fill when the component already supplies its visual boundary. Give Pip a short heading and one concise instruction; detailed anatomy, reasoning, constraints, and adaptation belong in Design guide.

The floating capsule tab IDs are `preview`, `code`, and `guide`, with `[data-inspector-tab]` selectors. Use tablist/tab/tabpanel semantics, a roving tab stop, arrow keys, Home/End, and visible selection. Keep Preview's live study identity, copy and download parity in Get component, and the component-specific explanation in Design guide. Preserve meaningful URL, Back, reload, and return context.

Use view transitions or an appropriate bounded fallback to connect the board and detail. Preserve the correct final state when motion is reduced, interrupted, or unsupported. No task completion, focus move, cleanup, or DOM placement may depend solely on an animation finishing. Avoid auto-running infinite decoration.

## Themes and mobile viewport contract

The header theme control and shared-view theme button set `data-theme` on the document root. All ten studies inherit theme through embedded CSS and semantic `--is-*` tokens, and app widgets use corresponding `--aw-*` roles. Cover surfaces, text, borders, focus, materials, every version, and floating help. Use the same styling in native previews and standalone documents; do not add a theme listener or remount just to recolor a widget. Preserve state across theme changes and inspect selected, disabled, error, and focus styles in both light and dark. Check translucent glass against its actual background, including its filtering fallback.

Mobile editable text must compute to at least 16 CSS px. The morph Title and Note controls need this size on narrow or coarse-pointer layouts; use spacing and wrapping to make them fit. Retain the ordinary `width=device-width, initial-scale=1` viewport and user pinch zoom. Do not add `user-scalable=no`, `maximum-scale=1`, artificial font scaling, or gesture interception as a focus-zoom fix.

`src/playground-viewport.js` exports `bindPlaygroundViewport({signal, onKeyboardChange} = {})`, returning an idempotent cleanup function. It updates `--pg-visual-height`, `--pg-visual-top`, `--pg-keyboard-inset`, and `.pg-keyboard-open` for the floating navigation and coach. The optional callback receives `(open, {height, top, inset})` only when the inferred keyboard state changes. Treat `window.visualViewport` as progressive enhancement; fall back to `innerHeight` and ordinary CSS when it is unavailable.

A visual viewport can shrink during pinch zoom, browser-chrome movement, or text entry; keyboard detection is a conservative heuristic, not a platform keyboard event. The helper combines editable text focus, a narrow layout, a near-one scale, and sufficient loss from an unedited height baseline. During pinch zoom it keeps the last unzoomed geometry and does not force scroll or reset zoom. After a viewport event it can reveal a clipped inspector editor with nearest scrolling, without changing focus or caret; offset-only events cannot repeatedly scroll the same field at the same size. It batches measurement changes in one animation frame, and cleanup removes its listeners, queued frame, styles, and keyboard class. Keep the active editor, essential actions, and Close control reachable with adequate scroll space while the keyboard is open.

The [VisualViewport reference](https://developer.mozilla.org/en-US/docs/Web/API/VisualViewport), [viewport/zoom guidance](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport), and [Focus Not Obscured explanation](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) describe the underlying contracts. Synthetic resize/focus/scale tests verify the helper's logic, not native iOS or Android keyboard behavior. Record real-device model, browser, orientation, and observed keyboard/zoom result separately; do not infer device coverage from a desktop responsive preview.

## Original compositions, retained assets, and downloads

Pip is an original CSS/HTML circle with two capsule eyes, using `.pip-face` and two `.pip-eye` elements. The default guide uses no public mascot image. Keep it small, readable, and decorative alongside real instructional text; reduce or remove expression motion when requested.

The pattern-study geometry uses original HTML/CSS/SVG; utility icons use licensed Phosphor symbols. The earlier app widgets retain their publicly licensed media. `src/playground-assets.js` provides project-local URLs and Phosphor helpers; `assets/playground/` retains the files. Read [asset credits](docs/asset-credits.md) and the [manifest](assets/playground/manifest.json) for exact sources, versions, authors, licenses, hashes, and modifications.

Retain required notices in `licenses/`. Fluent Emoji avatars, the credited Simon Joseph photograph, and the Samplelib melody belong to their existing app examples. The public Robot is retained as a legacy asset, not the active Pip guide. Phosphor utility icons retain their MIT notice. These source names identify provenance without implying endorsement.

Native-study and app-widget full HTML downloads embed the runtime, Geist, and the licensed Phosphor symbol sprite with its MIT notice. Retained app images and audio use the published library as their asset base and remain linked public assets. Those media therefore require network access. Embedding the sprite avoids cross-origin SVG-use restrictions when an HTML file is opened locally. Document dependencies clearly.

For an offline or independently hosted derivative, copy the credited assets, adjust their URLs or embed suitable resources, and retain required license notices. An exported font must retain its accompanying license. Raw HTML/CSS/JavaScript snippets may require the full document's styles or helpers; the Full example is the complete runtime integration.

Use native media state and deliberate loading. No audio starts on page load, inspector open, tab change, or tutorial replay. Handle rejected playback and failed media loads without reporting success. Reserve image dimensions and stop unnecessary animation or polling when inactive.

Local asset loading is allowed. The sample widgets must not silently make provider/account requests or change device settings. Public asset fetching does not imply weather, airline, network, conferencing, sensor, or hardware integration.

## Sample scope and state boundaries

The ten UI studies are functional demonstrations of library mechanisms:

| Pattern | Scope |
|---|---|
| Morph | Editable title/note composer with an in-memory draft, derived Start/Compose/Ready state, and reversible shape change. |
| Spring | Damped RAF physics, presets, pull/release, a displacement rail, and keyboard alternatives. |
| Type | Aa/Ag/Rr specimen choices with independent size and weight controls. |
| Layout | Three stable items rearranged between Grid and List with measured continuity. |
| Feedback | A 700 ms pending phase followed by real browser-local save success/error and Undo. |
| Progress | A manually advanced ring and four consistent steps with explicit percentages and reset, not a measured server operation. |
| Glass | An authored SVG scene is displaced inside a clipped lens. Clear/Frosted, refraction, and contrast controls retain legible content; opacity is the fallback. This does not sample arbitrary DOM pixels. |
| Dock | Four named tools, a selected-tool preview, proximity/focus response, and browser-local selected-tool state; the canvas illustrates tool state rather than implementing a drawing editor. |
| Stack | Three original notes with Previous/Next, left/right keys, Space, and horizontal swipes. |
| Tokens | Graphite/Cobalt/Lime choices with named semantic roles applied to a working miniature UI. |

The twelve app widgets and their versions keep their existing boundaries:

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

The existing handbook remains a 43-topic taxonomy with explicit sample mappings and coverage boundaries. Adding studies does not by itself make every subtechnique, platform API, research method, or named design system implemented.

## Focused course and compact Pip

`src/course-coaching.js` provides all eighteen stage briefs with authored `shortCase`, `shortGoal`, `shortFirstAction`, and three `shortHints` in the same order as the exercise hints. Every guidance result includes a concise `shortMessage` alongside its complete `message`. Keep this copy authored and specific to the control or observed event; do not generate it by truncating the full explanation. The case describes the authored starting design, including when a saved draft is already improved. Preserve the complete case, goal, hints, and evaluation rules.

`src/course-pip.js` renders the **Ask Pip** avatar as a named button with an accurate expanded state. Its deliberate activation toggles **Hint**, **Example**, and **Task**, with a brief greeting reaction. Opening those choices does not consume a hint, change the design, run a trial, or award evidence. Hint calls the course's existing next-hint handler; Example toggles the separate comparison; Task opens **Task details** in the Pip panel. Escape closes the shortcut row and restores focus when it owned focus. Respect callback focus moves, paused tips, guide interruptions, unavailable hints, and comparison mode.

The dock's contextual labels are **Show me**, **Try it**, **Phone**, and **Check**, while their accessible names retain the specific action. A selection action reveals the current component's controls in Edit design. Try it exposes the relevant test controls, Phone opens the narrow preview, and Check evaluates the current design and evidence. Keep these actions separate from automatically applying a setting or claiming a successful trial. Brief reactions acknowledge deliberate interaction and observed results; disable ambient idle animation in the focused course and retain static feedback when motion is reduced.

The Pip panel shows the concise cue, with the complete explanation behind **Why?** when it differs. **Task details** holds the full case, goal, task, and criteria; **Settings** starts closed. The focused workspace uses **Edit**, **Pip**, and **Check** navigation, with a side panel on desktop and a bottom panel on phones. Distinguish the mobile preview canvas, tool panel, and navigation with neutral surface tones; keep blue as Pip's accent. A compact screen below 480 CSS pixels of available height gives the selected panel the work area; Hide returns the same canvas. Move focus out of any canvas that becomes hidden, without disturbing focus elsewhere. Panels and disclosures must leave the same learner preview mounted, retaining form input, selection, draft, and interaction state. Before and Example remain isolated comparisons. Read `docs/course.md` for the wider course, evidence, and persistence contract.

## Navigation and attribution

The website uses a text-only `retouch ui` wordmark and a shared floating navigation capsule from `src/navigation.css`. All five primary destinations (Learn, Library, Playground, Handbook, Skill) stay visible at phone widths on ordinary pages. Focused course lessons use their own compact header and an explicit All lessons exit; the shared navigation returns on exit. The course owns its contained viewport, panels, and guide as described in `docs/course.md`. `--site-header-height` drives ordinary-page sticky offsets and scroll padding, with safe areas and a compact two-row phone layout. Keep search, theme, and the navigation drawer keyboard reachable on those pages. Inspector navigation stays inside its native dialog and is independent from the inert website header.

Original material released with this version uses the custom **Retouch UI Attribution License 1.0** in `LICENSE`. It is not labeled MIT or OSI-approved. `ATTRIBUTION.md` and `NOTICE` give the project credit contract; separately identified public assets retain their own licenses and notices. `src/attribution.js` contains the exact original-material license text and canonical credit values; keep that text synchronized with the root license.

Full standalone exports retain the complete license and one linked, readable credit in ordinary document flow. Branded host previews omit the extra footer. Copied HTML/CSS/JavaScript snippets retain valid comment headers; headers must not corrupt SVG, strings, executable functions, or complete exports. One reachable product-level credit covers reused components. Packages and redistributed skills credit the source in their README or documentation. The skill's project acknowledgement workflow does not relicense independently created work or generic techniques.

`#/credits` provides reusable HTML/Markdown credit text, original-material terms, and links to every bundled third-party notice. `scripts/build.mjs` must copy the license, notice, and attribution guide into the published site along with the skill and asset notices. Preserve the host product's own branding when applying the reusable skill.

## Documentation and verification

`scripts/docs.mjs` imports the catalogue, category metadata, lessons, and handbook map. It generates:

- `README.md` with the current Playground, example counts, lesson sequence, and export scope.
- `docs/handbook-coverage.md` with the existing topic mappings and boundaries.
- `skills/retouch-ui/references/examples.md` with current category lists and source/asset contracts.
- `skills/retouch-ui/references/handbook.md` with the complete topic map.

Run `npm run docs` for the project copy. The `--skill-root /absolute/path/to/canonical-skill` option writes the same generated references into the canonical personal skill directory. It also regenerates README and handbook coverage. Preserve the authored experiential-library guidance when generating references, and validate the canonical skill with the official skill-creator workflow before saving it.

Run the relevant existing checks for a changed behavior. Verify native controls do not accidentally inspect, lesson gating follows actual results, repeated inspection preserves one live instance, exports include helpers and working asset URLs, and cleanup stops owned work. Check keyboard/focus, narrow layout, text enlargement and pinch zoom, mobile editable sizing, complete light/dark states, actual image contrast, reduced motion, and representative error recovery. Capture the representative theme and viewport states actually observed. Distinguish automated layout or simulated viewport coverage from real-device keyboard results and untested targets.

See the [Playground design brief](docs/playground-design.md) for the full acceptance checklist. Primary references remain [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [WAI-ARIA patterns](https://www.w3.org/WAI/ARIA/apg/patterns/), and [MDN](https://developer.mozilla.org/).

Agents must write only assigned files. Root owns shell/runtime/style/build/README and integration. Do not commit or deploy from subagents.


## Cross-stack implementations and agent installation

`src/implementation-targets.js` defines four concepts in nine targets. `src/implementation-library.js` mounts only the visited target boards, preserves each compiled iframe in its original dialog, and fetches exact source files from its build-generated `source.json`. Native cards describe source and platform setup; they do not impersonate native rendering in HTML. The same floating Preview/Code/Design guide and optional Pip contract applies.

Keep coverage explicit: the nine target projects implement four patterns, not all 112 catalogue examples. The original combined HTML/CSS/JavaScript document matches its preview; a framework port links to its own compiled preview at the same build revision as its source and ZIP. The web custom-select ports share the Website refresh assignment, team choices, unavailable state, Reset behavior, and keyboard selection contract. Native adaptations retain their documented platform-specific composition. Do not claim identical rendering or a new native SDK validation from a web-only check.

`scripts/build-implementations.mjs` validates each target manifest, checks and builds the five web workspaces, copies compiled assets, and creates complete project archives. It excludes dependencies and build caches. `scripts/archive.mjs` creates deterministic ZIP files with exact source bytes. Next.js exports use `/retouch-ui/implementations/nextjs` as the deployed base path; local starter development leaves that path empty. Root source hashing includes source and implementation files, so changes invalidate the gallery entry point.

`npm run build -- --reuse-compiled` is an explicitly local packaging shortcut after verified compilation. The Pages workflow always uses a full build. `npm test` includes the library regressions. Native SDK checks live in the dedicated workflow; report their observed outcomes separately from browser and physical-device evidence.


The portable skill is installed through `npx skills add palcchi/retouch-ui --skill retouch-ui`. Keep all relative references, assets, scripts, and notices together. `docs/installation.md` covers agent names, manual ZIP installation, scope, and updates. Do not invent an unpublished npm package or promise equivalent behavior from every AI model.
