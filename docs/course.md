# UI Foundations with Pip

The visual course is available at `#/learn`; lessons have stable routes such as `#/learn/hierarchy` and `#/learn/hierarchy?stage=challenge`. The Library remains the root destination, with its complete collection, historical routes, previews, source exports, and framework coverage unchanged.

## Learner contract

Eight focused lessons and a final project each contain a guided exercise and a transfer challenge. The course teaches hierarchy, spacing, typography, contrast, responsive layout, recovery, motion, and composition through a working workshop invitation. The final project combines those decisions in a photo-walk invitation with different content.

Each exercise opens a focused lesson page with one compact lesson header. The shared site navigation returns on leaving the lesson. Pip introduces the specific case and goal, then points out the live preview, component controls, Edit/Try, comparisons, and checking. The five-step guide can be skipped with its visible action or Escape, and replayed with **Guide**. It opens automatically only on the first visit to that lesson and stage.

Pip gives authored explanations, staged hints, an optional example, and visible contextual guidance. The shell remains black and white in light and dark themes; Pip is cobalt blue with white eyes. Blue also identifies useful focus, progress, and teaching signals. The white exercise surface stays white in both shell themes so its ink contrast has one explicit reference surface.

Learners start in **Edit design**. Clicking or tapping a heading, text, button, or relevant region selects it in the specimen and opens that component’s controls. A named component chooser provides the same path through keyboard and touch. Numeric sliders are the primary controls: drag a slider, or focus it and use the arrow keys, to adjust size, spacing, width, or duration while watching the result. Each slider shows its current value. Optional **Quick choices** provide starting points; the sliders remain available for further variation. Color, button style, layout, and motion use named choices, while form behavior uses toggles. Several choices can be valid, and selecting a component alone never changes the design or earns a pass.

**Try it** enables the specimen’s real form controls. In Edit design, clicking the specimen’s reservation button selects its design instead of submitting the form. Switching modes preserves the same form, entered values, and model. In section-order lessons, learners can drag the actual preview blocks or use named Move up and Move down alternatives. No code editor, account, external design tool, AI request, or setup is needed. The existing library remains available for deeper examples and implementation details.

Desktop keeps a bounded preview beside a separately scrollable side panel. Phones use the same mounted preview and a bottom panel in one contained workspace. **Edit** opens the selected component’s sliders and choices, **Pip** opens guidance and the task, and **Check** evaluates the work and opens **Feedback**. Their accessible names retain the fuller context: Edit components, Pip & task, and Check with Pip. The mobile canvas is gray, the tool panel has its own neutral surface, and the bottom navigation is dark. The dark theme uses distinct near-black and charcoal surfaces.

Only one panel is open at a time. **Hide** returns room to the canvas; on phones, **More room** expands the current panel and changes to **Less room** so the learner can reduce it again. The preview and open panel scroll within their own areas. Below 480 CSS pixels of available height on a compact screen, an open panel uses the work area, and Hide returns the same canvas. Focus leaves canvas content before it becomes hidden. The final project uses the same workspace.

Edit design / Try it and the comparison controls share one toolbar. A native **Design view** selector replaces the comparison buttons where width is limited. **Preview size** and the exercise stage remain in the Pip panel’s initially closed **Settings** disclosure. These controls keep the same DOM owners across breakpoints, as do the preview, form, and component editor. During comparison, the learner mode buttons and contextual Pip actions are hidden and checking is disabled.

Selecting a component can reveal its specimen area and matching controls without scrolling the document. Changing a slider does not repeatedly scroll either area or move focus. The focused workspace follows the available visual viewport at ordinary scale, so its height can adapt when the keyboard or browser controls change. Pinch zoom remains available; magnification does not trigger a smaller editor layout. The Learn landing page retains ordinary document scrolling and shared navigation.

## Active guidance

`src/course-coaching.js` supplies a distinct case, goal, and first action for all 18 exercises, with authored short versions and three compact hints for each stage. It derives guidance from the selected component, actual model changes, newly completed trial evidence, or an explicit Check. Each guidance result keeps its full explanation and a concise `shortMessage`; the visible cue is authored, not mechanically truncated. A slider changes the preview on every input; Pip comments after the native change settles. Choices, toggles, and section moves produce one settled change. Repeated identical selection or guidance does not keep announcing itself.

The live guidance strip stays beside the workspace while the learner works. Its **Ask Pip** avatar opens **Hint**, **Example**, and **Task**. Hint requests the next authored hint, Example toggles the isolated comparison, and Task opens and focuses **Task details**. Opening the shortcuts only gives a brief greeting; it does not consume help, change the model, or award progress. Escape closes only that row, and callback-driven focus moves to the task or a real control take precedence over returning to the avatar.

A contextual **Show me**, **Try it**, **Phone**, or **Check** action follows the current guidance. Accessible names include the visible phrase and the relevant action context. Reveal actions select the real control, preview size, or trial helper; they do not apply an answer or run a trial. Check explicitly evaluates the current learner draft. The concise message remains in the dock; the full explanation is available in the Pip panel’s closed **Why?** disclosure. **Task details** contains the complete case, goal, task, and criteria.

