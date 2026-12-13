# Fieldwork comparison brief

## Purpose and scope

Build one credible conventional SaaS landing page and one materially redesigned page that deliberately applies the current Retouch UI skill. Keep the product, content, and working actions equivalent so the user can compare hierarchy, composition, typography, motion, and responsive decisions directly.

This is an **authored design comparison**. It is not a blind model test, an independent scientific experiment, or evidence that a skill guarantees universal improvements. Both pages were authored within this repository. The conventional composition was authored first; the current `skills/retouch-ui/SKILL.md` and relevant references were then read for the Retouch variant. Earlier project context and shared behavior remain common to both.

## Shared fictional product

| Field | Brief |
| --- | --- |
| Name | Fieldwork |
| Audience | Small product teams |
| Product | A calm shared workspace |
| Headline | **Good work needs room.** |
| Introductory copy | One calm place for your projects, focus sessions, and team notes. Made for small product teams. |
| Core benefits | Project board, focus sessions, team notes |
| Main action | Start a workspace |
| Main action result | A validated local-only demo form and success state |
| Starter sample price | $0 |
| Team sample price | $12 per member per month; $144 per member per year |
| Claims | No fabricated customers, testimonials, customer counts, business results, or affiliations |
| Boundary | Fictional product concept; no account, purchase, subscription, payment, email, analytics, or transmitted form data |

Yearly arithmetic is explicitly **$12 × 12 = $144**. The toggle changes the displayed billing period and total. There is no invented annual discount.

## Equivalent content and actions

| Section | Included in both designs |
| --- | --- |
| Header | Text-only Fieldwork wordmark, Workspace/Features/Pricing/FAQ destinations, theme toggle, workspace action |
| Hero | Identical headline, description, primary action, workspace anchor, and demo boundary |
| Project preview | Same four tasks, owners, categories, dates, initial checked state, progress, Grid/List controls, and adjacent feedback |
| Projects feature | Same project/next-step specimen and link back to the interactive board |
| Focus feature | Same 25-minute local timer, start/pause/resume/reset, completion, and no-sound/no-notification boundary |
| Notes feature | Same initial draft, editable textarea, empty validation, and local save feedback |
| Pricing | Same Starter/Team descriptions, plan features, radio controls, accurate arithmetic, actions, and demo disclaimer |
| FAQ | Same four native disclosures and answers |
| Closing action | Same headline, Starter action, and local-only note |
| Signup dialog | Same labeled email/workspace fields, validation, success, editable retained draft, and dismissal/focus behavior |
| Footer | Same product description/destinations plus accurate variant authorship, source, attribution, and third-party notices |

Shared semantic markup and `comparisons/shared/app.js` implement these contracts. Both pages keep a task’s actual checkbox node through a layout change; the Retouch variant adds a finite visual transition. No second page is intentionally deprived of working controls to make the comparison look better.

## Design decisions

### Conventional baseline

`comparisons/generic/` uses familiar SaaS conventions: a centered blue/violet gradient headline, pill-shaped action buttons, a large centered workspace mockup, equal rounded feature cards, centered section headings, and a gently highlighted Team plan. It includes deliberate light/dark palettes and narrow-screen recomposition. It is intended to be a plausible, usable baseline.

### Retouch skill-assisted design

`comparisons/retouch/` uses the following decisions drawn from the current skill:

| Skill concern | Concrete application |
| --- | --- |
| Start from the product | A small team’s real planning tasks provide the focal object instead of invented social proof or decorative hero art. |
| Semantic visual system | Explicit canvas, surface, text, muted, border, action, success, danger, and focus roles in both themes. |
| Deliberate hierarchy | A split editorial hero places the concise proposition beside the working project view; type weight, measured line lengths, and shared alignment establish priority. |
| Composition follows the task | Projects have a useful overview; focus uses a contained contrasting workspace; notes get a wider actual writing surface. |
| Restraint | Fine rules and whitespace group ordinary sections; cards are reserved for the app and distinct task surfaces. |
| Complete behavior | Shared validation, recovery, draft retention, honest persistence, feedback, and focus contracts remain intact. |
| Purposeful motion | A finite 320 ms FLIP transition follows existing task objects between Grid/List. Dialog entry is a brief opacity/translation enhancement. State never waits for animation completion. |
| Reduced motion | System preference is respected in CSS and JS; changing it cancels active animations. The viewer can further reduce motion. |
| Responsive use | The desktop split recomposes at a content-fitting breakpoint; primary navigation remains available in two mobile rows; editable text stays readable. |
| Honest evidence | State tests and source decisions are distinguished from browser, device, assistive-technology, and deployment verification. |

Relevant guidance read: `skills/retouch-ui/SKILL.md`, `references/design-foundations.md`, `references/layouts-components.md`, `references/accessibility.md`, `references/motion.md`, `references/states-flows.md`, `references/performance-qa.md`, and `references/attribution.md`.

