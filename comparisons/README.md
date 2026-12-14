# Fieldwork: an authored design comparison

Two working English landing pages explore the same fictional product brief and task contract:

- [`generic/index.html`](generic/index.html): a conventional SaaS baseline, authored first with a centered gradient hero and consistent rounded cards.
- [`retouch/index.html`](retouch/index.html): a materially different composition shaped with the current Retouch UI skill: a split editorial hero, a real project workspace, semantic light/dark surfaces, varied feature composition, and finite task-layout continuity.
- [`index.html`](index.html): a viewer that switches between the actual pages, supports side by side above 1000 CSS px, and applies the same viewport, theme, and motion settings to both.

This is an **authored comparison, not a blind model test, independent experiment, or universal benchmark**. Both designs share accessible semantic markup and behavior so missing functionality does not manufacture a winner. The baseline is intended to be usable and credible.

## Run locally

From the repository root:

```sh
npm install
npm run dev
```

Open the server URL followed by `/comparisons/`. The direct pages are `/comparisons/generic/` and `/comparisons/retouch/`. The pages use local ES modules, so serve them over HTTP instead of opening them with `file://`.

No remote runtime, CDN script, account service, payment service, analytics, or external image request is required. Local dependencies are `../src/font.css` and `../assets/playground/phosphor-regular.svg` relative to this folder. Preserve those paths or adapt them when moving the pages.

The viewer accepts optional deep links, for example:

- `?design=generic&viewport=390`
- `?design=retouch&viewport=768`
- `?design=split&viewport=1200`

Fixed widths are real iframe CSS viewports, not scaled screenshots. A preview can scroll horizontally when the selected viewport exceeds the available space. Fit uses the actual available space, including a narrow comparison panel. Open a standalone page for full-page browsing and real mobile keyboard/zoom checks.

## What works in both pages

| Interaction | Contract |
| --- | --- |
| Project Grid/List | The same task nodes and completion state remain in place. |
| Task checkboxes | Progress and adjacent feedback reflect the four actual choices. |
| Focus session | A local 25-minute timer supports start, pause, resume, reset, and completion. Hidden pages/designs pause; no idle interval runs. |
| Team note | An editable local note validates empty content and confirms a page-local save. |
| Monthly/yearly pricing | Team is $12/member/month or $144/member/year. Starter is $0. No annual discount or purchase is implied. |
| FAQ | Native `details` disclosures. |
| Workspace form | Native dialog with labeled fields, validation, error correction, local success, editable retained draft, Escape dismissal, and opener focus restoration. |
| Appearance | Light/dark with system default. Only an explicit appearance preference may be stored in `localStorage`. |

Task values, notes, signup values, success state, and timer state exist only in the current page. Reloading clears them. Neither the signup nor the note form sends data. Switching viewer panels keeps the iframe instances and their documents attached to their original parents; no page is rebuilt or reparented.

Both layouts respond down to 320 CSS px. Editable text is at least 16 px on mobile; the viewport metadata permits zoom. The form bounds itself to an unzoomed visual viewport when the keyboard changes available height and leaves pinch zoom under browser control. These source decisions are not a substitute for device testing.

Retouch adds a 320 ms cancellable FLIP transition to explain Grid/List continuity and a brief dialog entry. Motion is absent under a reduced-motion preference; a viewer control can reduce it further. The baseline uses the same immediate state transitions without the extra layout motion. Native dialog behavior still needs a real browser to verify focus containment and platform Escape behavior.

## Validation

Run from the repository root:

```sh
node --test comparisons/tests/landing.test.mjs
```

The focused suite currently has **17 passing tests** covering content/action parity, task identity, pricing arithmetic, validation, local note handling, draft and opener retention, safe success text, timer cleanup, finite/reduced motion, keyboard viewport ownership, viewer context retention, breakpoint focus, same-origin messages, and local asset/symbol resolution.

These are JSDOM/source checks. They do not certify painted geometry, screen-reader behavior, browser-native modality, mobile keyboard behavior, contrast over every state, or production deployment. The shared brief records the rendered checks still required.

## Files

- `shared/base.css`: semantic control and specimen styling shared by the two designs.
- `shared/app.js`: local-only interactions and lifecycle ownership.
- `generic/style.css` and `retouch/style.css`: the two distinct visual compositions.
- `app.js` and `style.css`: comparison viewer behavior and presentation.
- `tests/landing.test.mjs`: focused state and contract checks.
- [`../docs/comparison-brief.md`](../docs/comparison-brief.md): brief, design decisions, parity, and QA boundaries.

## Credits and reuse

[Built with Retouch UI](https://palcchi.github.io/retouch-ui/).

Design and implementation guidance for the Retouch variant: [Retouch UI](https://palcchi.github.io/retouch-ui/). The generic composition was authored before this task’s current-skill reading and is explicitly identified as the conventional baseline. This ordering does not establish an uncontaminated or independent model experiment.

Original comparison material is distributed under the **Retouch UI Attribution License 1.0**. Retain [`LICENSE`](LICENSE), [`NOTICE`](NOTICE), and a readable linked product credit when reusing applicable original material. This custom license is not MIT or represented as OSI-approved.

Geist is self-hosted from the repository and licensed under [SIL OFL 1.1](licenses/Geist.txt). Phosphor icons are the repository’s vendored `@phosphor-icons/core` 2.1.1 sprite, under [MIT](licenses/Phosphor-Icons-MIT.txt). Their notices remain separate. No customer identity, testimonial, logo affiliation, or measured product result is fabricated.

## Interactive workspace

Both landing pages link to the same Fieldwork workspace. Create and rename projects, add and edit tasks, assign owners and dates, track completion, undo a task deletion, and save project notes. The workspace stores records in this browser. The comparison runs on static hosting, so data is local to the current browser profile.
