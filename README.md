# Retouch UI

**Play with the building blocks.**

An original UI-pattern Playground with 10 interactive studies, 9 optional lessons with Pip, and 111 working examples across 11 categories. Try a mechanism, inspect its source, and understand the design choice behind it.

**[Open the Playground](https://palcchi.github.io/retouch-ui/#/playground) · [Explore the library](https://palcchi.github.io/retouch-ui/#/explore) · [43-topic handbook](https://palcchi.github.io/retouch-ui/#/handbook) · [The skill](https://palcchi.github.io/retouch-ui/#/skill)**

## What changed in 3.1.0

- All ten studies use a more deliberate composition, larger control labels, and clearer state feedback. The workbench adds specimen choices, a spring ruler, progress steps, a selected-tool preview, reverse stack navigation, and named semantic roles.
- The default board now showcases 10 library patterns: morph, spring, typography, layout, feedback, progress, glass, dock, stack, and tokens.
- Pip is an original CSS/HTML circle with two capsule eyes. The optional 9-lesson tour teaches one interaction at a time and leaves advancement to the learner.
- A shared view brings the live study above the blurred board. A floating navbar switches **Preview**, **Code**, and **Design guide**, keeping the selected component as the visual focus.
- The expanded specimen uses its own shape over the blur. Pip pairs a short heading with one useful instruction; deeper explanation stays in the Design guide.
- Light and dark themes cover the shell and all ten study interiors. Mobile editing keeps readable text, user pinch zoom, and keyboard-aware floating controls.
- The studies include a real editable morph, damped spring physics, size/weight controls, a Grid/List transition, local save feedback with Undo, a stepped progress ring, glass controls, a tool dock, a note stack, and semantic token choices.
- The earlier 12 app widgets remain in the Library with their existing IDs, controls, public asset credits, and honest simulation boundaries.
- The catalogue now contains 111 examples across 11 categories. All 43 handbook topics, mappings, coverage boundaries, and established example links are preserved.
- English remains consistent across the interface, examples, feedback, design guides, handbook, and reusable skill.

## Start in the Playground

Operate a study directly. Use its **Look inside** action, or click non-control card space, to open the shared view. Preview keeps the same live object; Code exposes its implementation; Design guide explains anatomy, principles, application, accessibility, performance, and a small challenge. The floating navigation stays separate from the active content. Close to return to the board with the study state and context preserved.

Choose **Learn with Pip** for the optional tour:

| Step | Focus | Action |
|---|---|---|
| 1 | Morph | Open the morphing control. Watch it become a panel with room for the next action. |
| 2 | Spring | Release the spring. Notice how the object settles instead of moving at a constant speed. |
| 3 | Layout | Change the layout. Keep your eye on one item as the composition rearranges. |
| 4 | Inspect | Open the glass study to explore its preview, code, and design choices in one shared view. |
| 5 | Code | Choose Code to inspect the markup, styles, and behavior that produce this study. |
| 6 | Design | Choose Design guide to learn what the parts do, when the pattern helps, and what to adapt. |
| 7 | Board | Close the shared view. The study returns to the board with its current state intact. |
| 8 | Tokens | Choose Cobalt. Watch the shared color roles update the controls that use them. |
| 9 | Finish | You have tried motion, changed a layout, and looked inside a pattern. Finish with Pip and explore the other studies. |

The lesson waits for the matching result and unlocks Next without advancing automatically. Skipping preserves the board; replaying the lesson does not silently reset a study. Read the [Playground design brief](docs/playground-design.md) for the shared-view, lesson, and acceptance contracts.

[Open the Glass design guide](https://palcchi.github.io/retouch-ui/#/playground?sample=study-glass&tab=guide) for a direct link into a pattern study.

## Themes and mobile editing

Use the header theme control or the shared-view theme button to switch between light and dark. Both themes apply to the board, shared view, floating navigation, Pip’s coach, and all ten study interiors while preserving the current draft, selection, and interaction state.

Mobile Playground text inputs use at least 16 CSS px to reduce unwanted focus zoom. User pinch zoom stays available. Where supported, visualViewport helps floating controls adapt to the visible area during text entry; CSS remains the fallback. Read [DEVELOPMENT.md](DEVELOPMENT.md) for the theme and viewport contract, and the [design brief](docs/playground-design.md#qa-acceptance) for keyboard, zoom, contrast, and reduced-motion checks. Responsive previews and simulated viewport tests do not establish real iOS or Android keyboard behavior.

## Explore the full library

The [Library](https://palcchi.github.io/retouch-ui/#/explore) retains directly interactive catalogue specimens, the 12 app widgets, and established example detail pages. Click or drag inside a specimen. Open its title or **View code** for Preview, Code, and Design guide. Adjust the iframe width, animation speed, or reduced-motion preference, and save useful examples locally.

[Open the whole-site responsive preview](https://palcchi.github.io/retouch-ui/preview.html) to inspect the actual site at 320, 390, 768, 1024, 1200, and 1440 CSS pixels. This changes an iframe viewport rather than scaling a screenshot.

### Interaction studies — 10

- [An action becomes a space](https://palcchi.github.io/retouch-ui/#/playground?sample=study-morph) — The same Create capsule physically opens into an editable composer and returns to its original shape.
- [Pull, then let go](https://palcchi.github.io/retouch-ui/#/playground?sample=study-spring) — A directly manipulated puck returns with a real spring, using two distinct damping presets.
- [Type, with intention](https://palcchi.github.io/retouch-ui/#/playground?sample=study-type) — Choose Aa, Ag, or Rr and tune a live type specimen with independent size and weight controls.
- [One set, two arrangements](https://palcchi.github.io/retouch-ui/#/playground?sample=study-layout) — Three persistent items move between Grid and List through measured layout animation.
- [A save that answers](https://palcchi.github.io/retouch-ui/#/playground?sample=study-feedback) — An explicit local save moves through pending, success, error, and undo without losing its meaning.
- [Progress you can read](https://palcchi.github.io/retouch-ui/#/playground?sample=study-progress) — A precise SVG ring, numeric value, and four markers advance from the same explicit progress state.
- [A material with a purpose](https://palcchi.github.io/retouch-ui/#/playground?sample=study-glass) — Original geometric forms sit behind a real glass surface with blur and contrast controls.
- [A dock that responds](https://palcchi.github.io/retouch-ui/#/playground?sample=study-dock) — Four tools magnify near the pointer, keep a persistent selection, and change a live canvas specimen.
- [A little more depth](https://palcchi.github.io/retouch-ui/#/playground?sample=study-stack) — A stack of original design notes supports next, previous, keyboard input, and horizontal swipes.
- [One token, many roles](https://palcchi.github.io/retouch-ui/#/playground?sample=study-tokens) — Semantic color sets recolor a real miniature interface while preserving readable pairs.

### App widgets — 12

- [Wi-Fi control](https://palcchi.github.io/retouch-ui/#/example/app-connectivity) — A compact connectivity switch with a working sample-network disclosure.
- [Flight status](https://palcchi.github.io/retouch-ui/#/example/app-flight) — A dark flight card that connects boarding state, timing, and progress.
- [Walking activity](https://palcchi.github.io/retouch-ui/#/example/app-activity) — Walking statistics with an actual elapsed timer and an explicit sample route.
- [Focus timer](https://palcchi.github.io/retouch-ui/#/example/app-focus) — A real countdown with pause, resume, duration selection, and reset.
- [Today’s tasks](https://palcchi.github.io/retouch-ui/#/example/app-tasks) — A compact checklist with a real completion count and progress indicator.
- [Meeting room](https://palcchi.github.io/retouch-ui/#/example/app-meeting) — A local meeting room with licensed 3D avatars and working join, mic, and camera states.
- [Glass weather](https://palcchi.github.io/retouch-ui/#/example/app-weather) — A frosted forecast over a licensed Alpine landscape, with real day and temperature-unit controls.
- [Activity calendar](https://palcchi.github.io/retouch-ui/#/example/app-calendar) — A dark monthly habit calendar with date selection, keyboard navigation, and completion states.
- [Audio player](https://palcchi.github.io/retouch-ui/#/example/app-music) — A real local audio player with play, pause, restart, seek, and mute.
- [Team profiles](https://palcchi.github.io/retouch-ui/#/example/app-team) — A small team roster with licensed 3D avatars and an inline profile view.
- [Charging control](https://palcchi.github.io/retouch-ui/#/example/app-charging) — A bounded charging simulation with a working power switch and numeric progress.
- [Quick note](https://palcchi.github.io/retouch-ui/#/example/app-notes) — A small editable note with explicit local saving and a recoverable storage error.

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

Full HTML exports include the markup, styles, setup, shared runtime, and licensed Geist font. Native study and app-widget exports also embed the Phosphor symbol sprite with its MIT notice. The retained app widgets link their image and audio media from the published Retouch UI library and require network access for those media. For an offline derivative, vendor or embed its required media, adjust URLs, and retain the required notices.

Use [DEVELOPMENT.md](DEVELOPMENT.md) for the iframe example contract, native study lifecycle, lesson schema, and shared-view behavior. The [asset credits](docs/asset-credits.md) retain the provenance of Microsoft Fluent Emoji, Phosphor Icons, the Simon Joseph photograph, and the Samplelib melody used by existing examples. Pip is original CSS/HTML, separate from the retained legacy Robot image. Source snippets and full HTML begin from the initial example state.

## Use the skill

The complete package is in [skills/retouch-ui](skills/retouch-ui). Copy the entire directory into the skill location supported by your agent, including references, assets, and scripts.

> Use $retouch-ui to build this interface. Preserve the product identity, refine typography and hierarchy, complete loading/empty/error/success states, add motion with a purpose, and verify mobile, keyboard, and reduced-motion behavior.

The skill includes a workflow, 9 references, semantic starter tokens, cancellable spring/WAAPI utilities, and a focused source-review helper. Its experiential-library recipe is optional; the brief determines whether to use a pattern board, app fragments, a mascot, glass, or a shared view. The source helper does not render the page or certify accessibility.

The compact-component procedure connects visual refinement to the focal object, control area, state feedback, and actual display budget. It also checks nested-icon clicks, preserves live interaction state, and compares compact and expanded layouts. These are reusable design decisions; they do not impose this Playground’s layout or identity on another product.

## Run locally

Node.js 22 or newer is required for the DOM test suite. The published site has no runtime package dependencies. Install the development-only test dependency before running checks.

```bash
npm ci
npm run check
npm test
npm run build
node scripts/serve.mjs --dist --port 4173
```

Open http://localhost:4173/retouch-ui/. Use npm run dev for source editing. Standalone exports are generated by the build and available with --dist; retained app-widget exports use linked public media as described above.

## Structure

```text
src/app.js                         Main navigation, routes, preferences, library pages
src/playground.js                  Pattern board, shared view, state-preserving transitions
src/playground-viewport.js         Progressive visual viewport and keyboard geometry
src/playground-learning.js         9 lessons and 10 pattern guides
src/demos/interaction-studies.js    10 native UI-pattern studies
src/demos/app-widgets.js            12 retained app examples
src/playground-assets.js           Retained public asset URLs and icon helpers
src/content.js                     English guidelines, token and skill pages
src/handbook-data.js                43-topic map with coverage boundaries
src/runtime.js                     Shared demo runtime and standalone exporter
src/demos/                         Focused library examples
assets/playground/                 Retained public media and asset manifest
docs/                              Playground brief, asset credits, handbook coverage
skills/retouch-ui/                  Reusable agent skill
scripts/                           Check, build, documentation, local server
tests/                             Behavior, export, language, coverage regressions
licenses/                          Font and public asset licenses/notices
.github/workflows/                 GitHub Pages checks and publishing
```

See [handbook coverage](docs/handbook-coverage.md) for the unchanged chapter map. Run npm run docs to regenerate this README, handbook coverage, and project skill references from source.

## Publishing

GitHub Pages uses the GitHub Actions workflow. Pushes to main check the source, run tests, build dist/, and publish the artifact. Local module imports are versioned by the source fingerprint so a refreshed entry point does not combine new and stale modules. Relative assets and hash routes work below /retouch-ui/.

## Scope

- The pattern studies demonstrate working UI mechanisms. The morph draft lasts in the mounted instance; feedback and tool selection use browser-local storage; progress advances by explicit input. These states do not imply server jobs or account synchronization.
- The retained Music example plays a real licensed clip and Focus measures elapsed time. Playback errors, pause, completion, and reset have explicit UI states.
- The retained Wi-Fi and meeting controls are local demonstrations. They do not change device networking, start a call, or access a microphone or camera. Weather and flight details are fixed sample data; activity and charging progress are labeled simulations.
- Retained tasks, calendar completion, profiles, and notes demonstrate local state. A save message must describe the actual storage outcome; these examples do not establish hardware/provider integration.
- Forms, onboarding, checkout, recovery, research datasets, and collaboration specimens use local example data. They do not create real accounts, charge payments, or modify remote permissions.
- Preferences and supported draft/card customizations are local to the browser. Storage failures have explicit feedback.
- The Moneta example supports three flat cards and one sticker per card, validated PNG/JPG uploads, and simple color-key background removal. It does not segment arbitrary photographic backgrounds.
- A contrast pair calculator is not a complete accessibility audit. A local frame interval measurement is not a field Core Web Vitals score. A checklist records the review actually performed.
- Native haptics, voice/stylus hardware, multi-window features, provider collaboration, Lottie/Rive assets, and other platform integrations are identified in the handbook rather than presented as implemented services.
- Visual-language presets are illustrative directions applied to one control group. They are not official replicas of entire design systems.

## Credits and references

Pip and the pattern-study geometry are original HTML/CSS/SVG; utility icons use licensed Phosphor symbols. Geist is embedded under the SIL Open Font License; [the complete license](licenses/Geist.txt) also accompanies standalone exports. The [public asset inventory](docs/asset-credits.md) records original publishers, authors, exact sources, modifications, and required notices for retained assets and utility icons. Brand marks and source names identify example tools or provenance and do not imply affiliation.

Reference material includes [Magic UI’s focused composition](https://magicui.design/docs/components/bento-grid), [Motion’s layout guidance](https://motion.dev/docs/react-layout-animations), [Driver.js tour examples](https://driverjs.com/docs/basic-usage), and [Intro.js tour examples](https://introjs.com/docs/tour/examples/hello-world). These are references, not installed dependencies or replicas of the Playground.

- [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/)
- [WAI-ARIA patterns](https://www.w3.org/WAI/ARIA/apg/patterns/)
- [MDN reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
- [MDN VisualViewport](https://developer.mozilla.org/en-US/docs/Web/API/VisualViewport)
- [MDN viewport and user zoom](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport)
- [Focus not obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
- [Animation performance](https://web.dev/articles/animations-guide)
- [Geist](https://vercel.com/font)
