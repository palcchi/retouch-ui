# Guided playground design brief

## Purpose and scope

Let a developer learn a complete interaction by trying it, inspecting the exact component, and reading a short explanation of its design. The playground combines twelve composed app widgets with an optional mascot-led lesson. It extends the existing catalogue; established example, handbook, source, and export routes remain available.

Use the supplied IMG_6286 and IMG_6287 as composition references for a lively board, an approachable guide, and a focused inspector. Treat their visual direction as specific to this experience. Keep the surrounding library quiet and readable, with English used consistently in controls, instruction, status, accessible names, source notes, and documentation.

The central loop is **try a control → inspect the component → understand the choice → return and try again**. Working widgets are the content. The mascot helps someone discover them without adding a second navigation system.

## Hierarchy and board composition

Use a restrained page heading, one sentence of orientation, and a visible way to start or resume the lesson. Give the board most of the available space. Keep lesson progress secondary to the active widget and its next action.

Build the bento board with CSS Grid, intrinsic minimums, and a coherent gap. Vary spans to fit content: weather, media, notes, and meeting context can use more room; connection, focus, and charging can remain compact. Avoid making every card the same miniature settings panel. Each should look and behave like a complete fragment of the relevant application.

Group the twelve widgets into a readable visual rhythm:

| Group | Widgets | Composition purpose |
|---|---|---|
| Connect and coordinate | Connectivity, flight, meeting, team | Mix concise status with recognizable people and travel context. |
| Work and make progress | Focus, tasks, calendar, notes | Keep each primary action and its result visible together. |
| Read and listen | Weather, music, activity, charging | Use image, sound, and quantitative change only where they explain the state. |

These groups guide balance, not a compulsory desktop row order. Keep DOM, reading, and keyboard order aligned. Collapse spans as the viewport narrows and use one column when controls need the space. Do not scale a wide board down as an image, hide necessary actions, or mask overflow.

Use color and material inside the widgets: glass belongs to Weather; an activity accent can explain progress; a note surface can suggest writing. The shell should support their comparison. Keep text readable against the actual image and surface in both themes.

## Inspect without breaking the widget

Each board article has `.pg-card[data-widget-id="app-…"]`. Its `.pg-widget` holds the working DOM. A dedicated `[data-inspect-widget="app-…"]` button is the keyboard and touch entry point. Clicking non-control card space may open the same inspector.

Background inspection must exclude `button`, `a`, `input`, `select`, `textarea`, `label`, `summary`, editable content, explicit interactive roles, and `[data-no-inspect]`. A click that operates a control must perform that action once and leave the inspector closed. Ignore inspection after a drag or a text selection. Do not nest interactive controls inside a clickable button or link, and do not lay a transparent link over the card.

Open a native modal dialog with an accessible title. Blur or dim the board only while the dialog is active; preserve an adequate opaque fallback. The board is inert while the inspector is modal. Move the mascot coach into the dialog's own slot so its instruction and controls remain available within that focus boundary.

Preserve the identity of the selected widget. Move the existing `.pg-widget` between board and preview containers, using a placeholder to reserve its board geometry. Do not serialize and remount a live music player, text editor, or countdown just to enlarge it. Animate the same recognizable object where supported, with an immediate or short opacity fallback. The final DOM placement and focus restoration must not depend on an animation ending.

Close through the visible button, Escape, or the defined Back behavior. Restore the card to its placeholder and return focus to the original Inspect control, or to the next sensible control if that opener no longer exists. Preserve the board's scroll position and widget state.

## Three capsule tabs

Keep the inspector tabs visually grouped but implement their real semantics. Use one tablist, three tabs, and their associated tabpanels. Only the active tab belongs to the ordinary Tab sequence. Arrow keys move among tabs; Home and End reach the first and last. Keep automatic selection limited to panels that can appear without disruptive delay.

| Tab | Stable selector | Content contract |
|---|---|---|
| Preview | `[data-inspector-tab="preview"]` | The original working widget, with enough room for its useful state. |
| Code | `[data-inspector-tab="code"]` | The actual markup, styles, setup, and required helpers used by that widget. Copy and export must preserve behavior. |
| Design guide | `[data-inspector-tab="guide"]` | A summary, anatomy, principles, application context, accessibility, performance, and a small challenge. |

The guide uses `widgetLessons` from `src/playground-learning.js`. Principles use the existing `{title, body}` convention. Related IDs point to established library examples, allowing a learner to move from the composed widget to a focused mechanism.

The shell owns the URL format for `{widgetId, tab}`. Direct links, refresh, Back, and closing must produce deliberate states. A tab change should not create another widget instance or discard the current draft. App-study HTML downloads embed the runtime, Geist, and licensed Phosphor sprite; images and audio remain linked from the published asset base and require network access. For an offline bundle, vendor those media, update the URLs, and retain their notices.

## Models and truthful state

The widget owns its state and emits `retouch:widget-action` after a meaningful transition. At the shell boundary, identify both the widget and action; include the specific payload below. The tutorial observes these transitions. It does not replace the native widget handlers or manufacture their results.