## Comparison viewer

`comparisons/index.html` displays the actual pages. It retains each iframe in its original DOM parent and never rebuilds it when changing mode, viewport, theme, or motion preference. Task/form state remains independent in each design.

Above 1000 CSS px, Side by side is available. At narrower widths, the viewer shows one complete page with reachable Generic/Retouch controls; it does not squeeze two desktop pages into unreadable thumbnails. A requested side-by-side preference returns when enough room is available. A disappearing focused Side by side control hands focus to the visible single-page selection.

The viewport control applies the same real CSS width to both frames: Fit (available space), 320, 390, 768, or 1200. Fixed widths intentionally scroll inside the preview when wider than the stage. No screenshot or CSS scale transform impersonates responsive behavior. Each caption links to its standalone page and source. Standalone pages are the appropriate place for actual mobile keyboard and browser-zoom checks.

The theme control updates both pages. A theme chosen inside either page also updates the viewer and its peer through same-origin messages restricted to the actual child windows. Only appearance and motion/pause settings cross this channel, not task values, note text, or form details.

## State, privacy, and lifecycle

- Checkboxes, notes, timer state, signup draft, and local success exist in the current page only. A reload starts again.
- Only an explicit appearance choice is stored in browser `localStorage`; unavailable storage does not prevent use.
- No form sends data. Success text uses `textContent`; a workspace name is never interpreted as markup.
- The timer creates one one-second interval only after Start. It derives remaining time from a deadline, pauses on a hidden page/design, completes at zero, and removes its interval on teardown.
- Grid/List state and form success are immediate even when animations are cancelled or unavailable.
- Native dialog modality supplies keyboard containment and Escape. Close restores the actual button that opened it. Validation focuses the first invalid field and preserves the values.
- When an unzoomed visual viewport changes for the keyboard, the dialog’s available height and offset update. Pinch zoom remains under browser control. Editable fields are at least 16 px on mobile.
- Listeners, animations, pending viewport frames, resize observation, and timer work have explicit teardown. A bfcache visit retains the page’s state/listeners while pausing its timer.

## Verification evidence and remaining rendered checks

The focused command is:

```sh
node --test comparisons/tests/landing.test.mjs
```

At handoff, **17/17 tests passed**. These JSDOM/source checks cover meaningful content parity, task node identity, actual completion feedback, monthly/yearly arithmetic, local form validation/success/editing, opener restoration, text-safe workspace rendering, note validation, timer drift/pause/completion/cleanup, finite/reduced motion, keyboard viewport ownership, iframe context identity, breakpoint focus, same-origin message acceptance, and local dependency/icon resolution.

The tests stub browser dialog and geometry APIs. They establish state logic and contracts; they do not prove browser-native Tab containment, painted reflow, assistive technology output, keyboard placement on a physical device, or deployment.

Required rendered acceptance paths:

| Check | Required path | Status at source handoff |
| --- | --- | --- |
| Narrow reflow | Both standalone pages at 320 and 390 CSS px; all controls and validation visible | Browser QA pending |
| Tablet/desktop | 768, 1024, 1440 CSS px; hero/app hierarchy, task views, features, pricing | Browser QA pending |
| Themes | Light/dark, including muted labels, focus, native inputs, error/success | Browser QA pending |
| Keyboard | Tab/Shift+Tab, native radios, details, dialog Escape and focus return | State logic tested; native browser QA pending |
| Touch/keyboard | Email/workspace focus, open keyboard, scroll to actions, dismiss, reopen draft | Source/viewport logic tested; device QA pending |
| Zoom/text | Browser zoom and enlarged text with no clipped destinations or fields | Browser QA pending |
| Motion | Repeated Grid/List, motion preference before/during animation | Logic tested; painted transition QA pending |
| Comparison | Switch active page while draft/timer exists, fixed-width previews, theme synchronization | Context/state logic tested; browser QA pending |
| Deployment | Comparison index and both direct page URLs; local assets and source links | Not published by this subtask |

No FPS, accessibility score, Core Web Vitals, conversion uplift, or WCAG conformance claim is made.

## Assets and attribution

The pages use repository-local Geist and the vendored Phosphor symbol sprite. No remote runtime/CDN or external image request is required. The full original license, notice, Geist SIL OFL 1.1 text, and Phosphor MIT text are included under `comparisons/` and linked from the pages. Source provenance also exists in `docs/asset-credits.md`.

Each public page has a readable linked **Built with Retouch UI** credit. Variant footers distinguish the conventional baseline from the skill-assisted design. `comparisons/README.md` records the skill’s material contribution and the method’s limitations. Fieldwork remains the product identity; Retouch UI is the project attribution, not a fabricated customer or affiliation.
