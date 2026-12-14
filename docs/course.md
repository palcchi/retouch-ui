# UI Foundations with Pip

The visual course is available at `#/learn`; lessons have stable routes such as `#/learn/hierarchy` and `#/learn/hierarchy?stage=challenge`. The Library remains the root destination, with its complete collection, historical routes, previews, source exports, and framework coverage unchanged.

## Learner contract

Eight focused lessons and a final project each contain a guided exercise and a transfer challenge. The course teaches hierarchy, spacing, typography, contrast, responsive layout, recovery, motion, and composition through a working workshop invitation. The final project combines those decisions in a photo-walk invitation with different content.

Pip is a stable instructor beside the task. It gives authored explanations, staged hints, and an optional example. The shell remains black and white in light and dark themes; Pip is cobalt blue with white eyes. Blue also identifies useful focus, progress, and teaching signals. The white exercise surface stays white in both shell themes so its ink contrast has one explicit reference surface.

Learners change native visual controls and see the specimen update. Reordering has named Move up and Move down alternatives. No code editor, account, external design tool, AI request, or setup is needed. The existing library remains available for deeper examples and implementation details.

Portrait phone layouts keep a bounded preview and a separately scrollable control panel visible together. Focusing a property reveals its corresponding specimen area inside the preview without moving document focus. Short viewports retain the ordinary document flow. The final project groups its controls into named disclosures so learners can focus on one set of decisions at a time.

## Exercise and comparison state

`src/course-data.js` defines full initial and example models, content, a task, an explanation, three hints, and focused properties for both stages of every lesson. The challenge changes the content and starting design; some briefs also change the numeric constraints.

`src/course-exercise.js` owns the working specimen, controls, form trial, motion, and viewport measurement. Model edits update existing controls and preserve focus. The learner instance stays mounted while Before or Pip’s example uses a separate read-only comparison instance. Returning to My work restores the same live learner form and design; looking at a comparison cannot contribute completion evidence.

Undo keeps a bounded history of design snapshots during the mounted exercise. Reset restores the exercise’s initial design and can itself be undone. Neither action silently restores an earlier pass: the resulting work must be checked again. The transient form trial is a local simulation; it does not reserve a real event or transmit entered values.

## Evidence and checks

`evaluateExercise` evaluates the authored constraints and observed interaction evidence. Each result has a criterion label, pass/fail, and a concrete explanation. Accepted size, spacing, and duration ranges belong to these briefs, not universal design laws. Several values, ink choices, motion styles, and middle-section orders are valid. There is no beauty score or claim of universal accessibility certification.

The responsive exercise requires inspection of a measured phone preview. The recovery exercise requires a simulated failure and a successful retry after the latest design edit. The motion exercise requires normal and reduced-motion playback. Actual system reduced motion always takes precedence. A selected setting alone cannot establish that its recovery or playback was exercised.

The guided stage must pass before its challenge can count as complete. A matching Check unlocks the next action; it never moves the learner automatically. Editing a design invalidates its checked status and test evidence until it is checked again. Invalidating a guided stage also invalidates the dependent challenge completion while retaining its draft.

Pip reacts to the validated result. Hints and examples count as help, and completed lessons distinguish independent work from assisted work. The last hint remains readable while making an adjustment. The criteria are available without consuming a hint. Optional reflection notes are learner text, not automatically graded responses.

## Persistence and lifecycle

`src/course-state.js` guards versioned browser-local progress. It sanitizes model values, evidence, attempts, hints, lesson identifiers, and bounded reflection text. Saved passes are rechecked against their model and evidence when read. Corrupt or unavailable storage does not break the course. Failed writes are reported as session-only retention; the open document keeps its working state across course navigation.

The course owns one lifecycle for its event handlers, learner exercise, comparison exercise, and Pip. Route cleanup aborts listeners and destroys the active owners. Comparison and instructor actions must not steal editing focus or replace a learner instance. Dark-mode and reduced-motion changes do not discard a draft.

## Verification boundaries

Pure state tests cover accepted alternatives, invalid and tampered persistence, prerequisite gating, and pass invalidation. DOM tests cover the actual visual controls, failure/retry, motion evidence, comparison preservation, focus, and controller cleanup. Rendered checks cover desktop and CSS phone/tablet viewports in both themes. Responsive browser checks do not establish real-device keyboard behavior or a full assistive-technology audit.
