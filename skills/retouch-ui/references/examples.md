# Working examples

Open the [Playground](https://palcchi.github.io/retouch-ui/#/playground) to try 6 app widgets or switch to [UI studies](https://palcchi.github.io/retouch-ui/#/playground?collection=studies) for 10 focused mechanisms and Pip’s optional 9-lesson tour. The curated [catalogue](https://palcchi.github.io/retouch-ui/#/explore) contains 53 examples across 11 categories, including 6 app widgets with switchable compositions. Versions belong to their existing examples; they do not inflate the example count. Existing example and handbook links remain available.

Use each pattern directly. Playground Inspect actions or non-control card space open a shared view over the blurred board. Across the full Library, each title or Inspect link opens its live iframe in place inside the same dialog, preserving the browsing context. A floating navbar switches Preview, Get component, and Design guide. Preview keeps the live study itself as the active object; the guide explains anatomy, principles, adaptation, accessibility, performance, and scope. Pip is an original CSS/HTML circle with capsule eyes, subtle blinks, bounded gaze, and brief reactions. Its collapsed avatar can optionally follow a desktop mouse, then docks for reading, touch, editing, zoom, and reduced motion. Floating chat bubbles provide contextual guidance, while the optional lesson explains one observed interaction at a time.

Choose one relevant example first. Adapt it to the product’s existing tokens and content. Keep one coherent interaction in a focused stage, combine compatible patterns when they clarify the task, and preserve keyboard, touch, interruption, and reduced-motion behavior. Use the experiential-library recipe only when the brief calls for this kind of playground; preserve other successful library layouts.

The Playground and Library support light and dark themes across the shell, studies, previews, and floating help. Mobile editable fields use at least 16 CSS px, and the page preserves user pinch zoom. The floating controls use visualViewport as a progressive enhancement for a reduced visible area during text entry; keep a usable CSS fallback, separate zoom from keyboard heuristics, and verify real-device behavior before claiming it. See DEVELOPMENT.md and the optional experiential recipe for theme, focus, and viewport checks.

## Contents

- [Interaction studies](#interaction-studies--7)
- [App widgets](#app-widgets--6)
- [Motion](#motion--5)
- [Components](#components--8)
- [Layouts](#layouts--6)
- [Foundations](#foundations--4)
- [Flows](#flows--4)
- [States](#states--4)
- [Accessibility](#accessibility--3)
- [UX practice](#ux-practice--3)
- [Quality](#quality--3)
- [Pattern-study scope](#pattern-study-scope)
- [App-widget versions](#app-widget-versions)
- [App-widget scope](#app-widget-scope)
- [Source and asset contract](#source-and-asset-contract)

### Interaction studies — 7

- [An action becomes a space](https://palcchi.github.io/retouch-ui/#/playground?sample=study-morph) — The same Create capsule physically opens into an editable composer and returns to its original shape.
- [Pull, then let go](https://palcchi.github.io/retouch-ui/#/playground?sample=study-spring) — A directly manipulated puck returns with a real spring, using two distinct damping presets.
- [One set, two arrangements](https://palcchi.github.io/retouch-ui/#/playground?sample=study-layout) — Three persistent items move between Grid and List through measured layout animation.
- [A save that answers](https://palcchi.github.io/retouch-ui/#/playground?sample=study-feedback) — An explicit local save moves through pending, success, error, and undo without losing its meaning.
- [Progress you can read](https://palcchi.github.io/retouch-ui/#/playground?sample=study-progress) — A precise SVG ring, numeric value, and four markers advance from the same explicit progress state.
- [A dock that responds](https://palcchi.github.io/retouch-ui/#/playground?sample=study-dock) — Four tools magnify near the pointer, keep a persistent selection, and change a live canvas specimen.
- [A little more depth](https://palcchi.github.io/retouch-ui/#/playground?sample=study-stack) — A stack of original design notes supports next, previous, keyboard input, and horizontal swipes.

### App widgets — 6

- [Focus timer](https://palcchi.github.io/retouch-ui/#/playground?sample=app-focus) — A real countdown with pause, resume, duration selection, and reset. Three compositions preserve the same working state.
- [Today’s tasks](https://palcchi.github.io/retouch-ui/#/playground?sample=app-tasks) — A compact checklist with a real completion count and progress indicator. Three compositions preserve the same working state.
- [Glass weather](https://palcchi.github.io/retouch-ui/#/playground?sample=app-weather) — A frosted forecast over a licensed Alpine landscape, with real day and temperature-unit controls. Three compositions preserve the same working state.
- [Activity calendar](https://palcchi.github.io/retouch-ui/#/playground?sample=app-calendar) — A dark monthly habit calendar with date selection, keyboard navigation, and completion states. Three compositions preserve the same working state.
- [Audio player](https://palcchi.github.io/retouch-ui/#/playground?sample=app-music) — A real local audio player with play, pause, seek, and two tracks. Three compositions preserve the same working state.
- [Quick note](https://palcchi.github.io/retouch-ui/#/playground?sample=app-notes) — A small editable note with explicit local saving and a recoverable storage error. Three compositions preserve the same working state.

### Motion — 5

- [Morphing share button](https://palcchi.github.io/retouch-ui/#/example/shape-morph) — One button changes its actual geometry into an action panel, then springs back.
- [Shared element](https://palcchi.github.io/retouch-ui/#/example/shared-element) — The same icon moves from a compact row into its detail view through FLIP.
- [Drag & reorder](https://palcchi.github.io/retouch-ui/#/example/drag-reorder) — Reorder three items with drag lift, FLIP movement, or equivalent move buttons.
- [Magnetic app dock](https://palcchi.github.io/retouch-ui/#/example/dock-magnification) — Recognizable app marks magnify smoothly on proximity, with the same response on keyboard focus.
- [Refractive glass](https://palcchi.github.io/retouch-ui/#/example/liquid-distortion) — A lens bends a scene and separates color at the rim behind a crisp floating toolbar.

### Components — 8

- [Buttons with a clear job](https://palcchi.github.io/retouch-ui/#/example/button-family) — Compare action hierarchy, loading, disabled, destructive, and reversible button states.
- [Forms that help you finish](https://palcchi.github.io/retouch-ui/#/example/form-fields) — Complete a labeled form, reveal a password, and recover from specific validation errors.
- [One space, related views](https://palcchi.github.io/retouch-ui/#/example/tabs-segments) — Switch related panels with a clear active state and complete tab keyboard behavior.
- [A focused moment](https://palcchi.github.io/retouch-ui/#/example/dialog-sheet) — Edit a workspace in a modal or sheet and return to the original context.
- [Useful data, less noise](https://palcchi.github.io/retouch-ui/#/example/data-table) — Filter, sort, select, archive, and restore rows in a semantic data table.
- [Find your next action](https://palcchi.github.io/retouch-ui/#/example/command-search) — Search local commands, move through results, and execute a real example action.
- [Tooltip, popover & menu](https://palcchi.github.io/retouch-ui/#/example/contextual-overlays) — Compare three overlays with different content, focus, and interaction contracts.
- [Custom dropdown, complete](https://palcchi.github.io/retouch-ui/#/example/custom-select) — Assign a task through a custom select with typeahead, disabled choices, an empty state, and a touch-friendly popup.

### Layouts — 6

- [Dashboard shell](https://palcchi.github.io/retouch-ui/#/example/dashboard-shell) — An adaptive sidebar keeps navigation close while protecting the working area.
- [Editorial rhythm](https://palcchi.github.io/retouch-ui/#/example/editorial-layout) — Adjust typography and spacing density while preserving a readable editorial rhythm.
- [Master & detail](https://palcchi.github.io/retouch-ui/#/example/master-detail) — Select an item while preserving list context, with a single-panel flow on small screens.
- [Thumb-friendly navigation](https://palcchi.github.io/retouch-ui/#/example/mobile-navigation) — Bottom navigation preserves inputs and selections across primary destinations.
- [Bento grid](https://palcchi.github.io/retouch-ui/#/example/bento-grid) — Arrange widgets by priority with task data shared across the composition.
- [Resizable split pane](https://palcchi.github.io/retouch-ui/#/example/split-pane) — Resize list and detail space with pointer dragging or the keyboard separator.

### Foundations — 4

- [Semantic colors](https://palcchi.github.io/retouch-ui/#/example/semantic-colors) — Change one token and watch actions, selection, and status follow it.
- [Type & hierarchy](https://palcchi.github.io/retouch-ui/#/example/type-scale) — Compare body size, leading, tracking, and heading weight on realistic text.
- [Spacing & grid](https://palcchi.github.io/retouch-ui/#/example/spacing-grid) — Change the spacing unit and column count to compare density and grouping.
- [Border, radius & depth](https://palcchi.github.io/retouch-ui/#/example/surface-hierarchy) — Control boundaries, corners, and elevation independently on a small dialog-like surface.

### Flows — 4

- [Onboarding, at your pace](https://palcchi.github.io/retouch-ui/#/example/onboarding-flow) — Three focused steps include validation, back navigation, and a final review.
- [A considered checkout](https://palcchi.github.io/retouch-ui/#/example/checkout-flow) — Review an order, change shipping, and complete a simulation without a real payment.
- [Kanban board](https://palcchi.github.io/retouch-ui/#/example/kanban-board) — Move work between stages by dragging, selecting a destination, or using the keyboard, with undo.
- [Autosave & draft recovery](https://palcchi.github.io/retouch-ui/#/example/autosave-draft) — Keep local drafts, show saving state, recover versions, and handle unavailable storage.

### States — 4

- [Every state matters](https://palcchi.github.io/retouch-ui/#/example/async-states) — Test loading, success, empty, and error states within one complete flow.
- [Helpful validation](https://palcchi.github.io/retouch-ui/#/example/validation-recovery) — Explain errors beside their inputs, preserve values, and guide the correction.
- [Act, then undo](https://palcchi.github.io/retouch-ui/#/example/optimistic-undo) — Lightweight actions respond immediately with an explicit undo path and no timeout.
- [Search with a way back](https://palcchi.github.io/retouch-ui/#/example/search-states) — Search includes the initial list, matching results, no results, and a reset path.

### Accessibility — 3

- [Keyboard & focus](https://palcchi.github.io/retouch-ui/#/example/keyboard-focus) — Complete a short form and dialog flow without using a pointer.
- [Contrast lab](https://palcchi.github.io/retouch-ui/#/example/contrast-lab) — Calculate the actual relative-luminance contrast of two solid sRGB colors.
- [Motion, on your terms](https://palcchi.github.io/retouch-ui/#/example/reduced-motion) — Reduce visual travel while keeping the task result and feedback clear.

### UX practice — 3

- [Heuristic repair lab](https://palcchi.github.io/retouch-ui/#/example/heuristic-review) — Inspect ten usability concerns by repairing a small interface in context.
- [Information architecture lab](https://palcchi.github.io/retouch-ui/#/example/information-architecture) — Sort content into categories and test whether the labels suggest the right destination.
- [Writing & task evidence](https://palcchi.github.io/retouch-ui/#/example/writing-metrics-lab) — Compare actionable interface copy and calculate task outcomes from editable example runs.

### Quality — 3

- [A layout that listens](https://palcchi.github.io/retouch-ui/#/example/responsive-lab) — Change the actual container width and watch the component adapt to available space.
- [A review you can trust](https://palcchi.github.io/retouch-ui/#/example/visual-qa) — A persisted manual checklist records honest progress and review notes.
- [Charts with a table](https://palcchi.github.io/retouch-ui/#/example/accessible-charts) — Compare bar, line, and area views of the same labeled dataset, with a complete table alternative.

## Pattern-study scope

The studies demonstrate morphing, physical springs, typography, layout, feedback, progress, glass, dock interaction, stacked cards, and semantic tokens. The morph draft is retained in the mounted instance; feedback and tool selection use browser-local storage. The progress ring advances through explicit local steps and does not claim to measure an upload or server job. Pip and the study geometry are original HTML/CSS/SVG; utility icons use licensed Phosphor symbols. Keep preview summaries concise and place detailed adaptation and scope guidance in the design guide.

Refine compact studies around one focal object, a usable control area, and feedback tied to actual state. The type specimen, spring ruler, progress steps, selected-tool preview, and named token roles make their mechanisms easier to inspect. Keep the small board view useful as well as the expanded view; fit labels, controls, focus, and recovery before adding detail.

## App-widget versions

Each app widget offers named compositions for the same task and state. Switch versions without resetting its timer, playback, selection, or draft. The variants change the arrangement or focal visualization, and keep the working controls available in the preview and standalone example.

| Widget | Versions |
|---|---|
| [Wi-Fi control](https://palcchi.github.io/retouch-ui/#/playground?sample=app-connectivity) | **Signal**: A large connection symbol and direct power control.<br>**Radar**: Concentric signal rings make the connection the focal point.<br>**Panel**: A split control-panel composition keeps status beside the switch. |
| [Flight status](https://palcchi.github.io/retouch-ui/#/playground?sample=app-flight) | **Boarding**: A compact boarding pass with a perforated route divider.<br>**Journey**: A route-first view connects departure, destination, and progress.<br>**Gate**: An oversized gate marker makes the next step unmistakable. |
| [Walking activity](https://palcchi.github.io/retouch-ui/#/playground?sample=app-activity) | **Route**: A schematic route and live sample walking controls.<br>**Metrics**: Distance and supporting metrics lead a clean performance layout.<br>**Trail**: A trail-card composition pairs the route with a dark data panel. |
| [Focus timer](https://palcchi.github.io/retouch-ui/#/playground?sample=app-focus) | **Dial**: A circular countdown puts remaining time at the center.<br>**Digits**: Large numerals lead a stripped-back timer.<br>**Session**: A segmented session strip makes elapsed time tangible. |
| [Today’s tasks](https://palcchi.github.io/retouch-ui/#/playground?sample=app-tasks) | **Checklist**: A familiar checklist keeps every action within reach.<br>**Board**: Three individual task tiles form a miniature task board.<br>**Progress**: A completion dial pairs an overall result with editable tasks. |
| [Meeting room](https://palcchi.github.io/retouch-ui/#/playground?sample=app-meeting) | **Stage**: Three faces share a calm, centered meeting stage.<br>**Tiles**: Individual participant tiles make each person distinct.<br>**Room**: An audio-room composition groups the conversation around one speaker. |
| [Glass weather](https://palcchi.github.io/retouch-ui/#/playground?sample=app-weather) | **Landscape**: A licensed Alpine photograph frames a readable forecast.<br>**Forecast**: Large temperature and a four-day strip on a neutral surface.<br>**Climate**: A split weather console emphasizes wind, humidity, and conditions. |
| [Activity calendar](https://palcchi.github.io/retouch-ui/#/playground?sample=app-calendar) | **Month**: A complete month with selected and completed activity dates.<br>**Heatmap**: A compact activity matrix leads with completed days.<br>**Planner**: A selected-day focus and one-week strip support the next action. |
| [Audio player](https://palcchi.github.io/retouch-ui/#/playground?sample=app-music) | **Vinyl**: A tactile record presentation around a real audio preview.<br>**Studio**: Album art and controls form a compact player console.<br>**Wave**: A waveform-shaped progress display puts playback first. |
| [Team profiles](https://palcchi.github.io/retouch-ui/#/playground?sample=app-team) | **People**: Three face-forward profiles invite a closer look.<br>**List**: An efficient directory shows role and availability together.<br>**Orbit**: An informal group composition makes the people the focal point. |
| [Charging control](https://palcchi.github.io/retouch-ui/#/playground?sample=app-charging) | **Gauge**: A calibrated arc makes current charge easy to scan.<br>**Cells**: Ten charge cells show a bounded charging simulation.<br>**Battery**: A large battery vessel pairs amount with remaining time. |
| [Quick note](https://palcchi.github.io/retouch-ui/#/playground?sample=app-notes) | **Paper**: A ruled page turns a quick thought into a tangible note.<br>**Journal**: A calendar stamp and editorial text frame a daily entry.<br>**Index**: A numbered index card makes one small idea feel collected. |

## App-widget scope

The Playground and Library feature 6 app widgets. The earlier widgets still open through their direct links. The focus countdown measures elapsed time and the music player plays a real licensed sample clip. Weather and flight details are fixed sample data. Connection and meeting controls update local interface state without changing the device network, starting a call, or accessing a microphone or camera. Activity and charging progress are labeled simulations. Tasks, calendar records, profiles, and notes are local examples with explicit save boundaries. Do not infer provider, account, sensor, or hardware integration from a convincing preview.

## Source and asset contract

Examples contain independent HTML, CSS, and a serialized setup function. Setup cannot close over module variables. Native studies and app widgets accept a scoped root, abort signal, and announcement callback, return cleanup, and also initialize without arguments in standalone documents. Keep preview and export behavior aligned. Include the actual runtime helpers in standalone code. Use the repository’s DEVELOPMENT.md for the complete authoring contract.

Full HTML exports include the markup, styles, setup, shared runtime, and licensed Geist font. Native study and app-widget exports also embed the Phosphor symbol sprite with its MIT notice. The retained app widgets link their image and audio media from the published Retouch UI library and require network access for those media. For an offline derivative, vendor or embed its required media, adjust URLs, and retain the required notices. Original Retouch UI material is provided under the custom Retouch UI Attribution License 1.0. Keep its copyright and full license notice; public products include one readable linked Built with Retouch UI credit. Third-party terms continue to apply separately.

Consult the [asset credits](https://palcchi.github.io/retouch-ui/docs/asset-credits.md) and [asset manifest](https://palcchi.github.io/retouch-ui/assets/playground/manifest.json) for original publishers, source URLs, licenses, and modifications to the retained public assets. Pip does not use the retained legacy Robot image. Use [Experiential library](experiential-library.md) for the optional board, shared view, and lesson contract. A font embedded in an export must retain its accompanying license.
