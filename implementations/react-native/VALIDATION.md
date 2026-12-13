# Validation · React Native / Expo

## Executed in the authoring environment

Linux, Node **24.24.0**, Expo **54.0.38**, TypeScript **5.9.2**.

| Check | Result |
| --- | --- |
| `npm install --ignore-scripts --no-audit --no-fund` | Passed; standalone dependency installation |
| `npx expo install --check` | Passed; dependencies are aligned with Expo SDK 54 |
| `npm run typecheck` | Passed; no TypeScript errors |
| `npm test` | Passed; 3 tests, 0 failures |
| `npx expo export --platform android --platform ios` | Passed; Android and iOS Hermes bundles exported |

The three state tests cover identity-based immutable selection, trimmed draft validation, and the unavailable archive choice/default. The final bundle export traversed **566 Android modules** and **587 iOS modules**. A bundle export checks the JavaScript/native-module graph and Hermes compilation; it is **not** an APK/IPA build or a device run.

The command environment emitted npm proxy/color warnings and Node's module-type inference warning for the test's imported TypeScript model. Those did not fail the checks. No dependency security audit result is claimed.

## Repeat checks

```sh
npm ci
npx expo install --check
npm run check
npx expo export --platform android --platform ios --output-dir dist-native
```

Run these commands within this project's directory, outside the website's React dependency workspace.

## Native validation still required

Use the matching Expo SDK family to produce Android and iOS development builds. Test phone/tablet rotation, large text, system/light/dark appearance, Reduce Motion, native Modal Back/dismissal and focus restoration, VoiceOver/TalkBack, software keyboard resizing, text entry, draft retention, and invalid/valid local saves. No simulator/device QA, native compilation, signed binary, store readiness, or durable persistence is claimed.

## CI suggestion

A Linux Node 22.18+ runner can execute the repeat checks. A macOS runner with Xcode and an Android runner with the SDK/JDK can add `npx expo run:ios --no-install` / `npx expo run:android --no-install` after the appropriate Expo prebuild/install steps in the consuming app. Use a development build compatible with SDK 54 rather than assuming the current Expo Go supports it.

## Repository automation

`.github/workflows/native.yml` contains a separate job for this target. It is independent of GitHub Pages deployment and does not publish native binaries. Action revisions are pinned to verified upstream tag commits. The workflow is prepared; its first repository execution must be read before treating CI compilation as passed.

Final exported bundle filenames from the authoring check: `index-8b08c7e9540901cf2c2135a0dd5ef569.hbc` (Android) and `index-a314e300dbaceae08299721c5d9b02ad.hbc` (iOS). Generated bundles remain verification output and are not presented as APK/IPA files.