**Pause live tips** stops contextual interruptions and hides the strip; **Resume live tips** restores it. Explicit hints and checks remain available. The focused course has no ambient breathing or blinking loop; brief reactions follow deliberate actions and actual results, and reduced motion keeps a static expression. There is no inactivity timer, automatic advance, speech playback, or remote AI request.

The guide temporarily silences the instructor’s live region. One current message is announced during ordinary use, while the longer Pip panel remains readable. Undo, Reset, and feedback reveal actions use the generic status only when live tips are paused, avoiding a duplicate announcement alongside the dock. Guide steps may reveal a panel, but never select an example, change a model, run Check, switch to a phone preview, consume a hint, or award evidence. Finishing the introduction can focus the first relevant control without changing its value. Replaying the guide preserves the current panel and draft.

## Exercise and comparison state

`src/course-data.js` defines full initial and example models, content, a task, an explanation, three hints, and focused properties for both stages of every lesson. The challenge changes the content and starting design; some briefs also change the numeric constraints.

`src/course-exercise.js` owns the working specimen, direct selection, Edit/Try modes, form trial, motion, and preview-width measurement. `src/course-controls.js` owns the contextual component chooser, visible numeric sliders, categorical choices, optional quick choices, and panel section ordering. `src/course-mobile.js` owns the contained viewport and shared panel selection at every width. Model edits update existing controls and preserve focus. The learner instance stays mounted while Before or Pip’s example uses a separate read-only comparison instance. Returning to My work restores the same live learner form and design; looking at a comparison cannot contribute completion evidence.

Undo keeps a bounded history of design snapshots during the mounted exercise. Reset restores the exercise’s initial design and can itself be undone. Neither action silently restores an earlier pass: the resulting work must be checked again. The transient form trial is a local simulation; it does not reserve a real event or transmit entered values.

## Evidence and checks

`evaluateExercise` evaluates the authored constraints and observed interaction evidence. Each result has a criterion label, pass/fail, and a concrete explanation. Accepted size, spacing, and duration ranges belong to these briefs, not universal design laws. Several values, ink choices, motion styles, and middle-section orders are valid. There is no beauty score or claim of universal accessibility certification.

The responsive exercise requires inspection of a measured phone preview. The recovery exercise requires a simulated failure and a successful retry after the latest design edit. The motion exercise requires normal and reduced-motion playback. Actual system reduced motion always takes precedence. A selected setting alone cannot establish that its recovery or playback was exercised.

The guided stage must pass before its challenge can count as complete. A matching Check unlocks the next action; it never moves the learner automatically. Editing a design invalidates its checked status and test evidence until it is checked again. Invalidating a guided stage also invalidates the dependent challenge completion while retaining its draft.

Pip reacts to the validated result. Hints and examples count as help, and completed lessons distinguish independent work from assisted work. A hint stays readable while a slider is moving; the next settled edit or different component can replace it with relevant guidance. New edits clear stale completion or trial advice. The criteria and orientation guide are available without consuming a hint. Optional reflection notes are learner text, not automatically graded responses.

A failed Check presents one next adjustment with **Show me**, which selects the relevant component. All criteria remain available in a disclosure. Interaction requirements open Phone or Try it as appropriate; the failure, retry, and motion checks still require actual interaction evidence. The visible **Check with Pip** shortcut evaluates the same current draft as the review action.

## Persistence and lifecycle

`src/course-state.js` guards versioned browser-local progress. It sanitizes model values, evidence, attempts, hints, lesson identifiers, and bounded reflection text. Saved passes are rechecked against their model and evidence when read. Corrupt or unavailable storage does not break the course. Failed writes are reported as session-only retention; the open document keeps its working state across course navigation.

`src/course-guide.js` stores seen guide IDs separately in `retouch.course.guide.v1`, with its own schema and an in-memory fallback across route remounts. This state cannot unlock a challenge or mark an exercise complete. Skip, Escape, and completion all preserve the exercise draft and proof. Replay always remains available.

The course owns one lifecycle for its event handlers, learner exercise, comparison exercise, focus layout, guide, and Pip. Route cleanup aborts listeners, cancels pending viewport work, restores moved shell controls, and removes course-owned viewport styles and classes. Closing a panel returns focus to its tool button when needed. The dialog contains keyboard focus and restores a visible context on close; teardown does not refocus a departed lesson. Global Library search shortcuts are suspended while a focused lesson is mounted. Dark-mode and reduced-motion changes do not discard a draft.

## Verification boundaries

Pure state and coaching tests cover accepted alternatives, actual edit direction, evidence transitions, stale result snapshots, invalid and tampered persistence, prerequisite gating, and pass invalidation. DOM tests cover actual visual controls, settled changes, failure/retry, motion evidence, comparison preservation, guide navigation/persistence, focus, and controller cleanup. Rendered checks cover desktop and CSS phone/tablet viewports in both themes. Responsive browser checks do not establish real-device keyboard behavior or a full assistive-technology audit.

Current compact phone captures: [light theme](screenshots/course-compact-mobile.jpg) and [dark theme](screenshots/course-compact-dark.jpg).
