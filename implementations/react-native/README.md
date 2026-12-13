# Retouch Native · React Native / Expo

Four native React Native examples in a separate Expo project. The components render native views, text, switches, inputs, and a native modal; there is no WebView.

## Requirements and pinned family

- Node **22.18 or later** for every supplied command, including Node's TypeScript-stripping state-test runner.
- **Expo SDK 54** is an intentionally pinned baseline: Expo `54.0.38`, React `19.1.0`, React Native `0.81.5`, safe-area-context `5.6.0`, and expo-system-ui `6.0.9`.
- TypeScript `5.9.2` and React type definitions `19.1.10`.
- Native platforms: iOS **15.1+** or Android **API 24+**. Use an SDK 54-compatible development build.
- Xcode **16.1+** is the SDK 54 minimum for iOS builds; the SDK's release notes recommend Xcode 26. Android builds need the Android SDK and a compatible JDK as specified by Expo.

Do not merge this package into a web workspace that has another React version. Run its own package commands here. SDK 54 is not described as the latest Expo release, and a newly installed Expo Go may not support this older SDK family.

## Install, check, and run

```sh
npm ci
npx expo install --check
npm run check
npm start
```

For a local native development build with the platform tooling installed:

```sh
npm run android
# On macOS with Xcode:
npm run ios
```

Expo creates the platform projects for these local build commands. App identifiers in `app.json` are starter placeholders; choose your own before distributing a product. The app uses the system appearance, supports tablet rotation, and requests Android keyboard resize.

A JavaScript/Hermes export can be checked without a device SDK:

```sh
npx expo export --platform android --platform ios --output-dir dist-native
```

That command validates bundling. It does not compile an APK/IPA or prove device behavior.

## Source map and reuse

| Concept | Entry |
| --- | --- |
| `theme-system` | `src/demos/theme-system.tsx` |
| `study-layout` | `src/demos/study-layout.tsx` |
| `custom-select` | `src/demos/custom-select.tsx` |
| `study-morph` | `src/demos/study-morph.tsx` |

`App.tsx` composes the examples. `src/theme.tsx` supplies semantic colors and a live Reduce Motion subscription. `src/state.ts` contains identity-based selection and validation. `src/ui.tsx` supplies the shared native actions and panels.

To reuse a demo, retain these shared files and wrap it in `ThemeProvider`. Use `SafeAreaProvider` at the app root. The showcase demonstrates the ScrollView and KeyboardAvoidingView arrangement that keeps the composer reachable; copy that host behavior with the composer instead of pasting the input into a fixed-height container.

The appearance radio controls wrap with available space. The layout uses window width and native font scale to choose readable columns. Native text remains scalable, interactive targets are at least 48 points high, and controls expose selected/checked/disabled state. The custom choice surface uses a scrollable native Modal, Android Back handling, and focus return to its opener.

The composer animates the existing surface's corner radius and uses natural content height. It does not fake a browser shared-element transition or hide text inside a rigid height animation. Its draft is stored outside the expanded subtree. The motion effect stops on cleanup, focus work is canceled, and the system accessibility listener is removed on unmount. There is no permanent animation loop.

Theme, selection, and draft are in memory for the screen's lifetime. A confirmed save is local to that session. Change the persistence policy explicitly if your app needs disk storage or a server.

## Validation

Read [VALIDATION.md](VALIDATION.md) for exact results. TypeScript, three pure state tests, Expo dependency alignment, and Android/iOS Hermes bundle export passed in the authoring environment and in the Expo job of [GitHub Actions run 49163028609](https://github.com/palcchi/retouch-ui/actions/runs/49163028609). No APK, IPA, simulator, physical device, VoiceOver, or TalkBack run is claimed.

[DEPENDENCY-AUDIT.md](DEPENDENCY-AUDIT.md) records the separate npm audit: 19 moderate and 3 high affected package entries, primarily in the toolchain. No compatible fix within the installed dependency ranges was found, so the pinned family and lockfile are retained without overrides or `--force`.

## Primary references

- [Expo SDK 54 release notes](https://expo.dev/changelog/sdk-54)
- [Expo SDK version compatibility](https://docs.expo.dev/versions/v54.0.0/)
- [React Native 0.81 AccessibilityInfo](https://reactnative.dev/docs/0.81/accessibilityinfo)
- [React Native 0.81 KeyboardAvoidingView](https://reactnative.dev/docs/0.81/keyboardavoidingview)
- [Expo safe-area-context](https://docs.expo.dev/versions/v54.0.0/sdk/safe-area-context/)

## Shared interaction contract

| Concept | Result you can try |
| --- | --- |
| `theme-system` | Select System, Light, or Dark. Every demo reads semantic colors. The device motion preference always overrides optional animation. |
| `study-layout` | Switch between Grid and List. Selection is stored by task ID, so changing the composition does not clear it. Narrow windows and large text use one readable column. |
| `custom-select` | Open a native choice surface with names, descriptions, selected state, and one unavailable workspace. The unavailable choice cannot be selected. Dismiss without changing the current choice. |
| `study-morph` | Expand the same surface into a note composer. Collapse and reopen without losing the draft. Save validates trimmed input before confirming an in-memory save. |

These are real native implementations. The website displays their source and setup instructions; its browser examples are not device previews of this project. A local save is deliberately in memory, with no network service, account, or durable storage. Integrating persistence is a separate application decision.

## Credit and licenses

[Built with Retouch UI](https://palcchi.github.io/retouch-ui/)

Original source uses the **Retouch UI Attribution License 1.0**, a custom license. Keep the complete `LICENSE` and `NOTICE` when redistributing copied or adapted original material. A public product needs one readable linked credit in its footer, About, or Credits location. The starter includes that link in its normal document flow.

This target uses platform text and controls; it does not bundle the website's photographs, web fonts, brand logos, or illustrations. Platform SDKs and installed dependencies retain their own terms. The Retouch UI credit does not replace third-party notices. `THIRD_PARTY.md` identifies the dependency sources.
