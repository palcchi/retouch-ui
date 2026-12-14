# Retouch UI: design and behavior review

This report records build-specific implementation and browser evidence for [Retouch UI](https://palcchi.github.io/retouch-ui/). The **v3.4 whole-library audit** is implemented and deployed, with a final narrow-navigation refinement recorded below. It contains 112 examples across 11 categories, a shared Library inspector, custom select controls, authored optical refraction, mouse-following Pip, and mobile viewport refinements. Exact source, build, CI, and rendered evidence are identified below. Earlier results remain tied to their own builds and are not relabeled as new device coverage.

The latest [14 December 2026 audit repair](#audit-repair--14-december-2026) records adaptive previews, interaction clearance, focused composition changes, and framework source parity. Its evidence is separate from the earlier release history below.

The prior CSS build `d3a041f3bbb3` completed its [deployment workflow](https://github.com/palcchi/retouch-ui/actions/runs/49153116993) successfully. Its final affected-layout review was superseded by the broader v3.4 pass. Build `5fd048fad4ce` remains the last separately recorded 36-version phone sweep; that evidence is retained below.


## Whole-library interaction audit — v3.4

### Implemented scope

- Every Library category opens the same floating Preview / Code / Design guide inspector over a blurred background. The existing iframe stays inside its original dialog and retains its browsing context; no iframe reparenting is used.
- Catalogue controls, validation, recovery paths, manual QA content, and settings remain available in compact previews. Per-example card and expanded heights support vertical scrolling instead of hiding functional content.
- Added the discoverable `custom-select` example and refined the editable combobox. Host width and speed controls use a consistent custom listbox. Keyboard selection, disabled and empty states, cancellation, and bounded popup placement have focused regressions.
- Foundation typography presets, border control, theme lifecycle, purposeful dashboard datasets, settings Save/Revert, checkout validation, canvas cancellation/native zoom, timeline focus, and recovery flows received behavior changes as well as visual refinements.
- Glass examples apply SVG displacement to their own authored scene. This is actual optical displacement within a bounded scene, with an explicit opaque/blur fallback; it does not claim arbitrary DOM refraction or identical native Apple rendering.
- Collapsed Pip follows a fine-pointer desktop mouse with bounded, cancellable spring motion. It docks while reading, typing, navigating by keyboard, zooming, using touch, or requesting reduced motion. Nonmodal Library cards do not block following.
- The viewport helper resolves editable focus inside same-origin previews, preserves draft/caret/zoom, and reveals clipped fields only after viewport changes. Pointer/focus bridges validate known iframe sources and transmit no field values.
- Shared springs stop scheduling frames when paused; example-owned request timers, media listeners, observers, measurement work, and temporary export resources release their work on teardown.

### Navigation and attribution additions

The website now uses a text-only wordmark and floating capsule navigation with four primary destinations visible on phones. A Credits & reuse page supplies HTML/Markdown credit, bundled original-material terms, and third-party notices. Standalone exports retain the full original-material license and one readable linked footer; copied source formats retain valid comment headers. The custom license and the skill acknowledgement workflow explicitly preserve third-party rights and do not claim ownership of generic techniques or independently created work.

### Verification status

The initial whole-library source commit `96ae7e907dee05f687f08cad8dc11ead06279102`, build `862655437801`, passed **138/138 tests** and deployed successfully. The navigation/attribution candidate, commit `b7b1120c01df0c2bc3abd6bc99f1568974e2f661`, build `89d6bee43549`, passed **147/147 local tests** in **36,561 ms**, plus catalogue validation for **112 examples / 11 categories**. Its GitHub build job independently passed **147/147 tests** in **15.67 seconds** and emitted the same build hash. All **121 publication files** matched the created Git tree. Native screen-reader operation and physical iOS/Android keyboard/pinch behavior are not inferred from synthetic viewport tests.


### Whole-library rendered checks: build `862655437801`

These observations precede the final text-branding/navigation build and remain attributed to the build actually loaded.

| Area | Observed result |
| --- | --- |
| Foundation state and continuity | Forest was selected and the local preference saved. Opening Inspect, visiting Code and Design guide, returning to Preview, and changing to dark mode retained Forest and the saved result. Closing returned focus to the original Inspect link and retained the same state in its gallery preview. |
| Custom selection | End and Enter committed Jules Ford. The first Escape closed the popup and retained the outer inspector. The second Escape exposed an unconditional `preventDefault` defect; the final candidate corrects it and adds a regression that failed before the fix. Its final rendered recheck is recorded separately. |
| Refractive glass | Increasing refraction to 42 and shifting the authored scene visibly bent grid segments at the lens edge. Text and toolbar controls remained sharp. This is bounded SVG scene displacement, not arbitrary web-page sampling. |
| Desktop Pip | Minimizing the tip enabled physical avatar movement in response to pointer movement over the inspector and its live iframe. The open tip remained docked for reading. Lifecycle and reduced-motion behavior have separate automated coverage. |
| 320 × 360 inspector | The host width dropdown fit inside the scrolling inspector: popup top 149px, height 102px, scroll height 186px. Hidden choices remained reachable by scrolling. |
| 320px form | All three editable fields computed to 16px. The document measured 320px wide with 320px scroll width. A filled name survived changing the frame height from 667px to 360px. The viewport metadata preserved native zoom. This was an iframe resize, not an operating-system keyboard test. |
| 768 × 667 weather inspector | Landscape weather remained readable in dark mode. The expanded Pip bubble occupied a separate column with about 31px between its edge and the widget, and the version buttons remained visible. |
| 320px wallet flow | The inner document measured 280px width and 280px scroll width, with a 16px text field. The card and lower editor remained available through vertical scrolling. |

The final source review also found and corrected a breakpoint focus handoff: entering closed mobile navigation moves focus out of the newly inert sidebar; returning to desktop moves focus off disappearing mobile controls. Visible content keeps focus. This has a behavioral regression covering both directions.


### Published release checks: build `89d6bee43549`

[Workflow 49158461429](https://github.com/palcchi/retouch-ui/actions/runs/49158461429) completed successfully for commit `b7b1120c01df0c2bc3abd6bc99f1568974e2f661`. The browser loaded the exact `89d6bee43549` build metadata.

- Desktop light and dark modes showed the floating capsule, text-only `retouch ui` wordmark, and all four destinations. At the recorded desktop size, document client width and scroll width both measured **1348px**. The wordmark contained no SVG icon.
- The fixed custom-select Escape path was verified in the actual browser: the first Escape closed the inner popup while keeping one modal inspector; the second Escape closed the inspector.
- An open mobile drawer was resized to desktop and focus moved from its hidden mobile control to Playground in the primary navigation. A desktop Library sidebar link was focused before changing to 320px; focus moved to the now-visible menu button.
- Copy HTML credit reported success, and the browser clipboard contained the exact linked attribution snippet. The published standalone custom-select page exposed a readable **Built with Retouch UI** link in a `position: static` footer, followed by Attribution & license.
- At 320px, document client and scroll width were both **305px** (15px classic scrollbar). All four navigation targets remained in bounds, but equal-width columns broke Playground and Handbook across lines. The final CSS refinement allocates width according to label length while preserving the 44px minimum target. The automated gate remains unchanged, and build-specific measurements above are not reassigned to the CSS refinement.

Release captures: [desktop light](screenshots/v34-desktop-light.jpg) and [desktop dark](screenshots/v34-desktop-dark.jpg). These captures precede the narrow-label-only refinement; its styles do not change this desktop view.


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
| [Source commit 2d70679151d074cd486a7ae8f0bf0eb88fa03d83](https://github.com/palcchi/retouch-ui/commit/2d70679151d074cd486a7ae8f0bf0eb88fa03d83), initial feature build `55957e091df8` | The local aggregate passed **80/80** in approximately **21.96 seconds**. [Actions run 49150167744](https://github.com/palcchi/retouch-ui/actions/runs/49150167744) succeeded. Its live review established version/state behavior and exposed composition and chat-clearance defects; this evidence is separated from the corrected candidate below. |
| [Corrected source commit fd5e55e70ff323eddd468140507659bb29a182fd](https://github.com/palcchi/retouch-ui/commit/fd5e55e70ff323eddd468140507659bb29a182fd), build `5fd048fad4ce` | **83/83 local tests passed** in approximately **26.37 seconds**, with **111 examples / 11 categories** validated and build passing. All **100 publication files** matched the created Git tree. [Actions run 49151603018](https://github.com/palcchi/retouch-ui/actions/runs/49151603018) succeeded, and the public build metadata was confirmed. Live rechecks verified the grid repair, measured phone-chat clearance, and all 36 app versions at 320px. Two further CSS refinements identified during this review remain pending publication. |
| [CSS refinement source commit 0623d5ad2401c82c26201375352ad2bbe2dd8734](https://github.com/palcchi/retouch-ui/commit/0623d5ad2401c82c26201375352ad2bbe2dd8734), candidate build `d3a041f3bbb3` | Tablet inspector spacing and Landscape weather readability were refined in two source files, with no JavaScript behavior changes. The **111-example / 11-category** check and build passed, and all **100 publication files** again matched the created Git tree. [Actions run 49153116993](https://github.com/palcchi/retouch-ui/actions/runs/49153116993) succeeded. The final affected-layout review was incorporated into the later v3.4 pass. |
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

## Current App widgets and animated Pip pass: candidate `d3a041f3bbb3`

This pass restores the twelve composed app widgets as the default Playground collection and gives each three named visual versions. The ten UI studies remain a separate collection with their existing routes and learning sequence. All 22 live widget instances are retained while the host switches their visibility, so versions and task state can survive collection and inspector changes.

The initial feature source was [commit `2d70679151d074cd486a7ae8f0bf0eb88fa03d83`](https://github.com/palcchi/retouch-ui/commit/2d70679151d074cd486a7ae8f0bf0eb88fa03d83), build `55957e091df8`. Its deployment succeeded and its live review identified the first three corrections recorded below. The corrected publication is [commit `fd5e55e70ff323eddd468140507659bb29a182fd`](https://github.com/palcchi/retouch-ui/commit/fd5e55e70ff323eddd468140507659bb29a182fd), build `5fd048fad4ce`. It passed local checks and [its publication workflow](https://github.com/palcchi/retouch-ui/actions/runs/49151603018); its public metadata was confirmed before the second live review. That review found two more CSS refinements, now published as source [commit `0623d5ad2401c82c26201375352ad2bbe2dd8734`](https://github.com/palcchi/retouch-ui/commit/0623d5ad2401c82c26201375352ad2bbe2dd8734), candidate build `d3a041f3bbb3`. The latest [publication workflow](https://github.com/palcchi/retouch-ui/actions/runs/49153116993), final affected-layout checks, and screenshot set remain pending.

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

Version controls update a scoped presentation attribute while retaining the existing content nodes and task lifecycle. Selected versions expose pressed state and keyboard selection. The guide describes the three versions and can return to the live Preview with a chosen version. All 36 versions were clicked and measured in the 320px frame on `5fd048fad4ce`; this establishes the narrow layout result recorded below, rather than a guarantee for every viewport or every content state.

### Pip and collection contracts

Pip's ambient help is separate from the guided tour. The companion moves into the active dialog's top layer, carries local authored context, offers another tip or the design guide, and preserves the user's minimized choice. Phones start with the companion minimized. Opening a tip, changing context, or showing a reaction must not take focus from an active task or silently reopen dismissed help.

The mascot source uses CSS animation for breathing/blinking, event-driven bounded gaze, and finite reaction timers. Visibility, intersection, reduced-motion, dynamic-face, and teardown behavior have focused automated coverage. This does not establish how noticeable or comfortable the motion is in the rendered interface; the live review will assess that separately.

App task timers retain their underlying state across version and collection changes. A timer continuing in a hidden collection is distinct from mascot animation being suspended. Do not describe all hidden task work as paused without evidence for that specific task.

### Available automated and skill evidence

| Check | Recorded result and limit |
| --- | --- |
| Corrected full local suite | Build **`5fd048fad4ce`** passed **83/83** in **26,368ms** (approximately **26.37 seconds**). The initial feature build had passed 80/80 before the additional regression checks. This result is not relabeled as a new local suite run after the final CSS refinements. |
| Source catalogue check | **111 examples / 11 categories** validated; the 43-topic handbook remains retained. |
| Static build and publication manifest | Both **`5fd048fad4ce`** and the latest CSS candidate **`d3a041f3bbb3`** passed catalogue validation and build; each had **100 publication files** verified against its created Git tree. The earlier deployment succeeded and was confirmed live. The latest CI/deployment workflow is running. |
| App-version coverage | Tests exercise all twelve sets of version controls, selected state, keyboard changes, same-child retention, and disposal. Focus, note, Wi-Fi, audio, charging, and calendar tests verify shared task values across representative versions. |
| Host coverage | Tests cover default App widgets, matching collection panels/routes, state retention through inspection and collection changes, minimized/contextual help, protected chat interactions, and pausing a tour before hiding its required collection. The added background-completion regression verifies that a hidden collection or unrelated running app cannot replace the inspected Pip context. |
| Companion clearance coverage | Two new tests verify reservation of the measured companion height, bottom offset, and gutter, including changed content, viewport changes, absent ResizeObserver, minimized/hidden/short-height states, and disposal. These use controlled geometry and do not establish the final rendered bounds. |
| Mascot coverage | Focused tests cover scoped and replaceable reactions, motion preference changes, hidden/offscreen faces, dynamic registration/removal, abort cleanup, and mascot activation without unrelated bubble actions. |
| Saved skill | Revision `8e67f24e8cefa72ccaacdd8a698a18f7790567e2` passed the official validator. All **15 authored files** matched the project copy, and the saved state was verified clean. |
| Skill transferability trial | A fresh-context reading-app plan retained the separate product's teal identity and proposed three distinct progress presentations, shared state/draft/caret handling, optional dismissible help, and mobile/reduced-motion/lifecycle requirements. This was a **planning trial**, not an implemented or rendered reading app. |

The app-only Library layout uses two columns, and large app-widget covers have a 424px height. These gallery changes are included in the corrected build’s 83-test aggregate. The rendered Library dimensions below belong to the initial feature build; they have not been relabeled as a new measurement on `5fd048fad4ce`.

### Initial feature-build observations and corrections

The observations in this section belong to **`55957e091df8`**. They are not claimed as rechecks of the corrected build.

At the **1363px desktop viewport**, all twelve app widgets were switched through their second and third versions using their actual controls. No horizontal overflow or controls outside their bounds was found in the third versions. This fit check did not guarantee correct composition: the live review also found that the Music and Activity art grids had collapsed.

An unsaved Notes draft survived **Index → shared inspector → Code → Design guide’s Try Journal action → theme change → close → UI studies → App widgets**. Real audio reached `readyState: 4` with observed `currentTime: 0.545`, and playback survived Studio and Vinyl selection. The vinyl animation’s computed play state was running; Pip's happy/blink CSS animation was also observed running.

The App widgets Library category rendered **two 505.5px columns**. Its large Meeting, Weather, and Calendar iframe previews measured **422px** high, while ordinary widget previews measured **298px**. These are measured iframe dimensions, distinct from the authored 424px large-cover height.

Setting the interface's Reduced motion control applied `data-motion="reduce"`. Pip's face and eyes then had computed animation **none**, and the face exposed `data-pip-active="false"`. The session was restored to system motion afterward.

A separate **320 × 667px → 320 × 360px** Notes check resized the live preview frame while its textarea remained focused. The `pg-keyboard-open` class was active; the inspector body occupied **45–284px**, the textarea occupied **95–267px** with **16px** text, and the navbar occupied **298–350px**. The companion's computed display was **none**. Document client width and scroll width were both **320px**. Returning to 667px cleared the keyboard class and retained the entered draft. This was a rendered iframe-height exercise, not a physical keyboard test.

| Finding | Corrected source behavior | Current verification scope |
| --- | --- | --- |
| Repeated shared `.aw-widget .aw-body` defaults overrode Music and Activity’s grid composition, collapsing their artwork. | Shared descendant defaults now use the lower-specificity `:where(.aw-widget)` prefix. Widget-specific composition rules retain priority when all example styles are combined. | The full 83-test aggregate passed. Live on **`5fd048fad4ce`**, both compositions had computed display **grid**: Music’s visual measured **140.7 × 190px**, and Activity’s map measured **85 × 168.86px**, recovering from the earlier roughly 2px collapse. |
| At **320 × 667px**, expanded Weather help began at **335.22px** while the inspector body extended to **347px**, an **11.78px overlap**. | The companion measures its actual height and resolved bottom offset, adds a **12px gutter**, and exposes that clearance to the inspector body. ResizeObserver and direct content/viewport updates keep the reservation current; minimized, short-height, keyboard, tour, and teardown states release it appropriately. | Two controlled-geometry regressions and the full aggregate passed. Live on **`5fd048fad4ce`**, the inspector body ended at **323.21875px** and the Weather bubble began at **335.21875px**, an exact **12px gap**. The resolved clearance was **343.79px**. This phone check does not cover every possible authored tip or the separate tablet issue below. |
| A valid completion event from a hidden or unrelated app could replace the open inspector’s Pip explanation. | Context updates are now limited to the active collection and, while inspection is open, the inspected widget. Task state and its underlying completion are retained. | A focused background-event regression passes within the 83-test aggregate. This is automated context evidence, not a newly observed timed completion in the live browser. |

### Corrected-build live review: `5fd048fad4ce`

The public build identifier was confirmed before these rechecks. Music and Activity regained their intended grid composition, and expanded Weather help cleared the phone inspector by exactly **12px**, as measured in the correction table above.

All **36 app versions** were selected through their actual controls in a **320px** Chromium frame. Document client width and scroll width were both **305px**, reflecting the frame’s classic 15px scrollbar. Every widget measured **279px wide**; ordinary widgets were **276px high**, and the large widgets were **400px high**. No version had horizontal widget overflow or a button, input, textarea, or select rectangle outside its widget bounds. This is a rendered fit sweep across every named version, not a formal accessibility audit or a physical-device test.

The same review found two additional issues. Their CSS changes are published in the `d3a041f3bbb3` source candidate, affecting the app-widget stylesheet inside `src/demos/app-widgets.js` and the host’s `src/playground.css`. No new JavaScript behavior or test logic is part of these refinements. The latest full local **83/83** result remains attached to `5fd048fad4ce`; the new candidate passed catalogue validation and build, while its publication workflow is still running.

| Finding on `5fd048fad4ce` | CSS refinement in `d3a041f3bbb3` | Verification still needed |
| --- | --- | --- |
| At **768 × 667px**, expanded Pip help overlapped the Weather inspector. The phone’s measured-clearance solution did not establish the tablet layout. | Keep the inspector and chat side by side from **701–900px**, preserving **280px** of right padding with full available width and no restrictive maximum. Stack the companion below the content only at **700px or less**. | Confirm the next published build and measure tablet content, bubble, and navbar separation with expanded help. |
| Landscape weather’s condition text inherited a muted theme color, and its bright photograph weakened legibility. | Scope white condition text, a stronger photographic scrim, and text shadow to **Landscape**. Forecast and Climate remain separate presentations. | Review the next publication in both themes for readable weather text and balanced image contrast. No contrast-ratio claim has been measured. |

### Focused live-review priorities

1. **All version compositions:** inspect the twelve widgets in their three versions on desktop and at narrow widths. Check the lower version controls, text wrapping, calendar date rows, meeting faces, and form actions. Confirm versions change composition or focal visualization while preserving one recognizable task.
2. **Chat placement:** recheck the prepared tablet fix at 768px, then compare expanded help with the scrollable content and floating navbar at phone widths. The corrected phone source reserves measured companion height plus its bottom offset and a 12px gutter; Weather’s exact 12px gap is verified on `5fd048fad4ce`. Other long authored tips and the tablet side-by-side layout still need their own evidence. At heights of 600px or less, the inside companion is intentionally hidden and the body reservation changes.
3. **Editing and modal continuity:** retain an unsaved Notes draft through Paper, Journal, Index, inspection, reading tabs, theme changes, and collection switching. Check the 16px field text, visible save action, caret/selection, keyboard-height treatment, and correct focus return. Keep physical-device claims separate from responsive-frame evidence.
4. **Running task continuity:** change versions while Focus is running or real audio is playing, then move between collections and the inspector. Verify one timer/media instance, consistent state, and truthful feedback. A hidden task's completion should not unexpectedly replace the explanation for an unrelated inspected widget.
5. **Optional help:** minimize/reopen Pip, choose another tip, open its guide, and switch context. Confirm actual expanded state, no focus theft, and no unrequested re-expansion. The first Escape inside an expanded bubble should dismiss that help without accidentally dismissing the entire inspector.
6. **Tour and collection recovery:** start the tour from App widgets, verify it selects UI studies, and pause it before hiding its required target. Preserve the prior widget version and task state on return. Hidden collections must not expose focusable controls in the rendered interface.
7. **Motion and reduced motion:** visually inspect blinking, gaze, and finite reactions. Change motion preference during a reaction, move the face offscreen, and leave the route. Distinguish static acknowledgment from continuous activity and retained task timing.
8. **Library and export:** inspect app-only Library columns and the enlarged large-widget covers. Confirm version controls remain reachable in full and compact exported examples; setup tests alone do not establish rendered fit or native media playback.

### Pending evidence and limits

Build **`5fd048fad4ce`** has a successful deployment and the rendered correction rechecks described above. Candidate **`d3a041f3bbb3`** has passed catalogue validation and build; its **CI/deployment, tablet-chat and Landscape readability rechecks, and final screenshot set remain pending**. Initial feature-build observations remain explicitly tied to `55957e091df8`; they are not reused as measurements from a later build. No physical mobile keyboard, native iOS pinch, Safari rendering, or formal accessibility-conformance claim is made. The skill transferability result is limited to the design plan.


## 3.5 cross-stack and landing-comparison review — 14 December 2026

### Scope and source evidence

The source now includes four named patterns (`theme-system`, `study-layout`, `custom-select`, `study-morph`) in nine targets: React, Vue, Svelte, Next.js, Tailwind with React/TypeScript, SwiftUI, React Native/Expo, Flutter, and Jetpack Compose. This is 36 explicit implementations alongside the existing 112-example vanilla catalog. Native source is presented with native execution instructions, not an HTML substitute.

Five web projects passed their framework/type checks and real production builds. Next.js produced four statically exported example routes under the configured Pages base path. The first full integration build wrote catalog, actual source records, and complete project archives. A Svelte rune-name conflict, a Tailwind CSS declaration issue, and fresh-source Next route-type generation were corrected during these checks.

The two complete Fieldwork pages share a fictional product brief, content, sample pricing, project task state, focus timer, editable note, FAQ, and local signup behavior. The baseline is a credible authored conventional SaaS composition; the second deliberately applies Retouch UI. This is not an independent model benchmark or a conversion experiment. The focused comparison suite passed 17 tests.

### Integration defects found and corrected

The implementation inspector review added 19 focused behavioral and packaging checks. It reproduced and corrected invalid source caching that prevented retry; wrong focus return when opened by the caption; zero-width entry geometry on direct Code/Guide links; focus left in hidden panes; focus lost on retry replacement; late iframe loads unpausing hidden work; repeated route synchronization unpausing unrelated frames; and Close creating an extra Back-history entry.

The retained preview tests observe the same iframe, window, document, parent, and edited input node across inspection, panels, close, and target switching. Pending source fetch reuse updates only the current inspector. Message handling is restricted to exact owned frame windows and the expected origin. Native targets do not mount preview iframes. Complete source copies and source-map selection are exercised.

The ZIP writer round-trips text, binary bytes, empty files, and executable permissions through Python's independent zipfile reader. Synthetic nine-target packaging checks all 36 mappings, source bytes, required notices, generated/private-file exclusions, and missing-file rejection.

### Portable skill and installation

The revised skill routes web/native implementation, agent portability, and same-brief comparisons to dedicated references. In a hypothetical Flutter rescheduling brief, a fresh-agent evaluation chose to preserve the app's coral brand and existing date picker, distinguished source review from native QA, and supplied documented multi-agent installation steps. Its feedback led to clearer native hit-target units, renderer-neutral verification language, and an explicit warning that the web source-audit helper skips Dart, Swift, and Kotlin.

The canonical personal skill passed the official validator and its saved state was verified. An isolated local-source Skills CLI installation preserved all 21 package files byte-for-byte. A further installer run selected Codex, Claude Code, Cursor, and OpenCode successfully, using the common skill directory and the CLI-managed Claude Code link. This validates installation/discovery and package integrity; it does not prove identical behavior from every AI model. The public GitHub-source command follows the official Skills CLI format.

### Native evidence and remaining execution boundaries

React Native passed TypeScript, Expo dependency alignment, three state tests, and actual Android/iOS Hermes exports. These are bundling and source checks, not native app or device QA. Swift/Dart/Kotlin/Gradle source grammar, manifests, XML/YAML, exact license copies, and the official Gradle wrapper hash/mode were checked.

The independent native workflow prepares macOS Swift build/XCTest, Expo checks/exports, Flutter analyzer/widget tests, and Android Compose assembly/unit tests/lint. Its repository results must be observed before marking those SDK checks passed. No physical iPhone/iPad/Android keyboard, pinch-zoom, VoiceOver, or TalkBack coverage is implied by a desktop browser or source check.

Rendered and deployment evidence for the final published build is recorded below after publication.

### First published 3.5 release: `a6f2021cf1bd`

Commit [`501558e9`](https://github.com/palcchi/retouch-ui/commit/501558e9b474393f0488c499410c8d83a0aaacef) passed the [Pages workflow](https://github.com/palcchi/retouch-ui/actions/runs/49163028593): **183/183 tests**, five framework checks/builds, and a successful public deployment. Every one of the 355 source files and its executable mode matched the published Git tree. Ten downloadable archives were independently read and their 222 entries matched source bytes; the Compose wrapper retained its binary hash and executable launcher.

The actual public GitHub installation command installed Retouch UI for Codex, Claude Code, Cursor, and OpenCode in an isolated project. All **21 skill files** matched the published package byte-for-byte and the CLI-managed Claude Code link resolved correctly.

Live Chromium review observed the following on the deployed Fieldwork pages:

- Both landing designs render their distinct hierarchy and the same project/task contract. The Retouch page was reviewed in light and dark appearance after its transition settled.
- Task completion remains selected across Grid/List changes. Retouch signup cancellation/reopening retains the draft; valid local submission displays the workspace result. The generic form displays field-specific errors and focuses the first invalid field.
- Yearly pricing changes to the documented illustrative $144/member/year; FAQ disclosure, note-save feedback, and start/pause focus timer controls work.
- The comparison renders a real **320px** child viewport and retains the completed Retouch task after Generic → Retouch switching, including reduced motion.

The native workflow [49163028609](https://github.com/palcchi/retouch-ui/actions/runs/49163028609) passed SwiftUI/macOS compilation plus **3 XCTest cases**, Expo alignment/TypeScript/**3 state tests**/Android+iOS Hermes exports, and Compose debug APK compilation/JVM tests/Android lint. Flutter analysis and three model tests passed, but the composer widget test found a reduced-motion `AnimatedSize(Duration.zero)` layout mutation. The follow-up renders static sizing when motion is reduced and retains the original failing test plus a new grid/list regression; its post-fix SDK result must be read from the next CI run.

The Expo starter's **22 dependency audit findings** remain documented in its `DEPENDENCY-AUDIT.md`. They are primarily CLI/bundler paths but npm classifies them under production dependencies; the current dependency constraints do not admit the reported patched versions. No force fix or incompatible override was applied.

Screenshots in `docs/screenshots/v35-*.jpg` are live page captures. Responsive iframe checks establish CSS layout behavior, not physical iOS/Android keyboard, pinch, VoiceOver, or TalkBack coverage.

### Verified follow-up: `532355c157ff`

The [Pages run 49164317563](https://github.com/palcchi/retouch-ui/actions/runs/49164317563) passed **186/186 tests** and deployed commit `5f3d5b2995059343f120a8df40f022bbd023f434`. The [native run 49164317571](https://github.com/palcchi/retouch-ui/actions/runs/49164317571) passed all four jobs. Flutter 3.35.7 / Dart 3.9.2 reported a clean analyzer and **5 passing tests**, including the unchanged original composer regression and new reduced-motion layout regression. Flutter's validation record now links that exact successful job.

Live web-runtime checks used actual controls in all five compiled implementations: React kept a typed composer title through Code → Design guide → Preview and Copy returned the real TypeScript file; Vue committed Theo through ArrowDown/Enter; Svelte retained two completed tasks through Grid/List; Next.js retained dark appearance across reading tabs; Tailwind committed Aya through its rich selector. Native SwiftUI Code displayed actual `.swift` source and a complete project ZIP. Next's embedded header correctly settled to `display:none` after its ready handshake; the initial pre-hydration snapshot was not treated as a persistent rendering defect.

The final hosted responsive harness was read at **320, 390, and 768 CSS px**. At 320px, both standalone Fieldwork documents had client/scroll widths **305/305px** with the desktop browser's 15px scrollbar. In Fit mode the comparison document also measured 305/305px and its visible child measured **261px**, confirming the removal of the old minimum width. At 390px the Vue collection measured 375/375px; all four floating navigation links fit. At 320px the navigation text fit each link. The open Code inspector measured 320/320px, with file selector, Copy, Preview, Code, Design guide, and theme controls inside its width. The tablet inspector measured 768/768px.

The Retouch landing form's fields rendered at **16px**. During a **320 × 844 → 320 × 360px** responsive-height exercise, its existing workspace draft remained intact. The dialog was bounded to **y=6–354px** and its 608px content remained scrollable in a 346px client area. This is responsive-frame evidence, not a physical keyboard or native pinch-zoom result.

An expanded Pip tip could cover the final implementation-gallery Inspect action. The scoped correction measures the current bubble and bottom inset, reserves additional page scroll room, and applies scroll margins to gallery/footer links. A new focused regression passed within **20/20 implementation checks**, covering expanded/collapsed geometry, inspection, and teardown. The shared coach and other library flows were left unchanged.

### Final release verification: `25f825e26f22`

Commit `adbea1bd4e207a37f2c163c8f024c4022f20c0cc` passed [Pages run 49165022235](https://github.com/palcchi/retouch-ui/actions/runs/49165022235), including **187/187 tests**, all five web checks/builds, and successful deployment. [Native run 49165022279](https://github.com/palcchi/retouch-ui/actions/runs/49165022279) also passed all four jobs; the final Flutter job again reported a clean analyzer and five passing tests.

The live gallery and comparison both reported build `25f825e26f22`. With Pip left expanded, the browser measured its bubble at **324.39px high** and the implementation-page reserve at **371px**. Activating the final React Morphing composer Inspect link opened that exact inspector without minimizing Pip or activating its tip controls. Comparison frames carried the same version, and the initial desktop status correctly described both designs at the same viewport setting.

The installation page's Cursor selection copied exactly `npx skills add palcchi/retouch-ui --skill retouch-ui -a cursor`. The common rich-selection instructions use “option” and “choice” because the web examples select a teammate while native examples can select a workspace.

## Audit repair — 14 December 2026

### Scope and verification

Candidate build **`1d54f9533401`**, based on `9e433367672d9bc77d366e5e671e706617d6e085`, preserves **112 Library examples across 11 categories**, all 36 app-widget versions, and existing example routes. The two additional direct-link examples remain in the **114 standalone exports**. This repair addresses the identified layout and interaction defects; it is not a new numerical audit score or a claim that every demo was redesigned.

- `npm run check` passed syntax, unique IDs, related links, and standalone serialization for all 114 exports.
- `npm test` passed **196/196 tests**, with no failures or skips. The aggregate includes ten tests mounting the actual compiled web components, plus retained lifecycle, navigation, accessibility semantics, export, state, and responsive regressions.
- `npm run build` passed checks and production compilation for React, Vue, Svelte, Next.js, and Tailwind, then generated nine target projects, 36 explicit implementation records, and complete source archives.
- `npm run docs` regenerated the catalogue references. `git diff --check` passed.
- Native source was not changed or revalidated with platform SDKs in this repair. The four native targets keep their existing platform-specific scope and validation records.

### What changed

The shared preview runtime now measures intrinsic specimen height. The host validates the sending iframe, current width, compact mode, and finite bounds before changing the stage height. Small controls occupy less empty space; forms and flows receive the height needed for their actions and results. Gallery and Inspector use the same concise title. The same iframe remains mounted during inspection, preserving its draft and interaction state.

Pip protects visible menus, selection lists, dialogs, marked inline action panels, and focused editing/range/color/file controls. It docks in a clear corner and temporarily hides when there is no clear position. Frame references stay local to the host, and no field contents cross the bridge. Hidden or detached frames release their blockers.

The responsive lab reports its actual available width instead of pretending that a requested 640px specimen fits inside a narrower card. Its smallest title wraps with a real space. Stack-study subtitles wrap correctly; Motion tuning and app-widget compositions no longer depend on an iframe viewport-height feedback loop. Onboarding and checkout expose their primary actions. Native upload inputs remain accessible within a designed chooser. Product, gallery, and masonry reuse an already licensed and credited photograph. Narrow Kanban uses contained board scrolling; practice selectors retain readable, complete values.

The five web custom-select ports share the Website refresh task, team choices, assignment status, unavailable-team state, and Reset behavior. Compiled preview links use the same build revision as their displayed source and ZIP. Coverage is explicit: **four patterns in nine targets**, not 112 examples in every framework. Native source cards do not pretend to be browser previews.

### Rendered browser checks

The checks below used Chromium and the repository's responsive iframe harness. Widths are CSS pixels; scrollbar gutters can reduce an iframe's document client width. These checks do not establish physical iOS/Android keyboard, touch, pinch-zoom, assistive-technology, or all-browser coverage.

| Surface | Observed result |
| --- | --- |
| Adaptive preview and state | Small initial Motion previews measured about 260–269px. Opening Share, entering Inspect, and returning retained the open panel. The expanded specimen and frame settled to the same height. |
| Responsive lab | The requested 640px specimen reported 444px when that was the available space. At 240px, “A responsive component” wrapped correctly; content and frame settled to 872px, and the enclosing 504px document had no horizontal overflow. |
| Pip clearance | Moving over an open Share panel and the expanded Spring sliders left Pip docked outside the controls. Stiffness changed from 320 to 330. After Share closed and its transition settled, cursor following resumed without a stale blocker. The custom dropdown also remained clear while hovering and committing Theo. |
| Forms at 320px, dark | Inspector client and scroll width both measured 320px. All fields and Create example profile appeared in the 499px stage. A draft entered in Inspect remained present after closing to the gallery. |
| Checkout | Totals and Finish fit in the 740px gallery stage. Three prints plus Express produced IDR 1,522,000. Completing the example shrank the stage to 379px; Edit restored the order. |
| Product at 390px | The document had no horizontal overflow; finish, quantity, and Add controls were visible. Forest changed the frame color, and two prints produced IDR 998,000. |
| Narrow Kanban and practice | A 564px board scrolled inside its 297px area while the document stayed within its 339px viewport. Practice selects were 261px wide with 16px text, displaying the full “Complex interactive motion” value. |
| Widgets and studies | Checked widget cards settled at 304/305px. All ten Study cards used compact intrinsic sizing; the 390px Stack inspector had matching client/scroll width and retained its selected note when returning to the gallery. |
| Compiled web dropdowns | All five targets committed a selection and reset to Mira with trigger focus. React additionally passed Escape, disabled-option skip, typeahead, and unavailable-team retention; Svelte Tab committed the explored option and advanced focus. Tailwind's final open border and hover surface matched its semantic tokens. |

### Captured evidence

| Screenshot | Evidence |
| --- | --- |
| [Responsive lab at 240px](screenshots/audit-fix-2026-12-14-quality-240-fixed.jpg) | Wrapped title, actual width, and reachable Save action. |
| [Complete checkout](screenshots/audit-fix-2026-12-14-checkout-complete-card.jpg) | Totals, delivery options, confirmation, and final action inside the preview. |
| [Product at 390px](screenshots/audit-fix-2026-12-14-product-390.jpg) | Photo, finish, quantity, and collection action in a narrow composition. |
| [Compiled React dropdown](screenshots/audit-fix-2026-12-14-compiled-react-dropdown.jpg) | Actual framework preview with the matching assignment and team choices. |

### Publication and copy alignment

Commit [`3e0e772`](https://github.com/palcchi/retouch-ui/commit/3e0e772a775d5ae9196afe036ae4cb7b6136d8a2) passed [Pages run 49281645523](https://github.com/palcchi/retouch-ui/actions/runs/49281645523). The live page reported build `1d54f9533401`; its first four stages measured 269/260/260/260px. Live checkout completed with two Alpine prints and an IDR 998,000 summary.

The copy follow-up, build **`d97dd320304c`**, aligns Product/Checkout instructions with the new print and frame, names the Masonry Visuals filter correctly, describes Gallery as four crops of one photograph, and states that the credited hosted images need a network connection unless cached. These are guidance and metadata changes only; markup, styles, and interaction setup are unchanged. Source/export checks, generated documentation, and packaging passed using the already compiled web projects.

### Inspector cascade correction

Final desktop inspection exposed a remaining legacy rule: the global `#live-demo` selector still assigned a 520px iframe height even when the new stage measured 764px. Build **`843b4883a43d`** scopes that fixed height to its original `.preview-viewport` container, allowing the Library's 100% height rule to fill its measured stage. With Pip expanded, the corrected checkout iframe and stage both measured **764px**, the inner document was **764px**, and the final button ended at **706.9px**. Its complete content was available without a second scrollbar inside the iframe. [The dark inspector capture](screenshots/audit-fix-2026-12-14-inspector-height.jpg) records the corrected render. This final change affects one CSS selector; JavaScript behavior and framework sources are unchanged.


## Visual course with Pip — 14 December 2026

Candidate build: **`e3e1414b57fb`**.

### Scope

The new **Learn** destination adds eight UI foundation lessons and one final project, each with a guided exercise and a fresh challenge: **18 exercises** in total. Learners adjust a real preview through native visual controls; no code editor or setup is required. Pip gives authored instructions, graduated hints, a separate read-only example, and criterion-specific feedback. This is a local, deterministic course, not an AI chat or an account-synced learning service. The complete **112-example Library**, its routes, and **114 standalone exports** are retained.

The surrounding interface stays black and white. Pip is cobalt blue (`#2563eb`) with white eyes in both themes; blue is reserved for focused controls, progress, and a few instructional accents. The specimen keeps a white paper background in both themes so its contrast exercise has a consistent reference.

### Verification

- `npm test` passed **233/233 tests**, with no failures, skips, or cancellations. Course coverage includes all 18 initial/example models, alternative valid designs, persisted progress validation, challenge gating, comparison isolation, evidence invalidation, asynchronous cancellation, keyboard-accessible ordering, and reduced motion.
- The complete production build passed React, Vue, Svelte, Next.js, and Tailwind checks and compilation. Packaging generated nine target projects, 36 explicit implementation records, and 114 standalone exports. Final packaging reused those unchanged compiled projects after course copy and layout refinements.
- `npm run docs`, `npm run check`, and `git diff --check` passed for the final candidate. Native implementation sources were unchanged; platform SDKs were not rerun for this course addition.

### Rendered interaction checks

| Flow | Observed result |
| --- | --- |
| Hierarchy and comparison | Changing heading size and button treatment updated the learner preview. Opening Pip’s example and returning kept the exact learner form fields and 32px heading. Checking the result passed 4/4 criteria without automatically advancing. |
| Recovery | Enabling the three recovery settings alone passed only 3/5 criteria. Running an actual local failure and successful retry preserved the entered values and then passed 5/5. No network submission occurs. |
| Responsive layout | The adaptive phone specimen measured 320px for viewport, content, and card. The host document had matching client/scroll widths. The exercise passed 5/5 only after the phone preview had actually been viewed. |
| Motion | A 180ms fade, actual replay, and the reduced-motion test passed all 5 criteria. Reduced motion returned an immediate result. |
| Final project | Native controls set type, spacing, contrast, responsive behavior, recovery, and motion. Up/down controls produced the valid alternative section order Intro → Note → Details → Booking. A real phone preview, failure, and successful retry completed **23/23 criteria**. |
| Challenge and persistence | A fresh hierarchy challenge was completed independently. A written reflection persisted, and the home page showed 1/9 complete, with the earlier helped practice honestly labelled “Completed with help.” |
| Light and dark | Both themes kept neutral page surfaces and visible blue Pip. Computed dark-mode Pip fill was `rgb(37, 99, 235)`; the desktop document had no horizontal overflow. |

### Responsive checks and evidence

The responsive harness was checked at **320 × 667**, **390 × 844**, and **768 × 900 CSS px**. Desktop browser scrollbar gutters reduced the inner document widths to 305, 375, and 753px respectively; each had matching client and scroll widths. At 320px, all five primary navigation targets remained 44px high and their labels fit.

On portrait phones, the preview and visual controls share a bounded workspace with separately scrollable regions. At 390 × 844, the workspace ran from approximately y=152 to y=838, with preview and controls both visible beneath the header. Focusing a relevant property reveals its specimen within the preview’s own scrollport, without moving the document. Short viewports retain ordinary document flow. The final project groups its eight sets of controls in native disclosures.

These are Chromium and responsive-frame results. They do not claim physical iOS/Android keyboard, pinch, VoiceOver, TalkBack, or every-browser coverage.

- [Course home, light](screenshots/course-2026-12-14-home-light.jpg)
- [Course home, dark](screenshots/course-2026-12-14-home-dark.jpg)
- [Phone visual workspace](screenshots/course-2026-12-14-mobile-editor.jpg)


## Direct component editing — 14 December 2026

Candidate build: **`8544c8ce2aaa`**.

User feedback identified the visual course’s property-first workflow as difficult to understand. The course now starts with selecting the visible component, choosing a visual option, and checking with Pip. The existing lesson models, criteria, eight lessons plus final project, 18 exercises, Library catalogue, and implementation projects are preserved.

### Interaction changes

- In **Edit design**, clicking the relevant heading, text, button, or region selects it in the preview and shows only its contextual choices. Named component buttons provide keyboard and touch access. Presets use visual samples and plain labels; **Fine-tune** retains precise native controls and stays closed during Start editing and Show me.
- **Try it** enables the actual form. Selecting its button in Edit does not submit it. Selection, mode changes, comparison, and model updates preserve the mounted form and entered values.
- Sections can be reordered through actual canvas drag handles or labelled move buttons. The panel provides equivalent controls, including a touch/pen pointer alternative. Both routes update the model and real document order, then select the moved block.
- A failed check shows one next adjustment and **Show me**. The full criteria list remains available in a disclosure. Guidance can open Try or Phone, but never fabricates failure, retry, or playback evidence.
- The mode controls and component chooser remain visible inside their scrollports. Phone layouts use one comparison selector and a horizontal component chooser, leaving more room for the specimen. Reveal operations account for the visible controls and scroll only the local preview or panel.

### Verification

The full local suite passed **249/249 tests**, with no failures or skips. After final selection and mobile refinements, all **34 controls, renderer, and course integration tests** passed. The latter cover direct Edit interception, real Try requests, visual preset changes, guidance without earned evidence, local reveal, sticky-control clearance, comparison-selector synchronization, native/pointer ordering, preserved DOM and focus, and teardown. The full build checked and compiled all five web targets, then produced the existing 114 standalone exports, nine target projects, and 36 implementation records. Final source checks and packaging reused those unchanged compiled projects.

Rendered Chromium checks established:

| Surface | Observed result |
| --- | --- |
| Select and edit | Clicking the actual title selected Heading. Medium changed its computed size to 32px. Clicking the actual reservation button selected Button while the form stayed idle. Solid plus an explicit Check completed 4/4 hierarchy criteria. |
| Actionable feedback | An incomplete hierarchy received 3/4, with one visible Show me action. It selected the button, kept Fine-tune closed, and did not submit or complete the exercise. |
| Real canvas drag | A native mouse drag moved Introduction above Session details. Canvas arrows then produced Intro → Note → Details → Booking. The incomplete composition returned 2/4 because its separate button and spacing requirements still needed changes; ordering alone did not invent a full pass. |
| Recovery | Show me entered Try with an idle form and writable fields. Test failure and an actual successful Retry then completed the recovery brief at 5/5. |
| Comparison | The phone Design view selector opened the read-only example and disabled Check. Returning to My work restored the learner editor. |
| Panel reorder | On the phone final project, moving Introduction down through the panel changed the real card order and kept Introduction highlighted. |
| Small viewports | 320 × 667, 390 × 844, and 768 × 900 CSS-pixel harnesses had matching document client/scroll widths: 305, 375, and 753px after scrollbar gutters. At 320px, component choices remained 44px high; the mode bar, preview, check action, and visual options were visible together. |
| Theme | Light and dark contextual choices retained readable neutral surfaces and blue selection. Pip retains its blue identity. |

These are browser and responsive-frame checks, not physical-device keyboard, touch, or assistive-technology certification.

- [Desktop component editor](screenshots/course-direct-2026-12-14-desktop.jpg)
- [Phone component editor](screenshots/course-direct-2026-12-14-mobile.jpg)

## Mobile workspace and primary sliders — 14 December 2026

User feedback identified repeated vertical travel between the preview, component controls, Pip, and review. A subsequent clarification preferred continuous sliders over a small set of numeric presets. This update retains component selection and puts numeric sliders directly in each contextual panel. Categorical choices remain visual; numeric presets are optional Quick choices. The 18 exercise tasks, introductions, and hints describe the actual controls. Models, accepted ranges, examples, lesson IDs, and evaluation rules are unchanged.

Narrow lessons now occupy the available viewport below the shared navigation. Components, Pip & task, and Check share one bottom panel; Hide maximizes the canvas and More room expands the panel. Edit/Try and comparison controls share one toolbar. Preview size moves into Pip & task. The same preview, form, sliders, and mode controls remain mounted across viewport changes. Check and Show me use the local panel without scrolling the document. The Learn home page keeps its ordinary page flow.

### Verification

The full automated suite passed **256/256 tests**, with no failures, skips, or cancellations. The controls, renderer, and shell suites cover visible arbitrary slider values, silent selection, live outputs, nearest reveal, mode callbacks, panel focus, actual failure/retry evidence, comparison safety, DOM/caret preservation across breakpoints, viewport batching and pinch exclusion, and teardown. The full build checked and compiled React, Vue, Svelte, Next.js, and Tailwind. Final packaging reused those unchanged compiled projects after shell focus refinements; source checks, generated documentation, and whitespace checks passed.

| Rendered scenario | Observed result |
|---|---|
| 390 × 844 phone viewport | The previous page measured 1739px tall. The new lesson document measured 844px, with a 560px preview when the panel was hidden. Opening controls and local feedback kept document scroll at zero. |
| 320 × 667 phone viewport | Document width/scroll width were 320/320 and height/scroll height were 667/667. The visible Heading slider retained its 44px input area. Consolidating the mode toolbar made the complete selected title visible. |
| Actual slider drag | A native pointer drag changed Heading size from 33px to 37px, and the computed preview font size matched 37px. The document did not scroll. Keyboard increments also updated the live value. |
| Check and Show me | Hierarchy returned 3/4 in the bottom feedback panel. Show me selected Button locally; choosing Solid and checking again returned 4/4. |
| Short viewport and Try mode | At 390 × 480, the document remained 480px tall, Try mode collapsed the edit panel, entered form values were retained, and the bottom actions remained in view. An actual simulated failure, retry, and Check completed Recovery with 5/5. |
| Tablet and breakpoint changes | At 768 × 900, the editor returned to its two-column composition, the mode bar returned inside the preview, the document lock was removed, and width/scroll width were 753/753 including the desktop scrollbar. |
| Light/dark and comparison | Both themes rendered readable controls and blue Pip. Expanded Pip guidance remained in the panel. Showing Pip’s example hid the learner mode bar, disabled Check, and kept the document contained; My work restored the existing editor. |

Capture: [Phone slider workspace](screenshots/course-mobile-sliders-2026-12-14.jpg).

These browser checks used CSS-sized frames and native desktop pointer/keyboard input. Synthetic visual-viewport tests cover lifecycle logic; they do not establish physical iOS/Android keyboard, touch, pinch-zoom, or screen-reader validation. Long specimens and expanded panel content deliberately retain local scrolling. No native platform SDKs were rebuilt for this change.
