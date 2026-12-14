# Working examples

Open the [Playground](https://palcchi.github.io/retouch-ui/#/playground) to try 12 app widgets or switch to [UI studies](https://palcchi.github.io/retouch-ui/#/playground?collection=studies) for 10 focused mechanisms and Pip’s optional 9-lesson tour. The full [catalogue](https://palcchi.github.io/retouch-ui/#/explore) contains 112 examples across 11 categories, including 12 app widgets with 36 switchable compositions. Versions belong to their existing examples; they do not inflate the example count. Existing example and handbook links remain available.

Use each pattern directly. Playground Inspect actions or non-control card space open a shared view over the blurred board. Across the full Library, each title or Inspect link opens its live iframe in place inside the same dialog, preserving the browsing context. A floating navbar switches Preview, Get component, and Design guide. Preview keeps the live study itself as the active object; the guide explains anatomy, principles, adaptation, accessibility, performance, and scope. Pip is an original CSS/HTML circle with capsule eyes, subtle blinks, bounded gaze, and brief reactions. Its collapsed avatar can optionally follow a desktop mouse, then docks for reading, touch, editing, zoom, and reduced motion. Floating chat bubbles provide contextual guidance, while the optional lesson explains one observed interaction at a time.

Choose one relevant example first. Adapt it to the product’s existing tokens and content. Keep one coherent interaction in a focused stage, combine compatible patterns when they clarify the task, and preserve keyboard, touch, interruption, and reduced-motion behavior. Use the experiential-library recipe only when the brief calls for this kind of playground; preserve other successful library layouts.

The Playground and Library support light and dark themes across the shell, studies, previews, and floating help. Mobile editable fields use at least 16 CSS px, and the page preserves user pinch zoom. The floating controls use visualViewport as a progressive enhancement for a reduced visible area during text entry; keep a usable CSS fallback, separate zoom from keyboard heuristics, and verify real-device behavior before claiming it. See DEVELOPMENT.md and the optional experiential recipe for theme, focus, and viewport checks.

## Contents

- [Interaction studies](#interaction-studies--10)
- [App widgets](#app-widgets--12)
- [Motion](#motion--24)
- [Components](#components--17)
- [Layouts](#layouts--11)
- [Foundations](#foundations--7)
- [Flows](#flows--8)
- [States](#states--6)
- [Accessibility](#accessibility--4)
- [UX practice](#ux-practice--8)
- [Quality](#quality--5)
- [Pattern-study scope](#pattern-study-scope)
- [App-widget versions](#app-widget-versions)
- [App-widget scope](#app-widget-scope)
- [Source and asset contract](#source-and-asset-contract)

### Interaction studies — 10

- [An action becomes a space](https://palcchi.github.io/retouch-ui/#/playground?sample=study-morph) — The same Create capsule physically opens into an editable composer and returns to its original shape.
- [Pull, then let go](https://palcchi.github.io/retouch-ui/#/playground?sample=study-spring) — A directly manipulated puck returns with a real spring, using two distinct damping presets.
- [Type, with intention](https://palcchi.github.io/retouch-ui/#/playground?sample=study-type) — Choose Aa, Ag, or Rr and tune a live type specimen with independent size and weight controls.
- [One set, two arrangements](https://palcchi.github.io/retouch-ui/#/playground?sample=study-layout) — Three persistent items move between Grid and List through measured layout animation.
- [A save that answers](https://palcchi.github.io/retouch-ui/#/playground?sample=study-feedback) — An explicit local save moves through pending, success, error, and undo without losing its meaning.
- [Progress you can read](https://palcchi.github.io/retouch-ui/#/playground?sample=study-progress) — A precise SVG ring, numeric value, and four markers advance from the same explicit progress state.
- [A material with a purpose](https://palcchi.github.io/retouch-ui/#/playground?sample=study-glass) — A rounded lens bends the scene with subtle red and blue fringing while foreground type stays sharp. Refraction, blur, and contrast are independent controls.
- [A dock that responds](https://palcchi.github.io/retouch-ui/#/playground?sample=study-dock) — Four tools magnify near the pointer, keep a persistent selection, and change a live canvas specimen.
- [A little more depth](https://palcchi.github.io/retouch-ui/#/playground?sample=study-stack) — A stack of original design notes supports next, previous, keyboard input, and horizontal swipes.
- [One token, many roles](https://palcchi.github.io/retouch-ui/#/playground?sample=study-tokens) — Semantic color sets recolor a real miniature interface while preserving readable pairs.

### App widgets — 12

- [Wi-Fi control](https://palcchi.github.io/retouch-ui/#/playground?sample=app-connectivity) — A compact connectivity switch with a working sample-network disclosure. Three compositions preserve the same working state.
- [Flight status](https://palcchi.github.io/retouch-ui/#/playground?sample=app-flight) — A dark flight card that connects boarding state, timing, and progress. Three compositions preserve the same working state.
- [Walking activity](https://palcchi.github.io/retouch-ui/#/playground?sample=app-activity) — Walking statistics with an actual elapsed timer and an explicit sample route. Three compositions preserve the same working state.
- [Focus timer](https://palcchi.github.io/retouch-ui/#/playground?sample=app-focus) — A real countdown with pause, resume, duration selection, and reset. Three compositions preserve the same working state.
- [Today’s tasks](https://palcchi.github.io/retouch-ui/#/playground?sample=app-tasks) — A compact checklist with a real completion count and progress indicator. Three compositions preserve the same working state.
- [Meeting room](https://palcchi.github.io/retouch-ui/#/playground?sample=app-meeting) — A local meeting room with licensed 3D avatars and working join, mic, and camera states. Three compositions preserve the same working state.
- [Glass weather](https://palcchi.github.io/retouch-ui/#/playground?sample=app-weather) — A frosted forecast over a licensed Alpine landscape, with real day and temperature-unit controls. Three compositions preserve the same working state.
- [Activity calendar](https://palcchi.github.io/retouch-ui/#/playground?sample=app-calendar) — A dark monthly habit calendar with date selection, keyboard navigation, and completion states. Three compositions preserve the same working state.
- [Audio player](https://palcchi.github.io/retouch-ui/#/playground?sample=app-music) — A real local audio player with play, pause, restart, seek, and mute. Three compositions preserve the same working state.
- [Team profiles](https://palcchi.github.io/retouch-ui/#/playground?sample=app-team) — A small team roster with licensed 3D avatars and an inline profile view. Three compositions preserve the same working state.
- [Charging control](https://palcchi.github.io/retouch-ui/#/playground?sample=app-charging) — A bounded charging simulation with a working power switch and numeric progress. Three compositions preserve the same working state.
- [Quick note](https://palcchi.github.io/retouch-ui/#/playground?sample=app-notes) — A small editable note with explicit local saving and a recoverable storage error. Three compositions preserve the same working state.

### Motion — 24

- [Morphing share button](https://palcchi.github.io/retouch-ui/#/example/shape-morph) — One button changes its actual geometry into an action panel, then springs back.
- [Easing & motion](https://palcchi.github.io/retouch-ui/#/example/easing-lab) — Compare timing curves across sixteen motion primitives at a consistent duration.
- [Spring playground](https://palcchi.github.io/retouch-ui/#/example/spring-lab) — Tune physical stiffness, damping, and mass on an interruptible moving object.
- [Shared element](https://palcchi.github.io/retouch-ui/#/example/shared-element) — The same icon moves from a compact row into its detail view through FLIP.
- [Staggered list](https://palcchi.github.io/retouch-ui/#/example/stagger-reveal) — Three rows enter in a short sequence while the content remains immediately available.
- [Save, then confirm](https://palcchi.github.io/retouch-ui/#/example/micro-feedback) — A save button draws its checkmark after the local state has actually been updated.
- [Drag & reorder](https://palcchi.github.io/retouch-ui/#/example/drag-reorder) — Reorder three items with drag lift, FLIP movement, or equivalent move buttons.
- [Directional page transition](https://palcchi.github.io/retouch-ui/#/example/page-transition) — Three local views change with consistent direction, a crossfade, and managed focus.
- [Animated icons](https://palcchi.github.io/retouch-ui/#/example/animated-icons) — Three small state changes: menu to close, play to pause, and a drawn checkmark.
- [Rolling numbers](https://palcchi.github.io/retouch-ui/#/example/rolling-numbers) — Digits roll independently toward the new value without moving the surrounding layout.
- [Kinetic typography](https://palcchi.github.io/retouch-ui/#/example/kinetic-type) — A short line reveals through a mask, a restrained blur, or a small wave.
- [Magnetic button](https://palcchi.github.io/retouch-ui/#/example/magnetic-button) — A button gently follows the nearby pointer and returns to a stable resting position.
- [Inertia card stack](https://palcchi.github.io/retouch-ui/#/example/card-stack) — Swipe a restrained card stack; release velocity and distance determine the next snap.
- [Bounded parallax](https://palcchi.github.io/retouch-ui/#/example/scroll-parallax) — Two layers move at different speeds inside one clearly bounded scroll region.
- [SVG path morph](https://palcchi.github.io/retouch-ui/#/example/svg-path-morph) — A single SVG path interpolates between three compatible sets of control points.
- [Press & ripple](https://palcchi.github.io/retouch-ui/#/example/press-ripple) — A contained ripple begins at the point of contact, with an equivalent keyboard response.
- [3D tilt & flip](https://palcchi.github.io/retouch-ui/#/example/tilt-card) — A small perspective response follows the pointer; a deliberate flip reveals the reverse side.
- [A small celebration](https://palcchi.github.io/retouch-ui/#/example/confetti-burst) — A finite particle burst uses gravity, floor collisions, and a clear completed state.
- [Animated mesh](https://palcchi.github.io/retouch-ui/#/example/mesh-gradient) — Four soft color fields move inside a bounded tile and stop after one short cycle.
- [Light & shimmer](https://palcchi.github.io/retouch-ui/#/example/holographic-shimmer) — A restrained light band sweeps across a silver specimen while its content stays still.
- [Magnetic app dock](https://palcchi.github.io/retouch-ui/#/example/dock-magnification) — Recognizable app marks magnify smoothly on proximity, with the same response on keyboard focus.
- [Refractive glass](https://palcchi.github.io/retouch-ui/#/example/liquid-distortion) — A lens bends a scene and separates color at the rim behind a crisp floating toolbar.
- [Pull, release, refresh](https://palcchi.github.io/retouch-ui/#/example/pull-refresh) — A bounded pull gesture uses resistance, a release threshold, and an equivalent refresh button.
- [Peel & place](https://palcchi.github.io/retouch-ui/#/example/sticker-attachment) — A simple sticker lifts, moves, and settles onto a flat card with a brief corner fold.

### Components — 17

- [Buttons with a clear job](https://palcchi.github.io/retouch-ui/#/example/button-family) — Compare action hierarchy, loading, disabled, destructive, and reversible button states.
- [Forms that help you finish](https://palcchi.github.io/retouch-ui/#/example/form-fields) — Complete a labeled form, reveal a password, and recover from specific validation errors.
- [A choice, made clear](https://palcchi.github.io/retouch-ui/#/example/selection-controls) — Use radio choices, a switch, a checkbox, and a native select for different decisions.
- [One space, related views](https://palcchi.github.io/retouch-ui/#/example/tabs-segments) — Switch related panels with a clear active state and complete tab keyboard behavior.
- [More, when you need it](https://palcchi.github.io/retouch-ui/#/example/disclosure) — Reveal supporting information through native expandable sections.
- [A focused moment](https://palcchi.github.io/retouch-ui/#/example/dialog-sheet) — Edit a workspace in a modal or sheet and return to the original context.
- [Useful data, less noise](https://palcchi.github.io/retouch-ui/#/example/data-table) — Filter, sort, select, archive, and restore rows in a semantic data table.
- [Find your next action](https://palcchi.github.io/retouch-ui/#/example/command-search) — Search local commands, move through results, and execute a real example action.
- [Searchable combobox](https://palcchi.github.io/retouch-ui/#/example/combobox-filter) — Search, navigate by keyboard, and choose one workspace.
- [Tooltip, popover & menu](https://palcchi.github.io/retouch-ui/#/example/contextual-overlays) — Compare three overlays with different content, focus, and interaction contracts.
- [Toast with undo](https://palcchi.github.io/retouch-ui/#/example/toast-feedback) — Confirm a local action with persistent undo and a recovery path after dismissal.
- [Verification code](https://palcchi.github.io/retouch-ui/#/example/verification-code) — Present six visual slots over one input with paste and autofill support.
- [File upload states](https://palcchi.github.io/retouch-ui/#/example/upload-progress) — Choose a local file and try progress, cancellation, failure, and retry.
- [Breadcrumb, tree & pagination](https://palcchi.github.io/retouch-ui/#/example/navigation-paths) — Browse folders, keep your location, and move through a paginated list.
- [Avatars & identity](https://palcchi.github.io/retouch-ui/#/example/avatar-identity) — Test initials, presence, shape, and an expandable member group.
- [Gallery & lightbox](https://palcchi.github.io/retouch-ui/#/example/carousel-lightbox) — Browse a small collection and inspect a selected illustration in a modal viewer.
- [Custom dropdown, complete](https://palcchi.github.io/retouch-ui/#/example/custom-select) — Assign a task through a custom select with typeahead, disabled choices, an empty state, and a touch-friendly popup.

### Layouts — 11

- [Dashboard shell](https://palcchi.github.io/retouch-ui/#/example/dashboard-shell) — An adaptive sidebar keeps navigation close while protecting the working area.
- [Editorial rhythm](https://palcchi.github.io/retouch-ui/#/example/editorial-layout) — Adjust typography and spacing density while preserving a readable editorial rhythm.
- [Master & detail](https://palcchi.github.io/retouch-ui/#/example/master-detail) — Select an item while preserving list context, with a single-panel flow on small screens.
- [Progressive settings](https://palcchi.github.io/retouch-ui/#/example/settings-layout) — Reveal advanced settings only when the preceding choice makes them relevant.
- [Product, with focus](https://palcchi.github.io/retouch-ui/#/example/product-layout) — Present one product, comparable options, and a clearly prioritized action.
- [Thumb-friendly navigation](https://palcchi.github.io/retouch-ui/#/example/mobile-navigation) — Bottom navigation preserves inputs and selections across primary destinations.
- [Bento grid](https://palcchi.github.io/retouch-ui/#/example/bento-grid) — Arrange widgets by priority with task data shared across the composition.
- [Masonry collection](https://palcchi.github.io/retouch-ui/#/example/masonry-layout) — A collection uses natural item heights, filtering, and new notes without truncating content.
- [Resizable split pane](https://palcchi.github.io/retouch-ui/#/example/split-pane) — Resize list and detail space with pointer dragging or the keyboard separator.
- [Activity timeline](https://palcchi.github.io/retouch-ui/#/example/activity-timeline) — Scan chronological events with filtering, expandable detail, and useful time context.
- [Canvas workspace](https://palcchi.github.io/retouch-ui/#/example/canvas-workspace) — Layers, inspector, resizable panels, pan/zoom, and undo/redo share one small document model.

### Foundations — 7

- [Semantic colors](https://palcchi.github.io/retouch-ui/#/example/semantic-colors) — Change one token and watch actions, selection, and status follow it.
- [Type & hierarchy](https://palcchi.github.io/retouch-ui/#/example/type-scale) — Compare body size, leading, tracking, and heading weight on realistic text.
- [Spacing & grid](https://palcchi.github.io/retouch-ui/#/example/spacing-grid) — Change the spacing unit and column count to compare density and grouping.
- [Border, radius & depth](https://palcchi.github.io/retouch-ui/#/example/surface-hierarchy) — Control boundaries, corners, and elevation independently on a small dialog-like surface.
- [Icon language](https://palcchi.github.io/retouch-ui/#/example/icon-language) — Compare glyph size, stroke, labels, and interaction targets within one icon family.
- [Light, dark, system](https://palcchi.github.io/retouch-ui/#/example/theme-system) — Compare intentional light, dark, and system themes with a saved preference.
- [Visual language lab](https://palcchi.github.io/retouch-ui/#/example/visual-language-lab) — Compare 26 stylistic interpretations on the same small settings form.

### Flows — 8

- [Onboarding, at your pace](https://palcchi.github.io/retouch-ui/#/example/onboarding-flow) — Three focused steps include validation, back navigation, and a final review.
- [A considered checkout](https://palcchi.github.io/retouch-ui/#/example/checkout-flow) — Review an order, change shipping, and complete a simulation without a real payment.
- [Explore without losing your place](https://palcchi.github.io/retouch-ui/#/example/search-detail-flow) — Opening a detail and returning preserves the search query and active filter.
- [Make it your Moneta](https://palcchi.github.io/retouch-ui/#/example/wallet-customizer) — Flat cards keep their own gradients and support repositionable gallery stickers.
- [Kanban board](https://palcchi.github.io/retouch-ui/#/example/kanban-board) — Move work between stages by dragging, selecting a destination, or using the keyboard, with undo.
- [Calendar & scheduling](https://palcchi.github.io/retouch-ui/#/example/calendar-scheduler) — Choose a date, add a local event, and prevent duplicate times before saving.
- [Keyframe timeline](https://palcchi.github.io/retouch-ui/#/example/timeline-editor) — Scrub, edit keyframes, and play a bounded animation driven by real interpolation.
- [Autosave & draft recovery](https://palcchi.github.io/retouch-ui/#/example/autosave-draft) — Keep local drafts, show saving state, recover versions, and handle unavailable storage.

### States — 6

- [Every state matters](https://palcchi.github.io/retouch-ui/#/example/async-states) — Test loading, success, empty, and error states within one complete flow.
- [Helpful validation](https://palcchi.github.io/retouch-ui/#/example/validation-recovery) — Explain errors beside their inputs, preserve values, and guide the correction.
- [Act, then undo](https://palcchi.github.io/retouch-ui/#/example/optimistic-undo) — Lightweight actions respond immediately with an explicit undo path and no timeout.
- [Search with a way back](https://palcchi.github.io/retouch-ui/#/example/search-states) — Search includes the initial list, matching results, no results, and a reset path.
- [Recover, without starting over](https://palcchi.github.io/retouch-ui/#/example/offline-retry) — A failed connection preserves input so retry can continue the same action.
- [System recovery states](https://palcchi.github.io/retouch-ui/#/example/system-recovery) — Explore permission, expired session, rate limit, and partial-data states without losing the user’s draft.

### Accessibility — 4

- [Keyboard & focus](https://palcchi.github.io/retouch-ui/#/example/keyboard-focus) — Complete a short form and dialog flow without using a pointer.
- [Contrast lab](https://palcchi.github.io/retouch-ui/#/example/contrast-lab) — Calculate the actual relative-luminance contrast of two solid sRGB colors.
- [Comfortable targets](https://palcchi.github.io/retouch-ui/#/example/target-size-lab) — Compare the visible glyph with the actual area that accepts a tap or click.
- [Motion, on your terms](https://palcchi.github.io/retouch-ui/#/example/reduced-motion) — Reduce visual travel while keeping the task result and feedback clear.

### UX practice — 8

- [Laws of UX, in context](https://palcchi.github.io/retouch-ui/#/example/ux-laws-lab) — Compare target size, choice grouping, flexible input, and visible progress.
- [Gestalt grouping lab](https://palcchi.github.io/retouch-ui/#/example/gestalt-lab) — Keep the same objects and change how spacing, similarity, and boundaries group them.
- [Heuristic repair lab](https://palcchi.github.io/retouch-ui/#/example/heuristic-review) — Inspect ten usability concerns by repairing a small interface in context.
- [Research method planner](https://palcchi.github.io/retouch-ui/#/example/research-planner) — Match a research question to a method and separate observations from interpretations.
- [From problem to handoff](https://palcchi.github.io/retouch-ui/#/example/process-workbench) — Turn a brief into a traceable decision, evidence plan, and small handoff document.
- [Information architecture lab](https://palcchi.github.io/retouch-ui/#/example/information-architecture) — Sort content into categories and test whether the labels suggest the right destination.
- [Writing & task evidence](https://palcchi.github.io/retouch-ui/#/example/writing-metrics-lab) — Compare actionable interface copy and calculate task outcomes from editable example runs.
- [Choose a tool path](https://palcchi.github.io/retouch-ui/#/example/tool-system-selector) — Compare platform, motion, and delivery needs before choosing references or dependencies.

### Quality — 5

- [A layout that listens](https://palcchi.github.io/retouch-ui/#/example/responsive-lab) — Change the actual container width and watch the component adapt to available space.
- [Measure the movement](https://palcchi.github.io/retouch-ui/#/example/performance-lab) — Observe real requestAnimationFrame intervals in a bounded two-second local experiment.
- [A review you can trust](https://palcchi.github.io/retouch-ui/#/example/visual-qa) — A persisted manual checklist records honest progress and review notes.
- [Charts with a table](https://palcchi.github.io/retouch-ui/#/example/accessible-charts) — Compare bar, line, and area views of the same labeled dataset, with a complete table alternative.
- [A window into a long list](https://palcchi.github.io/retouch-ui/#/example/virtualized-list) — Inspect a 2,000-item local dataset while rendering only the visible rows and a small buffer.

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

The 12 app widgets are available in the Playground and Library. The focus countdown measures elapsed time and the music player plays a real licensed sample clip. Weather and flight details are fixed sample data. Connection and meeting controls update local interface state without changing the device network, starting a call, or accessing a microphone or camera. Activity and charging progress are labeled simulations. Tasks, calendar records, profiles, and notes are local examples with explicit save boundaries. Do not infer provider, account, sensor, or hardware integration from a convincing preview.

## Source and asset contract

Examples contain independent HTML, CSS, and a serialized setup function. Setup cannot close over module variables. Native studies and app widgets accept a scoped root, abort signal, and announcement callback, return cleanup, and also initialize without arguments in standalone documents. Keep preview and export behavior aligned. Include the actual runtime helpers in standalone code. Use the repository’s DEVELOPMENT.md for the complete authoring contract.

Full HTML exports include the markup, styles, setup, shared runtime, and licensed Geist font. Native study and app-widget exports also embed the Phosphor symbol sprite with its MIT notice. The retained app widgets link their image and audio media from the published Retouch UI library and require network access for those media. For an offline derivative, vendor or embed its required media, adjust URLs, and retain the required notices. Original Retouch UI material is provided under the custom Retouch UI Attribution License 1.0. Keep its copyright and full license notice; public products include one readable linked Built with Retouch UI credit. Third-party terms continue to apply separately.

Consult the [asset credits](https://palcchi.github.io/retouch-ui/docs/asset-credits.md) and [asset manifest](https://palcchi.github.io/retouch-ui/assets/playground/manifest.json) for original publishers, source URLs, licenses, and modifications to the retained public assets. Pip does not use the retained legacy Robot image. Use [Experiential library](experiential-library.md) for the optional board, shared view, and lesson contract. A font embedded in an export must retain its accompanying license.
