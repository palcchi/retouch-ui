# Frameworks and platforms

Use the stack already present in the product. Preserve the design intent and behavior contract while choosing idiomatic platform code. Do not paste HTML into a native WebView and describe it as a native port.

## Choose a small reference

The [framework collection](https://palcchi.github.io/retouch-ui/#/implementations) has four explicit implementation IDs in nine targets. The source lives in [implementations/](https://github.com/palcchi/retouch-ui/tree/main/implementations). Each target has a manifest, setup instructions, complete source, LICENSE, and NOTICE. Inspect current files and their validation status before using them.

| Concept | Contract |
|---|---|
| `theme-system` | Light, dark, and system preference; semantic surfaces, content, control, focus, and selected states. State survives a theme change. |
| `study-layout` | One stable collection in Grid and List, task state retained, clear reading order, narrow reflow, finite continuity when appropriate. |
| `custom-select` | Useful choice context, unavailable choices, explicit committed selection, cancel/dismiss, focus return, platform-appropriate selection controls. |
| `study-morph` | Compact action expands to an editable composer; title validation, preserved draft on close, local success, reversible finite motion. |

These are 36 implementations, not 112 ports per framework. The [vanilla library](https://palcchi.github.io/retouch-ui/#/explore) separately contains 112 HTML/CSS/JavaScript examples. Check the catalog if counts change.

## Platform decisions

| Target | Source approach | Verification boundary |
|---|---|---|
| HTML/CSS/JavaScript | Semantic elements, scoped listeners, owned timers, CSS/WAAPI, progressive enhancement. | Run the actual document, keyboard, focus, narrow layout, zoom, and export checks. |
| React + TypeScript | Components, explicit state, stable keys/IDs, refs for measurement, effect cleanup. | Type-check separately from bundling; exercise state preservation and unmount behavior. |
| Vue | Single-file components, reactive state, computed derivation, refs, lifecycle cleanup. | Run `vue-tsc` and the production build; inspect emitted and rendered behavior. |
| Svelte | Svelte components/runes, keyed collections, lifecycle cleanup, finite transitions. | Run `svelte-check` and the production build; resolve accessibility diagnostics. |
| Next.js | App Router with a deliberate client boundary for interaction; route and deployment configuration. | Type-check, build, and verify exported or server routes under the real base path. |
| Tailwind CSS | Semantic tokens and utility classes around real component behavior. | Check generated utilities and state styling; Tailwind alone does not implement selection, focus, or validation. |
| SwiftUI | Native state/bindings, adaptive layouts, system appearance, focus and accessibility modifiers. | Compile with the declared Apple SDK and deployment target; test Dynamic Type, VoiceOver, and keyboard on the actual target. |
| React Native | View, Text, Pressable, TextInput, Modal, safe areas, KeyboardAvoidingView, platform accessibility. | Match the Expo/RN/React dependency family, type-check, then build/run on supported devices. |
| Flutter | Widgets, State, semantic Material controls, LayoutBuilder, system brightness, owned controllers. | Run formatter, analyzer, widget tests, and a platform build; exercise large text, keyboard insets, and navigation. |
| Jetpack Compose | Composables, remembered/saveable state, Material semantics, adaptive layout, system appearance, IME insets. | Compile with matched Kotlin/Compose/AGP/Gradle/JDK versions, then unit/UI tests and device inspection. |

Do not convert every platform to the same markup or force the browser’s custom combobox interaction onto a native picker. Rich selection may be a native sheet, dialog, menu, or picker. Preserve the committed value and clear cancellation in the platform’s idiom.

## Keep the contracts aligned

1. Read the working source and the host component system. Define meaningful states and the point where state commits.
2. Keep semantic tokens distinct from palette values. Inherit host appearance behavior before introducing a new theme store. Handle unavailable storage without claiming persistence.
3. Retain stable item identity across layout and theme changes. Do not remount a live form to animate it.
4. Keep draft and validation state separate from the animation. Cancel interrupted work and apply the final state without waiting for a transition event.
5. Use platform focus and accessibility facilities. Prefer the platform’s control when its behavior fits; fully implement any required custom behavior.
6. Preserve browser zoom, readable mobile input sizes, native text scaling, safe areas, and scrollable content with the software keyboard visible.
7. Keep dependency and deployment instructions with the example. Do not invent a published package or claim source-only targets are compiled.
8. Copy the original license and notice when adapting original material. One readable product-level credit is enough; do not add a badge to every control.

## Source and preview parity

A source view must show actual project files, including behavior, styling, and setup. A complete download must contain the files needed to install and run it. Label the framework and language accurately. Native code is inspectable as source, with its execution instructions and measured validation status; do not display an unrelated browser mock as its live output.

For a gallery, load only the chosen framework’s previews. Preserve each mounted iframe in its original parent when opening an inspector, pause unrelated work, and reserve reload for an explicit Restart action. Limit cross-frame messaging to known owned frame windows and expected origins. Send pointer/focus signals only when needed, never input values.

## Primary documentation

- [React](https://react.dev/learn), [useEffect cleanup](https://react.dev/reference/react/useEffect), [useId](https://react.dev/reference/react/useId)
- [Vue lifecycle](https://vuejs.org/api/composition-api-lifecycle.html), [Vue accessibility](https://vuejs.org/guide/best-practices/accessibility.html)
- [Svelte lifecycle](https://svelte.dev/docs/svelte/lifecycle-hooks), [Svelte state](https://svelte.dev/docs/svelte/$state)
- [Next.js static export](https://nextjs.org/docs/app/guides/static-exports), [client components](https://nextjs.org/docs/app/api-reference/directives/use-client)
- [Tailwind with Vite](https://tailwindcss.com/docs/installation/using-vite)
- [SwiftUI](https://developer.apple.com/documentation/swiftui)
- [React Native accessibility](https://reactnative.dev/docs/accessibility), [Expo](https://docs.expo.dev/)
- [Flutter accessibility](https://docs.flutter.dev/ui/accessibility-and-internationalization/accessibility), [Flutter testing](https://docs.flutter.dev/testing)
- [Compose accessibility](https://developer.android.com/develop/ui/compose/accessibility), [Compose state](https://developer.android.com/develop/ui/compose/state)

Consult current primary documentation when APIs or tooling versions matter. This reference describes contracts, not a promise that every future library version remains compatible.
