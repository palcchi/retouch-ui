# Guided pattern Playground — 3.1.0

## Purpose and direction

Open on **“Play with the building blocks.”** The default board presents ten actual UI-library studies: morph, spring, typography, layout, feedback, progress, glass, dock, stack, and tokens. Each study demonstrates a concrete mechanism that can be tried, inspected, and reused.

Compose an original bento board around these patterns. Use deliberate proportions, varied spans, concise pattern labels, and sufficient space for the actual interaction. Let each specimen's content explain its shape. Keep the surrounding library restrained so the differences between specimens remain useful.

The twelve earlier app widgets remain available in the Library. They retain their original IDs, licensed assets, working controls, and scope boundaries. They are no longer the default learning board. The complete catalogue contains 111 examples in eleven categories, with the existing 43-topic handbook and mappings preserved.

## Board hierarchy

Use a restrained heading, a short introduction, and the optional **Learn with Pip** action. Give the pattern board most of the space. Label the cards by the mechanism they demonstrate, rather than making the page resemble a personal dashboard.

Build the bento with CSS Grid and intrinsic sizing. Use width and height to fit each interaction: the morph needs room to expand, the spring needs travel, type needs a readable specimen, and layout needs a useful comparison. Keep visual, reading, and keyboard order aligned. Recompose spans at narrower widths instead of scaling the whole board or clipping its controls.

A card remains directly interactive. Its dedicated `[data-inspect-widget]` button provides a named keyboard and touch route to the shared view. Non-control card space may open the same destination. Exclude buttons, links, inputs, ranges, selects, text areas, labels, summaries, editable content, explicit interactive roles, opt-out surfaces, dragging, and text selection from that background action.

Keep every preview introduction to one sentence of roughly 14–22 words. Explain the design or interaction first. Put implementation boundaries, persistence details, and reuse qualifications in the Design guide and appropriate state labels.

## Shared view over the board

The visual hierarchy is simple:

1. The board remains in place behind a blur.
2. The selected study is the active content above it.
3. A floating navbar switches **Preview / Code / Design guide**, with an explicit Close action.
4. Pip's compact coach appears only while the optional lesson is active.

Keep the shared view visually transparent around its content. Preview shows the selected component itself, without an extra dashboard window, enclosing modal card, or duplicate title frame. Code and Design guide may use a readable, bounded content area; the floating navigation remains outside that content.

Use a transparent, full-viewport native dialog for semantics. A visually minimal presentation still needs an accessible title, contained focus, Escape, inert background, and meaningful focus restoration. Background blur alone does not supply those behaviors. Keep the coach inside the active dialog's accessible subtree.

Move the live `.pg-widget` between its board home and preview container, reserving its original place. Preserve the object and state through the shared transition. A draft, selected token, spring, or completed save must not be recreated when switching views. The usable result and DOM placement must not depend on an animation finishing.

The capsule controls use real tab semantics: tablist, associated tabs and panels, a roving tab stop, arrow keys, Home/End, and visible selection. Stable selectors remain `[data-inspector-tab="preview"]`, `[data-inspector-tab="code"]`, `[data-inspector-tab="guide"]`, and `[data-inspector-close]`.

Preserve meaningful URLs, Back, reload, selection, and return context. The study route is `#/playground?sample=study-glass&tab=guide`. Existing app examples use their Library detail routes, such as `#/example/app-weather`.

## Ten study contracts

`src/demos/interaction-studies.js` exports `interactionDemos` under category `studies`. The host mounts native study DOM through the same scoped lifecycle used by the existing examples.

| Study | Controls and initial state | What it teaches and preserves |
|---|---|---|
| `study-morph` | A closed Create capsule opens an editable title/note composer, saves an in-memory draft, and reverses. | Actual shape change, useful revealed content, draft retention during the mounted lifecycle, and a clear focus/return path. |
| `study-spring` | Initially pulled −60 px; Soft/Snappy presets; pointer or arrow-key pulling; Release or Space returns to rest. | Genuine damped RAF physics, momentum, overshoot, settling, interruption, and alternatives to dragging. |
| `study-type` | Aa specimen; size 28–72 px, initially 56; weight 300–800, initially 500. | Independent typographic variables and readable numeric control values. |
| `study-layout` | The same three items, Grid initially, with a List alternative. | Measured FLIP continuity through a real rearrangement, stable identity, and reading order. |
| `study-feedback` | A local save with a 700 ms pending phase, actual browser-storage success/error, and Undo. | Acknowledgment, truthful persistence, completion, and recovery without a server claim. |
| `study-progress` | A ring starts at 25%, advances through 50%, 75%, and 100%, then resets to 0%. | Consistent numeric, semantic, and visual progress through deliberate input; no background job is implied. |
| `study-glass` | Original CSS geometry; Clear/Frosted, initially Frosted; Contrast initially on. | Real backdrop filtering, bounded material treatment, and foreground readability. |
| `study-dock` | Select, Frame, Draw, and Style tools; proximity/focus response and a locally stored selected tool. | Attention versus selection, named tools, and equivalent pointer/keyboard discovery. |
| `study-stack` | Three original notes, initially Structure; Next, left/right keys, Space, and horizontal swipes. | Layered order, active-card identity, repeated input, and alternatives to gestures. |
| `study-tokens` | Graphite initially, with Cobalt and Lime semantic color sets. | Shared accent, surface, foreground, and selected-state roles across a real miniature interface. |

Emit `retouch:widget-action` with `detail: {id, action, ...state}` after the meaningful transition. Keep one owner for every animation, timer, listener, and storage operation. Reparenting preserves the lifecycle; actual disposal cancels its work.

Native study setup accepts `{root, signal, announce}` and also initializes without arguments in a standalone document. Keep serialized setup independent of module closures. Code must match the behavior the learner can observe.

