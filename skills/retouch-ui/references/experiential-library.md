# Optional experiential library

Apply this recipe when the user requests a playful, guided component playground or a similar learning experience. Preserve an existing product's conventions. Do not turn every documentation library, dashboard, or settings page into a bento board with a mascot.

## Contents

- [Start with a complete interaction](#start-with-a-complete-interaction)
- [Compose useful specimens](#compose-useful-specimens)
- [Offer meaningful versions](#offer-meaningful-versions)
- [Open detail without blocking controls](#open-detail-without-blocking-controls)
- [Give the inspector three clear jobs](#give-the-inspector-three-clear-jobs)
- [Complete the requested themes and mobile editing](#complete-the-requested-themes-and-mobile-editing)
- [Teach one action at a time](#teach-one-action-at-a-time)
- [Keep floating guidance optional](#keep-floating-guidance-optional)
- [Define what is real](#define-what-is-real)
- [Use real assets with provenance](#use-real-assets-with-provenance)
- [Verify the composed experience](#verify-the-composed-experience)

## Start with a complete interaction

- Choose subjects from the learning goal. For a UI-pattern library, demonstrate mechanisms such as morphing, springs, type, layout, feedback, progress, surfaces, stacks, and tokens. Use composed app tasks when the brief asks for them.
- Give each study enough context, real controls, meaningful state, and recovery to teach one coherent mechanism. Vary its composition according to that mechanism and the actual content.
- Keep the shell quiet and the primary actions visible. Put material, color, imagery, and animation inside studies where they explain the task or fulfill the supplied reference. Create original compositions when requested; do not substitute an unrelated app dashboard for a pattern showcase.
- Compose the board with intrinsic CSS Grid sizing. Vary spans to fit content, preserve DOM order, and collapse to a readable narrow layout. Do not scale a desktop board down as a thumbnail.
- Let the learner try the task before opening its implementation details. Keep source and design reasoning one deliberate action away.
- Keep the preview introduction short and useful. Place detailed implementation limits, storage boundaries, and adaptation advice in the guide instead of making the preview read like a disclaimer.

## Compose useful specimens

Start each study with a recognizable working object and a small, legible control area. Refine the actual compact composition before its expanded presentation. Preserve enough room for a visible action, state feedback, focus indication, and any error. Increase or redistribute the allotted space when the interaction needs it; do not solve density by making essential labels miniature or hiding submission, filtering, reset, status, and recovery controls. Apply the same live-preview and inspection contract to every category in the requested library scope, not only the showpiece widgets.

Make added richness explain the mechanism. A typography selector must change the specimen; a spring ruler must agree with displacement; progress steps must agree with the value; a dock preview must follow the chosen tool. Use the same state model for every related representation. Keep optional explanatory detail in the guide so the specimen remains an interface the learner can operate.

In a component-only inspector, let the component's own shape and surface carry the presentation over the blurred board. Avoid retaining a square preview background merely because the card used one. Give Pip a short heading and one actionable sentence; reserve deeper reasoning for the Design guide. Apply these presentation choices only when the brief requests them.

## Offer meaningful versions

Define the task and state contract before making its versions. Change the information arrangement, density, focal visualization, or material treatment for a reason: a timer might use a dial, a numeric face, or a session timeline. Keep the current time, paused state, and completion semantics consistent. Do not count a new accent color as a new composition.

- Give each version a stable ID, short descriptive name, and a purpose. Expose the current choice with a named native control and selected state. Keep variant selection separate from the widget's primary action and Inspect control.
- Preserve one model and one owner for timers, audio, listeners, drafts, and save operations. Switching appearance must not restart work, reset data, create a second audio element, or silently commit a draft. Prefer retaining the live controls where that protects focus and editing.
- Derive every version's values and graphics from the same source state. Keep hidden alternatives out of keyboard and accessibility navigation; do not render duplicate announced values.
- Recompose each version at the smallest supported footprint. Fit its labels, primary action, state, variant choices, and error recovery before adding visual detail. Keep both themes and mobile editable sizing consistent.
- Include the working version controls and required dependencies in the reusable example. Describe whether a download contains the initial state or a deliberately selected version; do not show source for a different implementation.

Compare versions in the same meaningful state. Verify a change while a timer or media is active and while a draft is edited, then return to the original version. Record preserved state and cleanup, not just different screenshots.

## Open detail without blocking controls

Provide a named Inspect button for every widget. Optional pointer inspection from non-control card space must use the same destination and preserve the same state.

Exclude buttons, links, inputs, selects, text areas, labels, summaries, editable content, media controls, explicit interactive roles, gesture surfaces, and opt-out descendants from the card inspection handler. Inspect the original [composed event path](https://developer.mozilla.org/en-US/docs/Web/API/Event/composedPath) when controls replace nested icons during dispatch or shadow DOM is involved; a detached click target must not become an outside click. Ignore navigation after a drag or text selection. Do not put a transparent link over the widget, nest its controls inside a button, or let one action both operate a control and open the inspector.

Use a native dialog or an existing accessible modal primitive when the shared view is modal. Keep a clear title, Close control, contained focus, Escape, inert background, and reliable focus restoration. Background blur is presentation; it does not provide modality by itself. Measure actual foreground/background contrast and provide a legible fallback when filtering is unavailable.

Match the visual enclosure to the brief. For a requested component-only shared view, use a transparent full-viewport modal layer, the selected study over the blurred board, and floating Preview/Code/Design guide navigation. Do not automatically add an enclosing white modal card, dashboard window, or duplicate title frame. Code and guide content may need a bounded readable surface; keep that separate from the navigation and modal semantics.

Preserve the selected study's identity and browsing context. For native DOM widgets, retain the live instance through the host’s supported layout or reparenting path. For iframe specimens, keep the frame attached to its original parent; place it in a nonmodal dialog from the start and promote that same dialog with `showModal()`. Do not move the iframe to another container, replace its `srcdoc`, or reconstruct its draft, spring, selected token, timer, or media state just to inspect it. Reserve reload for a named Restart action. Reserve its place on the board. Animate the relationship where supported, and finish with the same usable state when motion is reduced or the transition API is unavailable. Never depend on an animation-end event for DOM placement, cleanup, or focus.

## Give the inspector three clear jobs

| View | Purpose | Contract |
|---|---|---|
| Preview | Try the complete interaction in more room | Preserve its current state and lifecycle; avoid a second running instance. |
| Code | Reuse the implementation | Show the code and helpers that actually produce the preview. Embed, package, or explicitly link required assets; retain notices and disclose network dependencies in an export. |
| Design guide | Understand why and when | Explain anatomy, principles, application context, accessibility, performance, scope, and a small challenge. |

Capsule styling does not replace tab semantics. Implement a tablist, associated tabs and panels, roving focus, appropriate arrow keys, and visible selection. Choose automatic activation only when the next panel can appear promptly. Preserve meaningful URL, Back, reload, selection, and return context. Opening a detail may push one history entry; changing its tabs should replace that entry. Closing should return to the originating filter and card when that context exists, with a useful fallback for direct links. Keep one modal focus boundary and restore focus before a hidden panel or removed control loses it.

Keep the guide specific to the mechanism. Explain physical spring response versus duration easing, item identity through layout change, semantic color roles, or a local save's real outcome. For app studies, explain the relevant calendar, player, or timer state contract. Link related focused examples when they teach the mechanism more clearly.

## Complete the requested themes and mobile editing

When the product supports light and dark, carry both themes through the shell, every study interior, floating navigation, coach, code, and guide surfaces. Use semantic color roles, preserve live state on a theme change, and inspect selected, disabled, error, and focus states. Check actual foreground/background contrast and translucent-material fallbacks in each theme; recoloring only the page background is incomplete.

Where mobile text editing is part of the experience, keep editable text at least 16 CSS px and fit forms with spacing and wrapping. Preserve user pinch zoom. Do not disable scaling, restrict maximum zoom to one, or intercept zoom gestures to hide a focus-zoom problem.

For floating controls around a mobile editor, use VisualViewport only as a progressive enhancement and retain usable CSS layout and scrolling when it is absent. Keyboard-aware positioning must consider editable focus, visible bounds, and user zoom; a viewport resize alone does not prove that a keyboard is open. Keep the field, essential actions, Close, and focus indicator reachable. Batch geometry work, release listeners on cleanup, and never reset the user's zoom. Match any shortcut capture to the active interaction so typing in an editable field is not intercepted by the surrounding board.

Verify reduced motion, themes, zoom, and keyboard handling where those features apply. Capture representative theme/viewport states, and label simulated viewport tests separately from an observed native keyboard. A desktop responsive screenshot cannot establish iOS or Android keyboard behavior. Record the target device/browser and any untested conditions before making a device-support claim.

Use the [VisualViewport reference](https://developer.mozilla.org/en-US/docs/Web/API/VisualViewport), [viewport/zoom guidance](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport), and [Focus Not Obscured explanation](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) when applying this optional mobile contract.

## Teach one action at a time

Use an optional mascot coach to direct attention, not to create another modal sequence. Keep instructions in readable text; decorative art must not carry the only explanation. Give every step a short task, a target, an observable completion condition, and useful feedback.

Match the mascot's origin and complexity to the brief. An original circle with a few CSS/SVG features may be sufficient for a requested simple character. Do not introduce public mascot artwork when the user asks for an original identity. Keep expressions brief and optional, and preserve the complete instruction without animation.

Gate Next on the matching result, then let the learner advance. A click request is not always a result: complete a Play lesson only after real audio starts, and complete a save lesson only after the documented save boundary succeeds. Filter by widget and action so unrelated events cannot satisfy the step.

Provide Start, Resume, Replay, and Skip as appropriate. Skipping returns to normal exploration without discarding work. Reconcile already-satisfied state on resume. Separate resetting lesson progress from resetting the widgets. Make a final Finish action return control without forced audio, automatic continuation, or punitive streak mechanics.

Place the coach near its target without covering the control or focus ring. Scroll only when needed. If a native modal opens, move the coach into that dialog's own accessible subtree instead of creating a competing focus trap. Provide recovery when a target is unavailable. Keep the sequence short enough to teach the exploration model, then let the rest of the board be discovered freely.

## Keep floating guidance optional

Use a floating chat bubble when the brief requests conversational coaching. Keep the message short, grounded in the selected component or completed action, and available as ordinary text. Do not imply a remote assistant, listening, or generated conversation when the interface uses authored local messages.

Separate ambient explanations from an active lesson. Let ambient help be minimized or dismissed and reopened through a named native control with an accurate expanded state. Do not steal focus or repeatedly reopen a dismissed bubble after routine interactions. A deliberate lesson may highlight a target and gate Next; ordinary help must leave the task usable.

Position the bubble within the visible viewport and reserve space around persistent navigation. At narrow sizes or during text entry, collapse secondary coaching before covering an input, submission action, Close control, or focus indicator. Preserve the current message and an obvious reopen path. Keep an active coach within the modal's accessible subtree and avoid a second focus trap. Return focus only when dismissal removes the control that currently owns it.

For requested cursor following, move only the collapsed avatar on a suitable fine-pointer desktop viewport. Keep the native cursor intact. Expose a named Follow cursor preference and recover if storage is unavailable. Offset the avatar from the pointer, clamp it to visible bounds, and stop it before the user reaches its hit target; it must not chase away from clicks or intercept an underlying control. Use event-driven targets and a bounded settling loop, with no frame work at rest.

Dock immediately for touch or pen input, tablet/narrow layouts, reading an expanded bubble, keyboard navigation, editable focus, active gestures, zoom, reduced motion, hidden pages, or a modal outside the companion’s subtree. Keep those users’ help in a stable reachable position. If previews use iframes, validate messages against the known mounted frame window and forward only coordinates and an editing flag, never input contents. Release viewport, media-query, observation, and pointer work with the host.

Animate the character with small, bounded signals: a blink, a limited gaze shift, a curious response, or a brief expression after a real result. Keep pointer tracking event-driven; batch geometry reads, stop hidden or offscreen work, and release owned timers, frames, observers, and listeners on cleanup. Cancel or settle reactions when reduced motion changes. Keep the complete message, selected state, and task result available without animation or sound.

Announce meaningful new guidance once, without duplicating the widget's own status message. Avoid typewriter rendering for essential instructions and avoid a live region that updates on every eye movement, progress frame, or repeated pointer event.

## Define what is real

| Pattern | Useful sample scope | Production boundary |
|---|---|---|
| UI mechanism | Real shape change, spring physics, layout, selection, material, or semantic token updates | A focused mechanism is not a complete application or every possible variant of the pattern. |
| Refractive glass | A bounded authored scene duplicated through a real SVG displacement map, with crisp foreground controls | Do not claim arbitrary page-backdrop sampling or equivalence to a native platform material. Keep a blur/tint or solid fallback. |
| Progress and feedback | Explicit local progress steps or a confirmed browser-local save | Do not imply measured upload progress, server jobs, or account persistence without those actual sources. |
| Audio | Play, pause, seek, mute, and end-of-track for a real licensed clip | Streaming services, catalog rights, accounts, and provider integration are separate. |
| Focus timer | A real elapsed countdown with pause, reset, and completion | Cross-device persistence, alerts, and background guarantees need an explicit design. |
| Weather or travel | Fixed sample data with useful selection or formatting controls | Live providers, freshness, authorization, and booking actions require integration. |
| Connection or meeting | Local switches, network choices, microphone/camera intent, or join state | Do not claim device changes, network access, capture, or a call without the real platform behavior. |
| Activity or charging | Clearly labeled, bounded local progress simulation | Do not imply sensor readings, physical activity, health conclusions, or hardware control. |
| Notes and tasks | Preserved local state and a defined save outcome | Account storage, multi-user conflicts, access control, and durability require production work. |

Use a stable model for every state. Derive totals from their source rows, convert units from the original value, and associate date records with date identities. Keep one owner for each timer, listener set, audio element, observer, and storage operation. Preserve draft text after failure and report actual persistence. Clean up active work when the widget is destroyed.

## Use real assets with provenance

When the brief calls for public artwork, photographs, icons, avatars, or audio, choose licensed assets that serve the task. Verify the source and terms, retain required notices, and record author, source URL, license URL, local path, and any transformation in an asset inventory. A public download alone does not establish permission.

Prefer locally vendored assets over hidden hotlink dependencies. Reserve image dimensions, size derivatives for their display, and load audio deliberately. Keep attribution and license material with copies and exports when required. Describe sample media honestly; do not attach a fictional commercial artist to unrelated audio or imply an asset provider endorses the product.

Treat outside design libraries and tour tools as references unless they are actually installed. Reuse the host's existing primitives before adding a dependency for a single transition or coach.

## Verify the composed experience

1. Operate every native control and confirm it does not also open or dismiss the inspector. Click nested icon elements as well as button backgrounds when the control replaces its content. Check the dedicated Inspect path with keyboard and touch.
2. Complete one full lesson path, including Code, Design guide, close, and Finish. Verify gating, feedback, Skip, Resume, and Replay without automatic media playback.
3. Change a draft or selected token, release a spring, or start available media, then repeatedly inspect, switch tabs, close, and use Back. For an iframe, confirm the same contentWindow, document, live control, and state remain; an unchanged iframe element alone is insufficient evidence. Confirm one lifecycle owner, focus restoration, and no accumulating work.
4. Test the actual error boundaries: blocked playback, unavailable storage, empty choices, completion, paused progress, and interrupted transitions.
5. Inspect narrow layout, enlarged text, requested light/dark themes through every study, actual photo contrast, reduced motion before and during an action, and representative screen-reader announcements. For mobile editors, check readable input sizing, preserved pinch zoom, floating-control reachability with the keyboard, and the viewport fallback. Capture observed states and separate simulated tests from real-device results.
6. Open the exported code independently and exercise a meaningful control. Verify helpers, assets, license notices, route behavior, and source/preview parity.
7. For multiple versions, change appearance during an active timer, media, or edited draft, then return. Confirm one state model, preserved values, correct selected semantics, and no duplicate work or hidden focus targets.
8. For floating guidance, minimize and reopen it, switch context, enter text, and open a modal. Exercise Follow cursor on/off, settling, edge clamping, reaching the avatar, and a click on an underlying control. Confirm touch, keyboard, editing, zoom, and reduced-motion paths dock it. Confirm no obscured primary action or stolen focus. Check hidden-page cleanup and reduced motion before and during a mascot reaction.
9. Record observed outcomes and untested conditions. Do not turn a visually convincing sample into a claim of production integration, universal accessibility conformance, or measured field performance.
