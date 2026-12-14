# Retouch UI · Next.js · React + TypeScript

Four original implementations: `theme-system`, `study-layout`, `custom-select`, and `study-morph`. This is a focused starter set; the full 112-example HTML/CSS/JavaScript catalog has not been ported to this target.

## Run

Requires a current Node 22 release (22.12 or later) or Node 24.

```sh
npm install
npm run check
npm run dev
npm run build
```

This is a genuine **Next.js App Router** project. It statically generates `/examples/theme-system/`, `/examples/study-layout/`, `/examples/custom-select/`, and `/examples/study-morph/`. `/` opens Appearance. The routes are emitted as directory index files; no query-dependent server rendering or server deployment is required.

## Source and interaction contract

Server pages enumerate the supported IDs with `generateStaticParams`. `app/Client.tsx` is the client boundary; the actual typed React components own interaction state. Browser storage, media listeners, focus, measurements, and animation run on the client. The source is not an HTML-string adapter.

Components are separate files in `src/components/`. The shared fixture data and style files are included in this project. Copy the component with its imports and retain the supplied notices. The complete project archive includes the navigation shell and build configuration.

- Appearance supports light, dark, and system preferences with optional storage.
- Grid/List preserves checked tasks and reading order, with finite, cancellable motion.
- The dropdown separates the explored option from the committed value. It supports Arrow/Home/End keys, typeahead, unavailable and empty states, Tab, outside dismissal, touch, and visible-viewport placement. Escape is consumed only while its popup is open.
- The composer morphs the same surface, preserves title and note when closed, validates submission, and creates an in-memory result. Nothing is sent.

Changing examples starts another component. Switching a component's layout or closing/reopening its composer preserves that component's state. Cross-framework state transfer is not claimed.

## Deploy below a path

```sh
RETOUCH_BASE_PATH=/retouch-ui/implementations/nextjs npm run build
```

`next.config.mjs` uses `output: 'export'`, `trailingSlash: true`, and the same base path for assets and example links. Deploy the generated `out/` folder at that exact path. For a standalone root-domain project, omit the environment variable. `npm run dev` runs the App Router locally; static export has no API server.

## Validation

`npm run check` first runs `next typegen` so a clean source checkout has its route types, then TypeScript; `npm run build` compiles the actual preview. Browser, screen-reader, keyboard-resize, touch, zoom, and optical/animation verification require their corresponding environments. Compilation alone is not described as device or accessibility certification.

## Match the source to its preview

The `custom-select` implementation follows the Library task-assignment design: Website refresh, the 04 / 08 project count, five named people, unavailable-team preview, and Reset. Keep `src/custom-select.css` beside `src/styles.css`; the latter imports it. Reset restores the initial assignee and returns focus to the choice control.

Appearance, Layout, and Morph are framework adaptations of the same interaction contracts. Their composition can differ from the standalone HTML examples. In the Library source selector, **Open implementation preview** opens the compiled project that matches the selected source and ZIP. Review that preview when reusing a framework file.

The repository's mounted-component regression tests compile the shipped components and verify dropdown state, disabled choices, keyboard commit/cancel, Reset, composer validation, and retained drafts in JSDOM. These checks do not measure browser layout or replace browser, screen-reader, or physical-device review.

## Attribution

[Built with Retouch UI](https://palcchi.github.io/retouch-ui/).

Original material is under the **Retouch UI Attribution License 1.0** in `LICENSE`. Preserve the complete license and required readable linked credit. `NOTICE` provides guidance. Geist is separately licensed under the SIL Open Font License in `licenses/Geist.txt`; framework dependencies retain their own licenses. The project license is custom, not MIT or an OSI-approved license.


## Third-party libraries

See [THIRD_PARTY.md](THIRD_PARTY.md) for runtime and build-tool credits, and [complete third-party notices](licenses/THIRD-PARTY-NOTICES.txt). Keep the full `licenses/` directory with this starter and its published preview. These separate licenses are not replaced by Retouch UI attribution.