## Pip and the optional lesson

Pip is an original CSS/HTML circle with two capsule eyes: `.pip-face` and two `.pip-eye` elements, approximately 44 px by default. Use a small set of expressions such as idle, curious, or happy. A short gaze or response can acknowledge an action; constant bobbing, compulsory sound, and repeated idle animation would distract from the study.

Keep the mascot decorative when the adjacent text already supplies the instruction. All instruction, progress, and action controls remain real accessible text and native controls. Pip requires no public Robot image or other mascot asset.

The nine lessons in `playgroundLessons` teach the exploration model:

| Step | Target | Completion |
|---|---|---|
| 1. Morph | `study-morph [data-tour="morph-open"]` | `widget / morph-open` |
| 2. Spring | `study-spring [data-tour="spring-release"]` | `widget / spring-release` |
| 3. Layout | `study-layout [data-tour="layout-change"]` | `widget / layout-change` |
| 4. Inspect | `[data-inspect-widget="study-glass"]` | `inspector / study-glass` |
| 5. Code | `[data-inspector-tab="code"]` | `tab / code` |
| 6. Design | `[data-inspector-tab="guide"]` | `tab / guide` |
| 7. Board | `[data-inspector-close]` | `close / inspector-close` |
| 8. Tokens | `study-tokens [data-tour="token-change"][data-token="cobalt"]` | `widget / token-change` |
| 9. Finish | `[data-tour-finish]` | `close / finish` |

Show one instruction at a time. Match both study and action so an unrelated event cannot complete the step. Show concise success feedback, then unlock Next. Keep advancement under the learner's control.

Start, Resume, Replay, Skip, and Finish are optional learning controls, not a second navigation system. Preserve study state when skipping. Keep lesson reset separate from study reset, reconcile already-satisfied state, and use the new tutorial identity/version so old Orbit progress does not skip Pip's sequence. The host uses `retouch.playground.tour.v2` with version 2.

Position the coach without covering the target or focus ring. Move it into the shared view's dialog subtree while that view is active. Scroll a target into view only when needed. Provide a useful recovery or Skip path when a target is unavailable.

## Design-guide content

`widgetLessons` contains exactly the ten study IDs. Every guide includes a concise preview summary, anatomy, principles, application context, accessibility, performance, a practical challenge, and related original-library IDs.

Write about the implemented mechanism. For example: distinguish physical spring response from duration easing; distinguish a manually advanced progress value from measured upload progress; distinguish browser-local save confirmation from a server response. These explanations belong in the guide without turning the preview introduction into a disclaimer.

The existing app widgets retain their own Library metadata, Design guide, source, and scope. Removing them from the default board does not remove their example routes or assets.

## Motion, input, and readability

Use shared transitions to preserve object identity and small feedback to explain a result. Keep motion bounded and interruptible. Reduced motion must keep the correct state, every control, lesson completion, and focus behavior; read the preference at action time and settle cleanly if it changes during movement.

Use native buttons, ranges, text fields, and other controls where they fit. Expose expanded, selected, pressed, and progress state using the correct semantics. Support keyboard alternatives for the spring and stack gestures. Keep covered or inactive content out of the active keyboard sequence.

Reserve live announcements for meaningful changes. Do not announce every spring frame, slider increment, or animation update. Keep labels, focus rings, and essential text readable over the actual backgrounds. Verify glass contrast independently from its visual effect.

## Assets and export boundaries

Pip and the new study geometry are original HTML/CSS/SVG; utility icons use licensed Phosphor symbols. Geist retains its existing font license. The active entry does not use the retained Fluent Robot image as its guide.

The existing app widgets keep their public licensed assets. [Asset credits](asset-credits.md) and the [manifest](../assets/playground/manifest.json) remain the authoritative provenance records. The retained Robot is identified as a legacy asset; the avatars, photograph, headphones, audio, and icons continue to follow their documented terms where used.

Full HTML includes the study markup, styles, setup, shared runtime, and embedded licensed font. Study and app-widget downloads also embed the Phosphor symbol sprite with its MIT notice. Retained app-widget image and audio media remain linked to the published asset base. Document that network requirement. An offline derivative must vendor or embed its required media, update URLs, and retain notices.

## QA acceptance

Treat this as a checklist to execute, not a statement that every item has passed.

1. The entry names and demonstrates the ten library patterns, uses Pip's original CSS face, and keeps the twelve app widgets reachable in the Library.
2. Every study is directly interactive. Clicking native controls, dragging, or selecting text never accidentally opens the shared view.
3. Complete all nine lessons with the agreed selectors and events. Next gates on the correct result; Skip, Resume, Replay, and Finish preserve control and work.
4. Inspect Glass, switch Preview → Code → Design guide, close, and use Back. Verify the transparent shared view, blurred board, floating navbar, focus, route, and return position.
5. Repeatedly move the morph draft, spring, layout, selected token, and feedback state between board and shared view. Preserve one live instance and no accumulated animation work.
6. Test spring interruption, reduced motion during a transition, both type sliders, Grid/List switching, local-storage failure and Undo, progress completion/reset, glass contrast, dock keyboard discovery, and stack gesture alternatives.
7. Inspect approximately 320, 390, 768, 1024, 1200, and 1440 CSS px widths with enlarged text. The study, coach, floating navigation, and Close action remain reachable without page-level overflow.
8. Check actual text/surface contrast, focus visibility, tab behavior, screen-reader announcements, and reduced motion. Record untested conditions honestly.
9. Compare source and export with the working study. Verify helpers and declared asset dependencies in a fresh document.
10. Preserve the 43 handbook mappings and existing app-study simulation boundaries. No new provider, network-device, media-service, or hardware integration is implied by this redesign.
