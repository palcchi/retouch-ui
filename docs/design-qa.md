# Interaction studies: design and behavior review

This report records implementation evidence for the [published Retouch UI Playground](https://palcchi.github.io/retouch-ui/#/playground). Results are tied to the build identifiers below. Final theme/mobile-enhancement release evidence and screenshots are pending in this working copy.

## Reviewed implementation

The default Playground contains ten original studies: morphing, variable type, springs, layout transitions, save feedback, a progress ring, glass surfaces, a dock, card stacks, and semantic tokens. The board uses a white/zinc composition, Geist typography, and restrained accents. Its guide, Pip, is original HTML/CSS: a dark circle with two white capsule eyes.

The inspector moves the existing native study into Preview over the blurred board. Preview, Code, and Design guide share a separate floating capsule navbar. This preserves the study's live state while exposing its behavior, source, and design reasoning. Earlier app-widget examples remain in the full Library. Authored interface and learning content is in English.

## Published builds and evidence

| Build or record | Result |
| --- | --- |
| Public build `1dbfbeeb4ec7` | Inspected in an actual Chromium browser on desktop and at a narrow viewport. The interaction and desktop measurements below were observed on this build. |
| [CI run 49139159593](https://github.com/palcchi/retouch-ui/actions/runs/49139159593) | Successful initial publication workflow. |
| [Commit faea691f573ec2bb214bd0917f013e2920ec0424](https://github.com/palcchi/retouch-ui/commit/faea691f573ec2bb214bd0917f013e2920ec0424), build `2d02674f7b58` | Fixes the narrow inspector's implicit grid-track overflow with `grid-template-columns: minmax(0, 1fr)`. [Deployment run 49139915441](https://github.com/palcchi/retouch-ui/actions/runs/49139915441) succeeded. The published 320px Preview recheck passed. |
| Final screenshots | Pending the final published-build browser pass. |

## Live Chromium observations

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

## Defects found and corrected

| Finding | Correction | Verification |
| --- | --- | --- |
| A previously opened Morph, settled Spring, or selected List could leave the corresponding tour lesson waiting on a hidden, disabled, or unchanged control. Replay reproduced these states. | Lesson activation acknowledges already-achieved states and highlights a usable visible study target. It preserves draft inputs and existing content. | Host regression passes for both first-tour and Replay progress. It checks the same input node and value, unchanged layout item nodes, deliberate Continue steps, and the next unperformed Inspect gate. |
| Canceling a card-stack drag left click suppression enabled, swallowing the next front-card activation. | Cancellation clears suppression; only a completed dragged pointer release suppresses its subsequent synthetic click. | Native study regression passes for pointer down, 12px movement, cancellation, and immediate activation. |
| Broad blank-space dismissal could treat the generated download anchor as an outside click. | Interactive elements are protected by the inspector's dismissal guard. | The public browser saved the requested download; blank-space dismissal and protected study/reading-panel interactions also have host coverage. |
| The narrow inspector's stage was **340px**, but an implicit grid track expanded to **430px**. The body measured **380px** with **450px** scroll width. | The preview layout now explicitly uses `grid-template-columns: minmax(0, 1fr)` at the narrow breakpoint in commit `faea691f573ec2bb214bd0917f013e2920ec0424`. | Public build `2d02674f7b58` passed the 320px Preview recheck: body width and scroll width both **320px**, study slot **292px**. |

## Automated evidence

| Suite | Result and scope |
| --- | --- |
| `tests/playground.test.mjs` | **17/17 passed**. Covers native study mounting, Pip semantics and bounded event-driven gaze, reduced motion, same-node preservation, native-control and selection/drag exclusions, floating-tab keyboard and ARIA behavior, route updates, blank-space dismissal, nine-lesson progression, Cobalt gating, version-two progress, preplayed/Replay recovery, invalid links, and teardown during a pending save. The theme regression verifies dark/light callback, icon and accessible-label updates while retaining the live editor, draft, title, focus, and route. |
| `tests/interaction-studies.test.mjs` | **10/10 passed** in the native-study run after the theme/mobile pass, including the canceled-swipe regression. Study IDs and action selectors remain unchanged; glass tint follows theme CSS while retaining material and Contrast state. |
| `tests/viewport.test.mjs` | **6/6 passed** with controlled visualViewport and focus events. Covers keyboard inference and dismissal, retained unzoomed geometry and keyboard treatment during pinch, clipped-editor-only reveal without focus/caret changes or scroll loops, width/orientation and noneditable guards, innerHeight fallback, and cleanup. |
| Latest combined host/viewport run | `node --test tests/playground.test.mjs tests/viewport.test.mjs`: **23/23 passed**, approximately **9.9 seconds**. |
| Final aggregate suite | Pending the final recorded run after the theme and viewport additions. |

The host tests evaluate study setup functions and the host in the same browser realm within JSDOM. They verify state, event handling, focus targets, semantics, routing, and cleanup. Browser-only rendering APIs are shimmed; screenshot appearance, actual layout geometry, and native downloads are supported by the separate live Chromium observations above.

## Scope of the result

This evidence combines targeted automated regressions with actual published-page Chromium use. It is not a Safari rendering assessment or a formal WCAG conformance audit. The recorded accessibility evidence concerns the controls and flows exercised here: keyboard alternatives, named controls, focus return, exposed state, live feedback, and reduced-motion behavior. The visualViewport tests use controlled browser-realm events; they do not establish physical mobile-keyboard or native iOS pinch behavior. Final theme/mobile-enhancement deployment evidence and screenshot links remain to be added.
