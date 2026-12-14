# Retouch UI · React + TypeScript

Four original, stateful React implementations: `theme-system`, `study-layout`, `custom-select`, and `study-morph`. These are a focused starter set; the full 112-example HTML/CSS/JavaScript library has not been ported to React.

## Run

Requires a current Node 22 release (22.12 or later) or Node 24.

```sh
npm install
npm run check
npm run dev
npm run build
```

Open the development URL with `?example=custom-select`, or another ID from the list above. With no query, the starter opens Appearance. The four navigation links change the example. `npm run preview` serves the production build.

## Reuse

Each implementation is in `src/components/`; `src/data.ts` contains local illustrative data. `src/useTheme.ts` handles optional storage and system appearance. Copy the relevant component and its imports, `styles.css`, and `font.css` into your project. There is no HTML injection, runtime source conversion, or CDN dependency. React owns the UI state and DOM. The browser APIs used for focus, measurements, popovers, and finite animations are bounded and cleaned up.

The dropdown supports active versus committed selection, Arrow/Home/End keys, typeahead, disabled and empty states, Escape, Tab, outside dismissal, and visible-viewport placement. Closed Escape is deliberately unconsumed. The layout retains task state. The morph keeps its draft while closed and creates only an in-memory result.

## Coverage and validation

`npm run check` type-checks the source; `npm run build` produces the actual runnable preview. Compiler checks alone do not establish browser, screen-reader, or real-device coverage. Test focus, popover fallback, touch, keyboard resize, pinch zoom, and reduced motion in your supported environments. Preview navigation starts another example; task state is preserved within an example, not transferred between examples or frameworks.

## Match the source to its preview

The `custom-select` implementation follows the Library task-assignment design: Website refresh, the 04 / 08 project count, five named people, unavailable-team preview, and Reset. Keep `src/custom-select.css` beside `src/styles.css`; the latter imports it. Reset restores the initial assignee and returns focus to the choice control.

Appearance, Layout, and Morph are framework adaptations of the same interaction contracts. Their composition can differ from the standalone HTML examples. In the Library source selector, **Open implementation preview** opens the compiled project that matches the selected source and ZIP. Review that preview when reusing a framework file.

The repository's mounted-component regression tests compile the shipped components and verify dropdown state, disabled choices, keyboard commit/cancel, Reset, composer validation, and retained drafts in JSDOM. These checks do not measure browser layout or replace browser, screen-reader, or physical-device review.

## Attribution

[Built with Retouch UI](https://palcchi.github.io/retouch-ui/).

Original material is under the **Retouch UI Attribution License 1.0** in `LICENSE`. Preserve that license and the required readable linked credit. `NOTICE` provides guidance. Geist is separately licensed under the SIL Open Font License in `licenses/Geist.txt`; framework dependencies retain their own licenses. This is a custom attribution license, not MIT or an OSI-approved license.


## Third-party libraries

See [THIRD_PARTY.md](THIRD_PARTY.md) for runtime and build-tool credits, and [complete third-party notices](licenses/THIRD-PARTY-NOTICES.txt). Keep the full `licenses/` directory with this starter and its published preview. These separate licenses are not replaced by Retouch UI attribution.