| Widget | State and actions | Honest scope and recovery |
|---|---|---|
| `app-connectivity` | Availability and selected network; `wifi-toggle {enabled}`, `network-select {network}`. Start the lesson with Wi-Fi off. | Local UI state only. No device network, credentials, or operating-system setting is changed. |
| `app-flight` | Local boarded state; `boarding-toggle`. | Fixed sample itinerary. No booking, live flight status, airline check-in, or passenger system is contacted. |
| `app-activity` | Elapsed walk time, derived sample distance and steps, and running/paused state; `walk-start`, `walk-pause`. | A real elapsed timer with illustrative metrics, not sensor data or a measure of real physical activity. Preserve values when paused. |
| `app-focus` | Initial duration, remaining time, running/paused/complete state; `focus-start`, `focus-pause`, `focus-reset {remaining}`. | Real elapsed countdown. Derive time from one clock or deadline; avoid drift from counting render ticks. |
| `app-tasks` | Independent task completion; `task-toggle`. | Local task list. Derive progress from task states and keep completion reversible. |
| `app-meeting` | Joined state, microphone intent, camera intent; `join-toggle`, `mic-toggle`, `camera-toggle`. | Local meeting controls. No call, permission request, microphone capture, camera capture, or participant notification. |
| `app-weather` | Selected forecast day and displayed unit; `unit-change`, `day-select`. | Fixed sample data. Derive unit conversion from a stable value and retain the selected day. |
| `app-calendar` | Selected date and a set of completed date identities; `date-select {date}`, `completion-toggle {date, completed}`. Start the selected day incomplete. | Local completion record. Selection and completion are distinct; date identity must survive changes of selection. |
| `app-music` | Media readiness, playing/paused/ended, current time, duration, muted state; `play`, `pause`, `seek {seconds}`, `mute-toggle {muted}`. | Real local licensed audio. Emit `play` only when playback starts or `play()` succeeds. Handle blocked playback, loading failure, and end of track. |
| `app-team` | Selected profile; `profile-select`. | Illustrative names, roles, availability, and licensed avatar images. No claim of real presence or affiliation. |
| `app-charging` | Bounded simulated percentage and charging/paused/full state; `charge-toggle`. | Local simulation. No device battery reading or hardware control. Stop updates at full charge and when paused. |
| `app-notes` | Draft, dirty state, saved snapshot, and save outcome; `note-save`. | Preserve text on failure. Say “saved locally” only after a successful browser-storage write; otherwise explain session-only retention. |

Keep each timer, audio element, listener set, and storage boundary owned by one widget lifecycle. Moving into the inspector preserves that lifecycle. Destroying or replacing a widget cleans up its active work. Reload behavior must be explicit; do not imply account persistence for local state.

## Mascot onboarding

Use the licensed Fluent Emoji Robot artwork as the friendly guide named Orbit, without implying Microsoft endorsement. Keep its explanation in real text and allow the art to be decorative. A brief response to success is sufficient; avoid an idle loop, compulsory sound, or constant movement beside the active control.

The optional lesson is exported as `playgroundLessons`. Every item has `id`, `title`, `message`, `widgetId`, `targetSelector`, `completion`, and `success`, with an optional `titleShort`. The completion type is `widget`, `inspector`, `tab`, or `close`.

| Step | Learner action | Completion contract |
|---|---|---|
| 1. Wi-Fi | Turn on the sample Wi-Fi control. | `widget` / `wifi-toggle` on `app-connectivity`. |
| 2. Audio | Play the real sample clip. | `widget` / `play` on `app-music`, after successful playback. |
| 3. Inspect | Open the Weather inspector. | `inspector` for `app-weather`. |
| 4. Code | Select Code. | `tab` / `code` in that inspector. |
| 5. Design | Select Design guide. | `tab` / `guide` in that inspector. |
| 6. Board | Close the inspector. | `close` / `inspector-close`. |
| 7. Calendar | Complete the selected day. | `widget` / `completion-toggle` on `app-calendar`. |
| 8. Focus | Start the countdown. | `widget` / `focus-start` on `app-focus`. |
| 9. Finish | Finish and continue exploring. | `close` / `finish` through `[data-tour-finish]`. |

Show one action at a time. Observe the current step's matching widget and action; unrelated events must not complete it. Reveal concise success feedback, then unlock Next. Do not advance automatically, start audio automatically, or turn an unrelated control into a tour button.

Provide Start, Resume, Replay, and Skip as appropriate. Skipping must leave the board usable and preserve work. Resume from a valid step and reconcile already-completed state instead of requiring an awkward reversal solely to trigger an event. A replay may reset lesson progress; make any reset of widget state explicit and separate. Keep completion acknowledgments out of repetitive live announcements.

Position the coach beside the target without covering it. Scroll a target into view only when necessary and preserve a comfortable gap for focus rings. If a target is temporarily unavailable, provide a clear recovery or Skip path. Do not send the learner through nested dialogs or a sequence of confirmation screens.

## Motion and accessibility

