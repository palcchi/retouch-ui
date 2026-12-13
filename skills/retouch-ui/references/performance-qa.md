# Performance and visual QA

## Contents

- [Set measurable targets](#set-measurable-targets)
- [Keep the implementation proportionate](#keep-the-implementation-proportionate)
- [Verify real user paths](#verify-real-user-paths)
- [Use the source reviewer honestly](#use-the-source-reviewer-honestly)
- [Review visual consistency](#review-visual-consistency)
- [Verify delivery](#verify-delivery)

## Set measurable targets

Use performance goals that reflect the user's experience: prompt main content, responsive interaction, and stable layout. Current Core Web Vitals good thresholds are LCP at or below 2.5 seconds, INP at or below 200 milliseconds, and CLS at or below 0.1, evaluated at the 75th percentile of real visits. Source: [web.dev Web Vitals](https://web.dev/articles/vitals).

Treat those numbers as targets until measured. A local run or Lighthouse result is laboratory evidence, not proof of field performance. Record the environment, route, viewport, network/CPU conditions, and metric source when reporting numbers.

For a static component gallery, reasonable implementation goals include no unnecessary runtime framework, no external asset request for basic examples, lazy-mounted previews, and bounded animation work. Choose budgets from the actual feature set; do not invent a universal bundle-size requirement.

## Keep the implementation proportionate

- Use CSS for layout and simple interaction feedback.
- Reuse an existing component or motion dependency when it fits; avoid adding a large dependency for a trivial effect.
- Keep image dimensions or aspect ratio known before loading.
- Load below-the-fold images and previews lazily when appropriate.
- Use self-contained SVG/CSS for simple illustrations; keep text as real text.
- Avoid loading every iframe or heavy sample immediately.
- Debounce expensive search work when needed, but do not delay ordinary typing feedback.
- Batch DOM reads and writes; avoid forced layout inside animation loops.
- Stop inactive animation, observers, and timers.
- Keep expensive effects small in area and duration, then measure.

Use [web.dev animation guidance](https://web.dev/articles/animations-guide) to investigate dropped frames, paint, layout, and excessive layer promotion. Prefer evidence from the actual interface over assumptions based on which library is used.

## Verify real user paths

Select tests from concrete remaining risks. Do not add large suites that merely repeat implementation details. A small set of meaningful behavioral checks is more useful than many snapshots without assertions about outcomes.

| Risk | Useful check |
|---|---|
| Broken keyboard overlay | Open by keyboard; Tab/Shift+Tab; Escape; confirm restored focus |
| Control click becomes outside click | Click the nested icon in a control that replaces its children; confirm the containing overlay and route remain correct |
| Invalid form states | Submit empty/invalid; correct; retry; confirm values retained |
| Request race | Trigger a slow request followed by a fast one; latest intent wins |
| Unstable persistence | Edit; reload; corrupt/miss/block storage; confirm graceful behavior |
| Motion-only completion | Enable reduced motion before and during the action; task still completes |
| Unreachable gesture action | Complete the same task with buttons and keyboard |
| Responsive overflow | Use narrow width, long labels, large text, and open overlays |
| Deep-link deployment | Load the deployed example URL directly and refresh |
| Iframe inspection resets the task | Edit or start work, inspect, switch tabs, close, and use Back; confirm the same frame window, document, live controls, and state |
| Custom select loses or commits the wrong value | Navigate/type ahead, skip disabled choices, cancel, Tab away, empty the list, reopen, and recover; check the visible viewport when zoomed or short |
| Glass is only a claimed effect | Inspect painted grid bending with refraction on/off, independently change blur/tint, disable enhancement, and open the exported HTML |
| Cursor-following help blocks input | Reach/click the avatar and underlying controls; toggle following, read its bubble, type, zoom, switch to touch, and reduce motion; confirm stable docking and no idle work |
| Lifecycle leaks | Open/close or replace the sample repeatedly; work does not accumulate |
| Version switch resets work | Change composition during an active timer, media, or edited draft; return with the same state and one lifecycle owner |
| Floating coach obscures the task | Minimize/reopen, enter text, open a modal, and reduce viewport height; fields, primary action, navigation, and focus remain reachable |
| Mascot reaction outlives its context | Trigger a reaction, hide or remove the view, and change reduced motion; owned work stops while the message remains usable |

For a representative UI, inspect approximately 360/390, 768, 1024, and 1440 CSS px widths. Add 320 CSS px reflow checks when assessing the relevant WCAG criterion. Test 200% text resizing and browser zoom. These checks address different behaviors and should not be conflated.

Use actual light/dark themes and reduced-motion emulation. Test touch paths where gestures are part of the feature. A keyboard screenshot alone cannot verify a screen-reader interaction; report only what was exercised.

## Use the source reviewer honestly

Run the bundled helper from the skill directory:

```bash
python3 scripts/audit_source.py /absolute/project/src
python3 scripts/audit_source.py /absolute/project/index.html --format text
python3 scripts/audit_source.py /absolute/project/src --fail-on-warning
```

The default output is JSON. It reports files inspected/skipped, review candidates with file/line/rule, limitations, and manual next steps. It checks a limited set of static patterns: HTML language, image alternatives, apparent labels and button names, positive tabindex, nonnative click controls, focus-removal declarations, transition-all, continuous animation, and presence of reduced-motion handling text.

Expect false positives and missed cases. Framework templates, dynamic labels, SVG names, imports, CSS cascade, browser geometry, and actual input behavior require separate inspection. An image without width/height may reserve its area in CSS; a focus-removal declaration may have a good replacement elsewhere. Review before changing code.

Interpret statuses precisely:

| Status | Meaning |
|---|---|
| `review_required` | At least one source pattern needs contextual inspection |
| `no_findings_in_selected_checks` | The implemented heuristics found nothing in scanned files |
| `no_supported_files` | No supported source file was inspected |

The default exit code is zero after a completed inspection, even with findings. `--fail-on-warning` returns one when warnings exist. Invalid paths/arguments return an argument error. None of these states means WCAG conformance or a passed browser audit.

## Review visual consistency

Inspect the rendered page, not only source. Use realistic content and compare screens at the same viewport and state. When matching a design, compare key edges, spacing, typography, proportions, component states, and responsive behavior.

For compact components, compare the resting, active, and recovery states at the smallest allocated specimen size as well as the expanded view. Check that added rulers, tool previews, selected glyphs, progress steps, and role labels agree with the actual state. A more elaborate screenshot does not establish a more usable control.

Review in this order:

1. Task clarity and information hierarchy.
2. Layout, alignment, reading order, and content density.
3. Typography and spacing rhythm.
4. Component consistency and state feedback.
5. Color, contrast, focus, and themes.
6. Motion purpose, interruption, and reduced-motion behavior.
7. Fine detail: icon alignment, borders, radii, and shadows.

Fix structural issues before polishing shadows. Do not mask overflow with `overflow-x: hidden` or hide failing controls only to make a screenshot look correct.

Maintain an honest audit record with criterion, route/state, method, result, and remaining issue. Use “not tested” where evidence is absent. Avoid decorative all-green quality badges or fabricated FPS, accessibility, and performance scores.

## Verify delivery

For GitHub Pages or another static host, confirm the base path, relative assets, direct-link behavior, HTTP success, and the expected content after deployment. A successful Git push is not proof that the deployed site is current.

Keep runnable examples and displayed code aligned. Exercise Download/Copy controls and verify exported files have the dependencies they need. Distinguish locally simulated data from production integration.

Report the meaningful outcome, scope of verification, and specific limitations. Link the live site and source when available. If deployment is blocked, explain the actual blocker and preserve the completed work; do not claim publication based on a configured workflow alone.
