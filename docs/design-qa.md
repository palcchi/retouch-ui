# Interaction studies: design and behavior review

This report records implementation evidence for the [published Retouch UI Playground](https://palcchi.github.io/retouch-ui/#/playground). Results are tied to their build identifiers. The current App widgets and animated Pip source candidate, **`55957e091df8`**, passed **80/80 local tests**, catalogue validation, and build; its deployment and live review are pending. The earlier widget-refinement release **`dac8ff323eb8`** and preceding releases retain their own verified results below.

## Reviewed implementation

The current source opens on **App widgets**, containing twelve composed interfaces with three named versions each. The **UI studies** collection retains ten original mechanisms: morphing, variable type, springs, layout transitions, save feedback, a progress ring, glass surfaces, a dock, card stacks, and semantic tokens. These are **36 app compositions across twelve existing examples**, not 36 additional catalogue entries. The shell uses a white/zinc composition, Geist typography, and restrained accents. Pip remains original HTML/CSS: a circle with two capsule eyes, now with bounded gaze, blinking, and brief state reactions.

The inspector moves the existing native study into Preview over the blurred board. Preview, Code, and Design guide share a separate floating capsule navbar. This preserves the study's live state while exposing its behavior, source, and design reasoning. Both collections also remain available through the full Library. Floating authored tips can be minimized, reopened, and advanced independently of the nine-step tour. They are local contextual guidance, not a remote chat service. Authored interface and learning content is in English.

## Published builds and evidence

| Build or record | Result |
| --- | --- |
| Public build `1dbfbeeb4ec7` | Inspected in an actual Chromium browser on desktop and at a narrow viewport. The interaction and desktop measurements below were observed on this build. |
| [CI run 49139159593](https://github.com/palcchi/retouch-ui/actions/runs/49139159593) | Successful initial publication workflow. |
| [Commit faea691f573ec2bb214bd0917f013e2920ec0424](https://github.com/palcchi/retouch-ui/commit/faea691f573ec2bb214bd0917f013e2920ec0424), build `2d02674f7b58` | Fixes the narrow inspector's implicit grid-track overflow with `grid-template-columns: minmax(0, 1fr)`. [Deployment run 49139915441](https://github.com/palcchi/retouch-ui/actions/runs/49139915441) succeeded. The published 320px Preview recheck passed. |
| [Commit 7d5479a37144d47e734170988da9d13e31754e16](https://github.com/palcchi/retouch-ui/commit/7d5479a37144d47e734170988da9d13e31754e16), build `65b0de7f1cc1` | [Deployment run 49141134246](https://github.com/palcchi/retouch-ui/actions/runs/49141134246) succeeded. The preceding aggregate suite passed **66/66**, and the catalog check validated **111 examples across 11 categories**. Desktop light/dark interiors, 390px and 320px layouts, and rendered compact-height editing were checked live. This pass also found the nested-theme-icon dismissal defect recorded below. |
| [Commit 7a7f7cf4c03d0a076367261ad97fb9b6591575b9](https://github.com/palcchi/retouch-ui/commit/7a7f7cf4c03d0a076367261ad97fb9b6591575b9), build `58a70b5a6b20` | [Actions run 49141692266](https://github.com/palcchi/retouch-ui/actions/runs/49141692266) passed the full **66-test gate** and completed build/deployment successfully. Exact nested-SVG theme clicks were rechecked live on desktop and at 320px; the inspector, route, active tab, and draft remained intact. |
| [Commit 082bcbe6a9f3c33f1d79e3c486fdbb82046f6ebc](https://github.com/palcchi/retouch-ui/commit/082bcbe6a9f3c33f1d79e3c486fdbb82046f6ebc), build `dac8ff323eb8` | [Actions run 49146747102](https://github.com/palcchi/retouch-ui/actions/runs/49146747102) completed successfully. This refinement passed **66/66 tests** in approximately **20.2 seconds**, the **111-example / 11-category** check, and build. Live light/dark desktop, narrow board, richer study actions, transparent inspection, and compact-height editing were checked separately below. |
| [Source commit 2d70679151d074cd486a7ae8f0bf0eb88fa03d83](https://github.com/palcchi/retouch-ui/commit/2d70679151d074cd486a7ae8f0bf0eb88fa03d83), candidate build `55957e091df8` | The local aggregate passed **80/80** in approximately **21.96 seconds**, and the **111-example / 11-category** check and build passed. Deployment and live App widgets/Pip evidence are pending. |
| Screenshots | Five theme/mobile captures from `65b0de7f1cc1`, two inspector captures from `58a70b5a6b20`, and six widget-refinement captures from `dac8ff323eb8` are linked in their corresponding sections. |

## Live Chromium observations

The initial functional observations describe builds `1dbfbeeb4ec7` and `2d02674f7b58`. The subsequent theme/mobile pass is recorded separately for build `65b0de7f1cc1` so its measurements remain distinguishable.

### Composition and inspector

At **1363 × 936**, the page displayed all ten studies in a six-column board. Each column measured **167.328px**. Document scroll width was **1363px**, equal to the viewport width, so the desktop page had no horizontal overflow in the measured state.

The native inspector's background was transparent, measured as an alpha-zero RGBA color. The separate navigation capsule used fixed positioning. Opening Morph, switching to Code and Design guide, and returning to Preview preserved both entered fields. Closing the inspector returned the same study to its board location and restored focus.

At a **390px viewport**, the narrow board used two **162.5px** columns. Its reported client width and scroll width were both **375px**. The active mobile tour target remained visible rather than being covered by the coach. The inspector at this width exposed a separate overflow defect; its correction and recheck are recorded below.

At **320px**, both Code and Design guide measured **310px body width and 310px scroll width**. The floating navbar extended from **35.51px to 284.49px**, entirely within the viewport. The guide panel measured **282px**. These reading-panel measurements are separate from the final Preview recheck.

After deploying build `2d02674f7b58`, the **320px Preview** measured **320px body width and 320px scroll width**, with a **292px study slot**. The earlier Preview overflow was absent in this measured state.

The full Library showed **111 examples** and a Studies category containing **ten live iframe previews**. Navigating away from Playground removed its native inspector dialog. Global dark/light switching worked in the live page. With reduced motion selected, Release settled the spring immediately at **0** and disabled the Release control. The session was restored to light appearance and system motion preferences after these checks.

### Working study controls

| Study | Observed result |
| --- | --- |
| Morphing composer | Empty submission displayed validation. Title and note survived inspection and both reading tabs. Creating the draft produced the result state; Done returned to the capsule. Closing the inspector retained the draft and restored focus. |
| Variable type | The rendered sample responded to **57px** size and **550** weight. |
| Spring motion | Actual pointer dragging moved the puck and released it through the spring interaction. |
| Layout transitions | The guided lesson used the real List control and retained the study's content. |
| Save feedback | Save progressed to **Saved locally**, and Undo returned the sample to its Save state. |
| Progress ring | Advance changed the displayed progress to **50%**. |
| Glass surfaces | Selecting **Clear** changed the material state. |
| Focus dock | Selecting **Draw** changed the active tool. |
| Card stack | Next advanced the stack to **2 of 3**. |
| Design tokens | **Cobalt** updated the token sample, and Apply produced its confirmation. |

### Guided tour

All **nine lessons** were completed through the public interface: open Morph, release Spring, change Layout, inspect Glass, choose Code, choose Design guide, close the inspector, choose Cobalt, and finish. Choosing **Lime did not complete** the Cobalt lesson. Completion restored interaction with all cards and exposed Replay.

The tour uses explicit Continue actions after successful interaction. Automated host coverage additionally verifies pause/resume, source and action matching, preplayed-study recovery, and the alternate route where Morph is completed inside its inspector before returning to Spring on the board.

### Source and export

Copy reported success in the live inspector. The complete exported HTML contained **147,704 characters**, including the embedded font and study icons. The browser saved the actual download; filesystem inspection confirmed **147,711 UTF-8 bytes** and **one script element**. The source panel identifies that its code begins from the example's initial state; it does not claim to serialize the learner's current draft.

## Theme and mobile pass: build `65b0de7f1cc1`

The published desktop page again showed **ten studies** with client width and scroll width both **1363px**. Both the light and dark versions of the study interiors were visually checked. This established the rendered theme treatment; the separate nested-icon click defect was found during interaction and is recorded below.

| Rendered viewport and view | Measured result |
| --- | --- |
| 390px board | Client width **375px**, scroll width **375px**, and two **162.5px** columns. The 15px difference from the frame width was the classic vertical scrollbar. |
| 390px Morph inspector | Document width **390px** and scroll width **390px**; inspector-body width **380px** and scroll width **380px**. Both the title input and note textarea rendered at **16px**. |
| 320px Code | Inspector-body width **310px** and scroll width **310px**. Navbar horizontal bounds were **24.51–295.49px**, within the 320px viewport. |
| 320px Design guide | Guide-panel width **280px** and scroll width **280px**. |
| 320px Morph Preview | Study slot **282px**; inspector-body width **310px** and scroll width **310px**. |
| 320px dark Glass Preview | Document width and scroll width both **320px**; body width and scroll width both **310px**; study slot **282px**. Navbar bounds remained **24.51–295.49px**. |

### Rendered compact-height editing

In the live 390px preview frame, the Morph title was set to **“Mobile component”** and the note to **“Editing should stay comfortable when the screen gets smaller.”** With the textarea still focused, the preview-height dropdown changed the frame from **667px to 360px**.

The rendered result had `pg-keyboard-open` active and `--pg-visual-height: 360px`. The inspector body extended vertically from **45px to 284px**; the textarea occupied **211.78–273.78px**, fully inside that region. Its selection remained **61/61**, and `document.activeElement` remained the textarea. The navbar occupied **296–350px**, and the optional Pip explanation was hidden with `display: none`.

Restoring the frame to **667px** cleared the keyboard class, returned the explanation to `display: flex`, and retained the entered values. This was an actual rendered **iframe resize while editing**, not an operating-system keyboard opening. It exercises the constrained-height response without establishing native mobile-keyboard or iOS behavior.

### Screenshot record

These captures document the rendered theme/mobile pass on build `65b0de7f1cc1`.

| Capture | Evidence |
| --- | --- |
| [Desktop board, light](screenshots/board-light-final.jpg) | Ten-study composition and light study interiors. |
| [Desktop board, dark](screenshots/board-dark-final.jpg) | Dark board and study interiors. |
| [Mobile inspector, light](screenshots/mobile-inspector-light-final.jpg) | Narrow light inspector and floating controls. |
| [Mobile inspector, dark](screenshots/mobile-inspector-dark-final.jpg) | Narrow dark inspector and floating controls. |
| [Editing at 360px height](screenshots/mobile-editing-360.jpg) | Compact-height editor, visible textarea, and navigation placement. |

## Previous release verification: build `58a70b5a6b20`

The corrected public release was checked by clicking the exact nested `[data-inspector-theme] svg` element, exercising the same target that exposed the defect.

On desktop, the Morph fields contained **“A draft that stays”** and **“Switch themes, explore the guide, and come back to the same component.”** Clicking the SVG changed dark to light on Preview while the dialog remained open, the sample route stayed unchanged, and both exact field values were retained. After opening Design guide, clicking the SVG changed light to dark without changing the guide route or selected tab. Returning to Preview retained the fields. Closing the composer and then pressing Escape closed the inspector and returned to `#/playground`. The header control restored light mode afterward.

At **320px**, the same nested-SVG sequence was repeated on Glass: dark to light on Preview, then light to dark on Design guide. Both clicks kept the inspector open and preserved the expected route. Document width and scroll width remained **320px**; inspector-body width and scroll width remained **310px**; navbar bounds were **24.51–295.49px**.

The short **360px-height** Code view retained a **160px** content area through its existing minimum-height rule. No additional source change was needed for that case.

| Verified capture | Evidence |
| --- | --- |
| [Inspector, light](screenshots/inspector-light-verified.jpg) | Final-release light inspector after the nested-icon correction. |
| [Inspector, dark](screenshots/inspector-dark-verified.jpg) | Final-release dark inspector after the nested-icon correction. |

## Defects found and corrected

| Finding | Correction | Verification |
| --- | --- | --- |
| A previously opened Morph, settled Spring, or selected List could leave the corresponding tour lesson waiting on a hidden, disabled, or unchanged control. Replay reproduced these states. | Lesson activation acknowledges already-achieved states and highlights a usable visible study target. It preserves draft inputs and existing content. | Host regression passes for both first-tour and Replay progress. It checks the same input node and value, unchanged layout item nodes, deliberate Continue steps, and the next unperformed Inspect gate. |
| Canceling a card-stack drag left click suppression enabled, swallowing the next front-card activation. | Cancellation clears suppression; only a completed dragged pointer release suppresses its subsequent synthetic click. | Native study regression passes for pointer down, 12px movement, cancellation, and immediate activation. |
| Broad blank-space dismissal could treat the generated download anchor as an outside click. | Interactive elements are protected by the inspector's dismissal guard. | The public browser saved the requested download; blank-space dismissal and protected study/reading-panel interactions also have host coverage. |
| In public build `65b0de7f1cc1`, clicking the nested theme icon changed the theme but also closed the inspector. Synchronous icon replacement detached the original click target before the backdrop guard inspected its ancestors. | The backdrop guard now checks protected controls and content along the event's original `composedPath()`, preserving inside-click identity even when a control replaces its children. | The regression first reproduced the unwanted history-back request, then passed with actual SVG `use`/`svg` clicks. **23/23 host/viewport tests pass**. Published build `58a70b5a6b20` also passed exact nested-SVG clicks on desktop and 320px, retaining the inspector, route, active tab, and draft. |
| The narrow inspector's stage was **340px**, but an implicit grid track expanded to **430px**. The body measured **380px** with **450px** scroll width. | The preview layout now explicitly uses `grid-template-columns: minmax(0, 1fr)` at the narrow breakpoint in commit `faea691f573ec2bb214bd0917f013e2920ec0424`. | Public build `2d02674f7b58` passed the 320px Preview recheck: body width and scroll width both **320px**, study slot **292px**. |

## Automated evidence for earlier releases

| Suite | Result and scope |
| --- | --- |
| `tests/playground.test.mjs` | **17/17 passed**. Covers native study mounting, Pip semantics and bounded event-driven gaze, reduced motion, same-node preservation, native-control and selection/drag exclusions, floating-tab keyboard and ARIA behavior, route updates, blank-space dismissal, nine-lesson progression, Cobalt gating, version-two progress, preplayed/Replay recovery, invalid links, and teardown during a pending save. The theme regression clicks the actual nested icons that are replaced during dispatch and verifies dark/light updates without dismissal, while retaining the editor, draft, title, focus, and route. |
| `tests/interaction-studies.test.mjs` | **10/10 passed** in the native-study run after the theme/mobile pass, including the canceled-swipe regression. Study IDs and action selectors remain unchanged; glass tint follows theme CSS while retaining material and Contrast state. |
| `tests/viewport.test.mjs` | **6/6 passed** with controlled visualViewport and focus events. Covers keyboard inference and dismissal, retained unzoomed geometry and keyboard treatment during pinch, clipped-editor-only reveal without focus/caret changes or scroll loops, width/orientation and noneditable guards, innerHeight fallback, and cleanup. |
| Earlier combined host/viewport run | `node --test tests/playground.test.mjs tests/viewport.test.mjs`: **23/23 passed**, approximately **8.4 seconds**, after the nested-icon dismissal fix. |
| Theme/mobile aggregate before nested-icon correction | **66/66 passed** in **23.3 seconds**, including the theme and viewport additions. A subsequent live-browser finding led to the strengthened icon-click regression above. |
| Earlier release gate | [Actions run 49141692266](https://github.com/palcchi/retouch-ui/actions/runs/49141692266) passed the full **66-test gate**, build, and deployment after the nested-icon correction. |
| Catalog and build | The check validated **111 examples / 11 categories**. Verified release for that pass: `58a70b5a6b20`. |

The host tests evaluate study setup functions and the host in the same browser realm within JSDOM. They verify state, event handling, focus targets, semantics, routing, and cleanup. Browser-only rendering APIs are shimmed; screenshot appearance, actual layout geometry, and native downloads are supported by the separate live Chromium observations above.

The [preview harness](../preview.html) now provides height choices of **360, 480, 667, 844, and 900 pixels** for repeatable compact-height reviews. These are viewport-size controls; physical mobile-keyboard and pinch behavior remain separate evidence.

## Scope of the result

This evidence combines targeted automated regressions with actual published-page Chromium use. It is not a Safari rendering assessment or a formal WCAG conformance audit. The recorded accessibility evidence concerns the controls and flows exercised here: keyboard alternatives, named controls, focus return, exposed state, live feedback, and reduced-motion behavior. The visualViewport tests use controlled browser-realm events, and the live constrained-height test uses a rendered iframe resize; neither establishes physical mobile-keyboard or native iOS pinch behavior.

## Widget refinement: build `dac8ff323eb8`

This pass improves the ten widgets as a compact design workbench. Larger specimens, more legible controls, and useful state details give each card a clearer purpose. The existing ten subjects, direct interaction, English content, light/dark themes, Pip, shared live DOM, and floating inspector remain intact.

The source release is [commit `082bcbe6a9f3c33f1d79e3c486fdbb82046f6ebc`](https://github.com/palcchi/retouch-ui/commit/082bcbe6a9f3c33f1d79e3c486fdbb82046f6ebc). [Actions run `49146747102`](https://github.com/palcchi/retouch-ui/actions/runs/49146747102) succeeded. The observations below belong to this build, rather than carrying earlier measurements forward.

### Composition and shared view

The layout uses **210px desktop/tablet rows**, **200px mobile rows**, **42px captions**, and a **1178px maximum content width**. These are authored layout decisions; the measured live checks covered the desktop and narrow compositions described below.

At the **1363px desktop viewport**, document client width and scroll width were both **1348px**, with space consumed by the classic vertical scrollbar. All ten study stages fit their cells, and both light and dark board compositions were visually reviewed.

The inspector stage measured a **transparent background** and **no box shadow**. Its visual enclosure is supplied by the actual widget surfaces. Pip now uses a concise concept heading and practical instruction. Clicking the nested theme SVG retained the open inspector and the entered Morph draft, preserving the earlier dismissal correction.

### Working study states observed live

| Study | Observed result on this build |
| --- | --- |
| Variable type | Selected **Rr** and changed the weight to **550**; the visible specimen followed both choices. |
| Spring motion | Release settled to **0px** with **At rest** feedback. |
| Progress ring | Advance changed **25% to 50%**. The four step markers updated to **true, true, false, false**, matching the progress value. |
| Focus dock | Choosing **Style** changed the canvas specimen and its accessible description. |
| Card stack | **Previous** wrapped from **1 to 3**. The same navigation remained readable and usable on the narrow board. |
| Save feedback | Save entered its pending state, completed successfully, and **Undo** restored the prior sample state. |
| Morphing composer | Empty submission produced validation; a valid submission produced the created receipt. Entered text survived inspection and theme/tab changes. |

All ten stage compositions were checked for fit. This interaction table records the controls actually exercised in the live refinement pass; it does not imply that every possible interaction was rerun manually. Automated setup and regression coverage supplies the complementary evidence below.

### Narrow board and compact editing

At **320 × 667px**, the board's document client width and scroll width were both **305px**, with the classic vertical scrollbar accounting for the remaining width. Wide study stages measured **277px**, square stages **132px**, and the ordinary study interior height was **156px**. The Morph stage measured **277 × 367px**. No horizontal stage overflow was observed. Stack Previous wrapped to the third card, its controls remained readable, and the dock fit the available width.

The mobile Morph editor was first submitted empty to exercise validation. It was then filled with title **“Mobile component draft”** and note **“Keep this note while the viewport changes.”** Opening the shared view retained these exact values.

With the textarea focused, the rendered frame was constrained to **320 × 360px**. Both editable fields retained **16px** text. The measured geometry was:

| Element | Vertical bounds within the 360px viewport |
| --- | --- |
| Title input | **67.4–107.4px** |
| Note textarea | **133.8–195.8px** |
| Create action | **221–253px** |
| Floating tabs | **304–344px** |

The viewport's client width and scroll width were both **320px**. The two fields, create action, and floating tabs were visible within the measured area.

After restoring **390 × 667px**, the nested theme SVG changed the inspector to dark mode. Switching **Code → Design guide → Preview** preserved the draft. Both reading views had client width and scroll width of **390px**, with **340px** content width.

This compact editing check used an actual rendered Chromium iframe resize while a field was focused. It did not open a physical operating-system keyboard or perform a native iOS pinch gesture. The controlled visualViewport regressions remain separate from real-device evidence.

### Automated, publication, and skill evidence

| Check | Result and scope |
| --- | --- |
| Full automated suite | **66/66 passed**, approximately **20.2 seconds**. |
| Catalogue check | **111 examples / 11 categories** validated. The 43-topic handbook remains part of the retained catalogue contract. |
| Standalone initialization | Full and compact example initialization checks passed. This establishes executable setup coverage; it does not replace rendered geometry review of every export. |
| Static build and publication | Build passed; [Actions run 49146747102](https://github.com/palcchi/retouch-ui/actions/runs/49146747102) succeeded for source release `082bcbe6a9f3c33f1d79e3c486fdbb82046f6ebc`. |
| Reusable skill | Saved skill revision `6cde2f06503f5f75704b752937d3439736273526` passed the official validator. All **15 authored files** were byte-identical across the saved skill and project copy. |
| Skill transferability trial | A fresh-context timer-product task produced a design plan that preserved the separate product's coral identity and existing state engine. This was a **design-plan trial**, not an implemented or rendered application test. |

### Refinement screenshots

These six captures were visually reviewed and correspond to the refinement build.

| Capture | Evidence |
| --- | --- |
| [Board, light](screenshots/refinement-board-light.jpg) | Refined ten-study composition and light surfaces. |
| [Board, dark](screenshots/refinement-board-dark.jpg) | Refined study hierarchy and dark surfaces. |
| [Inspector, dark](screenshots/refinement-inspector-dark.jpg) | Transparent stage, actual widget surface, concise Pip explanation, and floating navigation. |
| [Mobile board](screenshots/refinement-mobile-board.jpg) | Narrow board composition and legible specimen controls. |
| [Compact mobile editing](screenshots/refinement-mobile-editing.jpg) | Focused editor at constrained height, visible creation action, and floating tabs. |
| [Mobile inspector](screenshots/refinement-mobile-inspector.jpg) | Narrow shared view after the widget refinements. |

### Limits of this pass

The live evidence is from Chromium on desktop and responsive frames. It does not establish physical iOS/Android keyboard behavior, native pinch handling, Safari rendering, or formal WCAG conformance. The full-width, narrow-width, and compact-height observations apply to the recorded states; additional viewport combinations are supported by the implementation but are not presented as new manual measurements here.

The skill trial supports transferability at the planning level. It does not establish the appearance, interaction performance, or accessibility of a separate implementation. No new production backend, network service, or native-platform integration is implied by the richer widget specimens.

## Current App widgets and animated Pip pass: candidate `55957e091df8`

This pass restores the twelve composed app widgets as the default Playground collection and gives each three named visual versions. The ten UI studies remain a separate collection with their existing routes and learning sequence. All 22 live widget instances are retained while the host switches their visibility, so versions and task state can survive collection and inspector changes.

The source is [commit `2d70679151d074cd486a7ae8f0bf0eb88fa03d83`](https://github.com/palcchi/retouch-ui/commit/2d70679151d074cd486a7ae8f0bf0eb88fa03d83). Build, local test, and skill evidence are available below. Deployment status, rendered measurements, and new screenshots have not yet been recorded for this candidate.

### Version inventory

The names below come from the app-widget exports. They identify 36 compositions within twelve existing catalogue entries.

| App widget | Three named versions |
| --- | --- |
| Wi-Fi control | Signal, Radar, Panel |
| Flight status | Boarding, Journey, Gate |
| Walking activity | Route, Metrics, Trail |
| Focus timer | Dial, Digits, Session |
| Today’s tasks | Checklist, Board, Progress |
| Meeting room | Stage, Tiles, Room |
| Glass weather | Landscape, Forecast, Climate |
| Activity calendar | Month, Heatmap, Planner |
| Audio player | Vinyl, Studio, Wave |
| Team profiles | People, List, Orbit |
| Charging control | Gauge, Cells, Battery |
| Quick note | Paper, Journal, Index |

Version controls update a scoped presentation attribute while retaining the existing content nodes and task lifecycle. Selected versions expose pressed state and keyboard selection. The guide describes the three versions and can return to the live Preview with a chosen version. These source contracts still require the rendered review below before claiming that every composition fits its viewport.

### Pip and collection contracts

Pip's ambient help is separate from the guided tour. The companion moves into the active dialog's top layer, carries local authored context, offers another tip or the design guide, and preserves the user's minimized choice. Phones start with the companion minimized. Opening a tip, changing context, or showing a reaction must not take focus from an active task or silently reopen dismissed help.

The mascot source uses CSS animation for breathing/blinking, event-driven bounded gaze, and finite reaction timers. Visibility, intersection, reduced-motion, dynamic-face, and teardown behavior have focused automated coverage. This does not establish how noticeable or comfortable the motion is in the rendered interface; the live review will assess that separately.

App task timers retain their underlying state across version and collection changes. A timer continuing in a hidden collection is distinct from mascot animation being suspended. Do not describe all hidden task work as paused without evidence for that specific task.

### Available automated and skill evidence

| Check | Recorded result and limit |
| --- | --- |
| Full local suite | **80/80 passed**, approximately **21.96 seconds**. |
| Source catalogue check | **111 examples / 11 categories** validated; the 43-topic handbook remains retained. |
| Static build | Candidate **`55957e091df8`** built successfully. |
| App-version coverage | Tests exercise all twelve sets of version controls, selected state, keyboard changes, same-child retention, and disposal. Focus, note, Wi-Fi, audio, charging, and calendar tests verify shared task values across representative versions. |
| Host coverage | Tests cover default App widgets, matching collection panels/routes, state retention through inspection and collection changes, minimized/contextual help, protected chat interactions, and pausing a tour before hiding its required collection. |
| Mascot coverage | Focused tests cover scoped and replaceable reactions, motion preference changes, hidden/offscreen faces, dynamic registration/removal, abort cleanup, and mascot activation without unrelated bubble actions. |
| Saved skill | Revision `8e67f24e8cefa72ccaacdd8a698a18f7790567e2` passed the official validator. All **15 authored files** matched the project copy, and the saved state was verified clean. |
| Skill transferability trial | A fresh-context reading-app plan retained the separate product's teal identity and proposed three distinct progress presentations, shared state/draft/caret handling, optional dismissible help, and mobile/reduced-motion/lifecycle requirements. This was a **planning trial**, not an implemented or rendered reading app. |

The app-only Library layout now uses two columns, and large app-widget covers have a 424px height. Those last gallery adjustments followed the recorded local aggregate run; the publication workflow will run the complete suite again. Their rendered fit remains part of the live review.

### Focused live-review priorities

1. **All version compositions:** inspect the twelve widgets in their three versions on desktop and at narrow widths. Check the lower version controls, text wrapping, calendar date rows, meeting faces, and form actions. Confirm versions change composition or focal visualization while preserving one recognizable task.
2. **Chat placement:** open the longest authored tips, particularly Weather, Flight, Notes, Connectivity, and Focus. At 320px and 390px widths, compare the full companion bounds with the inspector's scrollable content and floating navbar. The current narrow CSS reserves 320px below the body; a long tip may require more room. At heights of 600px or less, the inside companion is intentionally hidden and the body reservation changes. Record any correction and its actual geometry separately.
3. **Editing and modal continuity:** retain an unsaved Notes draft through Paper, Journal, Index, inspection, reading tabs, theme changes, and collection switching. Check the 16px field text, visible save action, caret/selection, keyboard-height treatment, and correct focus return. Keep physical-device claims separate from responsive-frame evidence.
4. **Running task continuity:** change versions while Focus is running or real audio is playing, then move between collections and the inspector. Verify one timer/media instance, consistent state, and truthful feedback. A hidden task's completion should not unexpectedly replace the explanation for an unrelated inspected widget.
5. **Optional help:** minimize/reopen Pip, choose another tip, open its guide, and switch context. Confirm actual expanded state, no focus theft, and no unrequested re-expansion. The first Escape inside an expanded bubble should dismiss that help without accidentally dismissing the entire inspector.
6. **Tour and collection recovery:** start the tour from App widgets, verify it selects UI studies, and pause it before hiding its required target. Preserve the prior widget version and task state on return. Hidden collections must not expose focusable controls in the rendered interface.
7. **Motion and reduced motion:** visually inspect blinking, gaze, and finite reactions. Change motion preference during a reaction, move the face offscreen, and leave the route. Distinguish static acknowledgment from continuous activity and retained task timing.
8. **Library and export:** inspect app-only Library columns and the enlarged large-widget covers. Confirm version controls remain reachable in full and compact exported examples; setup tests alone do not establish rendered fit or native media playback.

### Pending evidence and limits

CI/deployment status, live Apps/Pip observations, rendered geometry, and the new screenshot set are **pending**. The earlier build's passing visual checks are not reused as observations for these changes. No physical mobile keyboard, native iOS pinch, Safari rendering, or formal accessibility-conformance claim is made for this candidate. The skill transferability result is limited to the design plan.