Use motion to preserve card identity, acknowledge a state change, or explain the relation between board and inspector. Keep transitions interruptible. Read reduced-motion preference at the time of interaction; if it changes during motion, settle into the correct final state. Reduced motion retains every control, result, and lesson transition.

Use native buttons, checkboxes, radios, selects, ranges, and text fields wherever they fit. Give icon-only actions explicit names; keep visible labels for unfamiliar actions. Provide a visible focus ring over glass, colored surfaces, and images. Maintain comfortable touch targets and a logical DOM order.

Use the native dialog's focus containment and inert background. Do not implement a second competing focus trap for the mascot. Escape closes the inspector, and focus returns meaningfully. Where a calendar uses native date buttons, do not add a partial ARIA grid that promises unsupported keyboard behavior.

Reserve polite live regions for concise state changes and lesson results. Do not announce every countdown second, media time update, or simulated percentage. Errors must remain visible and describe what can be done next. Audio begins only after user intent and remains pausable.

Test actual foreground/background pairs rather than assuming glass, a dark theme, or an automated checker makes the result accessible. Check narrow reflow, text enlargement, forced colors, keyboard navigation, and a representative screen-reader path. Record untested conditions honestly.

## Licensed assets and provenance

Use the vendored files and retain their notices. The authoritative inventory is [asset credits](asset-credits.md) and the machine-readable [asset manifest](../assets/playground/manifest.json). Those files define exact source versions, authors, transformations, and local filenames.

| Use | Vendored asset | Public source and license |
|---|---|---|
| Mascot, avatars, headphones | `robot-3d.png`, `avatar-woman.png`, `avatar-man.png`, `avatar-person.png`, `headphones-3d.png` | [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji), under the [MIT license](https://github.com/microsoft/fluentui-emoji/blob/main/LICENSE). Preserve `licenses/Fluent-Emoji-MIT.txt`. |
| Interface icons | `phosphor-regular.svg` | [Phosphor Core](https://github.com/phosphor-icons/core), version 2.1.1, under the [MIT license](https://github.com/phosphor-icons/core/blob/main/LICENSE). Preserve its vendored notice. |
| Weather photograph | `weather-landscape.webp` | Simon Joseph, “A quiet morning in the French Alpes,” [source photograph](https://unsplash.com/photos/a-mountain-range-with-a-lake-in-the-foreground-cNdZ4S5O8A4), under the [Unsplash License](https://unsplash.com/license). Credit the photographer in the inventory; the local derivative is resized and cropped. |
| Real audio preview | `audio-preview.mp3` | [Samplelib ten-second MP3 sample](https://samplelib.com/sample-mp3.html), under [Samplelib's license terms](https://samplelib.com/license.html). Present it as a sample melody, without a fictional commercial artist or album claim. |

Load these files from the project, with correct dimensions and sensible loading behavior. Avoid hotlinked assets as hidden runtime dependencies. Keep license and attribution information with copied or exported materials when their terms require it.

Useful external design references are [Magic UI's bento composition](https://magicui.design/docs/components/bento-grid), [Motion's layout animation guidance](https://motion.dev/docs/react-layout-animations), [Driver.js tour examples](https://driverjs.com/docs/basic-usage), and [Intro.js tour examples](https://introjs.com/docs/tour/examples/hello-world). These are references, not installed dependencies or affiliation claims.

## QA acceptance

Treat these as acceptance checks to execute, not as claims of a completed audit:

1. All twelve cards expose useful controls and an independent Inspect action. Clicking a native control never opens the inspector as an accidental second action.
2. Complete all nine lessons with pointer and keyboard. Next unlocks only after the matching result. Skip, Resume, Replay, and Finish behave predictably without forced playback or automatic advancement.
3. Open Weather, switch Preview → Code → Design guide, close, and use Back. Verify focus, route, scroll position, selected day, and unit survive the expected transitions.
4. Start audio and the focus timer, edit a note, then inspect and close those cards repeatedly. Check DOM identity, single playback, single timer ownership, and retained text.
5. Exercise play rejection or missing audio, note storage failure, timer completion, all tasks complete, charging paused/full, Wi-Fi off, and calendar completion on two different dates. Preserve useful state and offer recovery.
6. Inspect approximately 320, 390, 768, 1024, and 1440 CSS px widths with text enlargement. The active target, coach, inspector controls, and tab captions remain reachable without page-level horizontal overflow.
7. Check light and dark surfaces, actual image contrast, reduced motion before and during an action, keyboard focus, and representative screen-reader announcements. Record any condition not exercised.
8. Verify the audio is audible after Play and controllable through pause, seek, mute, and end-of-track. Verify no audio starts on page load, inspector open, tab selection, or tutorial replay.
9. Compare the code/export with the working widget. Open an export in a fresh document and verify its helpers, embedded icons, linked media, controls, and required license notices. Confirm the network requirement for image and audio assets is disclosed.
10. Confirm all local asset URLs succeed, the credit inventory matches shipped files, and repeated inspection does not accumulate listeners, timers, audio elements, or unbounded animation work.

Report observed results and remaining limitations. A complete local sample is not a claim of a production weather provider, network manager, airline system, meeting service, fitness tracker, or hardware integration.
