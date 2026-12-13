# Retouch UI

**A little space to play.**

A guided UI/UX Playground with 12 composed app studies, 9 optional mascot lessons, and 101 working examples across 10 categories. Try an interaction, inspect its source, and understand the design choice behind it.

**[Open the Playground](https://palcchi.github.io/retouch-ui/#/playground) · [Explore the library](https://palcchi.github.io/retouch-ui/#/explore) · [43-topic handbook](https://palcchi.github.io/retouch-ui/#/handbook) · [The skill](https://palcchi.github.io/retouch-ui/#/skill)**

## What changed in 3.0

- The guided Playground is the default entry, with a responsive board of 12 app studies: connection, flight, activity, focus, tasks, meeting, weather, calendar, music, team, charging, and notes.
- Orbit’s optional 9-lesson tour explains one interaction at a time. An observed result unlocks Next; learners choose when to continue, skip, resume, or replay.
- A native inspector keeps the working widget alive while the board blurs behind it. Capsule tabs switch between **Preview**, **Code**, and **Design guide**.
- Real audio playback and elapsed countdowns sit alongside clearly labeled local controls, fixed data, and simulations.
- Publicly licensed avatars, a mascot, icons, a photograph, and a sample melody are vendored with [asset credits](docs/asset-credits.md), notices, and a [source manifest](assets/playground/manifest.json).
- The full library now contains 101 examples across 10 categories. The existing 43-topic handbook, mappings, coverage boundaries, and established deep links are preserved.
- English remains consistent across the interface, examples, feedback, design guides, handbook, and reusable skill.

## Start in the Playground

Operate the controls directly. Use a card’s **Look inside** action, or click non-control card space, to open its inspector. Preview holds the same live widget; Code exposes its implementation; Design guide explains its anatomy, principles, application, accessibility, performance, and a small challenge. Close the inspector to return to the board with the widget state and context preserved.

Choose **Show me around** for Orbit’s optional tour. It follows this sequence:

| Step | Focus | Action |
|---|---|---|
| 1 | Wi-Fi | Turn Wi-Fi on in this sample. Watch the connection state change beside the control. |
| 2 | Audio | Press Play to hear a real audio clip. The button should follow what the player is actually doing. |
| 3 | Inspect | Inspect Weather. The card opens into a closer view while your board stays in place. |
| 4 | Code | Open Code to inspect the markup, styles, and behavior behind this weather card. |
| 5 | Design | Open Design guide to see what each part does, when the pattern helps, and what to adapt. |
| 6 | Board | Close the inspector. The weather card returns to its place without resetting your work. |
| 7 | Calendar | Mark the selected calendar day complete. Notice how its completion state changes in the calendar. |
| 8 | Focus | Start a focus session. You can pause the countdown or reset it whenever you need. |
| 9 | Finish | You have changed state, played media, and inspected a component. Finish the tour and explore at your own pace. |

The lesson waits for the matching result and keeps advancement under your control. Audio starts only after Play. Skipping preserves the board; replaying the lesson does not silently reset your widgets. Read the [Playground design brief](docs/playground-design.md) for the interaction and acceptance contracts.

[Open Weather’s design guide](https://palcchi.github.io/retouch-ui/#/playground?sample=app-weather&tab=guide) for a direct link into a composed study.

## Explore the full library

The [Library](https://palcchi.github.io/retouch-ui/#/explore) retains directly interactive catalogue specimens and the established example detail pages. Click or drag inside a specimen. Open its title or **View code** for Preview, Code, and Usage & notes. Adjust the iframe width, animation speed, or reduced-motion preference, and save useful examples locally.

[Open the whole-site responsive preview](https://palcchi.github.io/retouch-ui/preview.html) to inspect the actual site at 320, 390, 768, 1024, 1200, and 1440 CSS pixels. This changes an iframe viewport rather than scaling a screenshot.

### App widgets — 12

- [Wi-Fi control](https://palcchi.github.io/retouch-ui/#/playground?sample=app-connectivity) — A compact connectivity switch with a working sample-network disclosure.
- [Flight status](https://palcchi.github.io/retouch-ui/#/playground?sample=app-flight) — A dark flight card that connects boarding state, timing, and progress.
- [Walking activity](https://palcchi.github.io/retouch-ui/#/playground?sample=app-activity) — Walking statistics with an actual elapsed timer and an explicit sample route.
- [Focus timer](https://palcchi.github.io/retouch-ui/#/playground?sample=app-focus) — A real countdown with pause, resume, duration selection, and reset.
- [Today’s tasks](https://palcchi.github.io/retouch-ui/#/playground?sample=app-tasks) — A compact checklist with a real completion count and progress indicator.
- [Meeting room](https://palcchi.github.io/retouch-ui/#/playground?sample=app-meeting) — A local meeting room with licensed 3D avatars and working join, mic, and camera states.
- [Glass weather](https://palcchi.github.io/retouch-ui/#/playground?sample=app-weather) — A frosted forecast over a licensed Alpine landscape, with real day and temperature-unit controls.
- [Activity calendar](https://palcchi.github.io/retouch-ui/#/playground?sample=app-calendar) — A dark monthly habit calendar with date selection, keyboard navigation, and completion states.
- [Audio player](https://palcchi.github.io/retouch-ui/#/playground?sample=app-music) — A real local audio player with play, pause, restart, seek, and mute.
- [Team profiles](https://palcchi.github.io/retouch-ui/#/playground?sample=app-team) — A small team roster with licensed 3D avatars and an inline profile view.
- [Charging control](https://palcchi.github.io/retouch-ui/#/playground?sample=app-charging) — A bounded charging simulation with a working power switch and numeric progress.
- [Quick note](https://palcchi.github.io/retouch-ui/#/playground?sample=app-notes) — A small editable note with explicit local saving and a recoverable storage error.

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
- [Liquid response](https://palcchi.github.io/retouch-ui/#/example/liquid-distortion) — A brief SVG displacement bends the button surface while its text stays sharp.
- [Pull, release, refresh](https://palcchi.github.io/retouch-ui/#/example/pull-refresh) — A bounded pull gesture uses resistance, a release threshold, and an equivalent refresh button.
- [Peel & place](https://palcchi.github.io/retouch-ui/#/example/sticker-attachment) — A simple sticker lifts, moves, and settles onto a flat card with a brief corner fold.

### Components — 16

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

## Reuse the code and assets

The full HTML export contains the example markup, styles, setup, shared runtime, and licensed Geist font. App-study downloads also embed the Phosphor icon sprite with its MIT notice; images and audio are linked from the published Retouch UI library and require network access. To make an offline bundle, vendor the credited assets, adjust their URLs, and retain the required notices.

Use [DEVELOPMENT.md](DEVELOPMENT.md) for both the iframe example contract and native app-widget lifecycle. The [asset credits](docs/asset-credits.md) document Microsoft Fluent Emoji, Phosphor Icons, the Simon Joseph photograph, and the Samplelib melody. Source snippets and full HTML begin from the initial example state.

## Use the skill

The complete package is in [skills/retouch-ui](skills/retouch-ui). Copy the entire directory into the skill location supported by your agent, including references, assets, and scripts.

> Use $retouch-ui to build this interface. Preserve the product identity, refine typography and hierarchy, complete loading/empty/error/success states, add motion with a purpose, and verify mobile, keyboard, and reduced-motion behavior.

The skill includes a workflow, 9 references, semantic starter tokens, cancellable spring/WAAPI utilities, and a focused source-review helper. Its experiential-library recipe is optional; a bento board, mascot, glass surface, or inspector is applied only when the requested product calls for it. The source helper does not render the page or certify accessibility.

## Run locally

Node.js 22 or newer is required for the DOM test suite. The published site has no runtime package dependencies. Install the development-only test dependency before running checks.

```bash
npm ci
npm run check
npm test
npm run build
node scripts/serve.mjs --dist --port 4173
```

Open http://localhost:4173/retouch-ui/. Use npm run dev for source editing. Standalone exports are generated by the build and available with --dist; app-study exports use linked public assets as described above.

## Structure

```text
src/app.js                 Main navigation, routes, preferences, library pages
src/playground.js          Native board, inspector, state-preserving transitions
src/playground-learning.js 9 lesson steps and 12 widget design guides
src/playground-assets.js   Public asset URLs and Phosphor icon helpers
src/demos/app-widgets.js   12 composed app studies and scoped lifecycles
src/content.js             English guidelines, token and skill pages
src/handbook-data.js        43-topic map with coverage boundaries
src/runtime.js             Shared demo runtime and standalone exporter
src/demos/                 Focused library examples
assets/playground/         Vendored public media and asset manifest
docs/                      Playground brief, asset credits, handbook coverage
skills/retouch-ui/          Reusable agent skill
scripts/                   Check, build, documentation, local server
tests/                     Behavior, export, language, coverage regressions
licenses/                  Font and public asset licenses/notices
.github/workflows/         GitHub Pages checks and publishing
```

See [handbook coverage](docs/handbook-coverage.md) for the complete unchanged chapter map. Run npm run docs to regenerate this README, handbook coverage, and project skill references from source.

## Publishing

GitHub Pages uses the GitHub Actions workflow. Pushes to main check the source, run tests, build dist/, and publish the artifact. Local module imports are versioned by the source fingerprint so a refreshed entry point does not combine new and stale modules. Relative assets and hash routes work below /retouch-ui/.

## Scope

- Music plays a real licensed clip and Focus measures elapsed time. Playback errors, pause, completion, and reset have explicit UI states.
- Wi-Fi and meeting controls are local demonstrations. They do not change device networking, start a call, or access a microphone or camera. Weather and flight details are fixed sample data; activity and charging progress are labeled simulations.
- Tasks, calendar completion, profiles, and notes demonstrate local state. A save message must describe the actual storage outcome; these studies do not establish account synchronization or hardware/provider integration.
- Forms, onboarding, checkout, recovery, research datasets, and collaboration specimens use local example data. They do not create real accounts, charge payments, or modify remote permissions.
- Preferences and supported draft/card customizations are local to the browser. Storage failures have explicit feedback.
- The Moneta example supports three flat cards and one sticker per card, validated PNG/JPG uploads, and simple color-key background removal. It does not segment arbitrary photographic backgrounds.
- A contrast pair calculator is not a complete accessibility audit. A local frame interval measurement is not a field Core Web Vitals score. A checklist records the review actually performed.
- Native haptics, voice/stylus hardware, multi-window features, provider collaboration, Lottie/Rive assets, and other platform integrations are identified in the handbook rather than presented as implemented services.
- Visual-language presets are illustrative directions applied to one control group. They are not official replicas of entire design systems.

## Credits and references

Geist is embedded under the SIL Open Font License; [the complete license](licenses/Geist.txt) also accompanies standalone exports. The [public asset inventory](docs/asset-credits.md) records original publishers, authors, exact sources, modifications, and required notices. Brand marks and source names identify example tools or asset provenance and do not imply affiliation.

The original interaction implementation draws on [Magic UI’s focused composition](https://magicui.design/docs/components/bento-grid), [Motion’s layout guidance](https://motion.dev/docs/react-layout-animations), [Driver.js tour examples](https://driverjs.com/docs/basic-usage), and [Intro.js tour examples](https://introjs.com/docs/tour/examples/hello-world). These are references, not installed dependencies.

- [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/)
- [WAI-ARIA patterns](https://www.w3.org/WAI/ARIA/apg/patterns/)
- [MDN reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
- [Animation performance](https://web.dev/articles/animations-guide)
- [Geist](https://vercel.com/font)
