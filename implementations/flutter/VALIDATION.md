# Validation · Flutter

## Observed initial CI

[Native workflow run 49163028609](https://github.com/palcchi/retouch-ui/actions/runs/49163028609), commit `501558e9b474393f0488c499410c8d83a0aaacef`, job `151236146984`, used **Flutter 3.35.7 / Dart 3.9.2**.

| Check | Observed result |
| --- | --- |
| Official SDK acquisition and `flutter pub get` | Passed |
| `flutter analyze` | Passed, no issues found |
| Three model/state tests | Passed |
| Composer widget regression | Failed: zero-duration AnimatedSize notified its controller during layout |

The failed widget test exposed a real reduced-motion defect; it was not removed or relaxed. The shared `MotionSize` wrapper now renders its child directly when motion is reduced, and uses AnimatedSize only with a positive finite duration. Both the composer and grid/list demo use this wrapper. A second widget regression exercises layout changes with selection retained and reduced motion enabled.

## Verification of the fix

The four source/test changes passed Dart grammar parsing and source review. **The five tests after this fix still require execution in the next native CI run.** No passing widget or device result is asserted before that run is observed.

A local installation of the exact official Flutter SDK was attempted to run the fix immediately. Automatic approval review stopped SDK initialization because it unexpectedly attempted to contact the cloud instance-metadata service. Local SDK execution was not retried or bypassed. The existing GitHub Actions native job is the separate validation route for the changed code.

## Repeat checks

```sh
flutter pub get
flutter analyze
flutter test
```

The test set consists of three model tests, the original composer retention/validation regression, and the reduced-motion layout regression. Native platform runner generation is not required for these tests. Generate runners using the README instructions for Android/iOS/macOS builds.

## CI and native build scope

`.github/workflows/native.yml` installs the official, commit-verified Flutter 3.35.7 SDK and runs dependency resolution, analysis, and tests. It is independent of Pages and does not mask failures. An analyzer/widget test pass does not establish an APK, iOS app, macOS app, emulator, or physical-device pass.

For an Android compile gate, generate an Android runner and run `flutter build apk --debug`. iOS/macOS compilation requires macOS/Xcode and the corresponding runner. Record the exact SDK version and preserve the resolved pubspec.lock in your consuming app.

## Pending device review

Check Android/iOS keyboard insets, native dropdown selection and disabled state, Back/dismissal, narrow landscape windows, tablet widths, maximum text scale, system appearance changes, iOS Reduce Motion, Android Disable Animations, VoiceOver/TalkBack, invalid/valid local save feedback, and collapse/reopen retention. No passing device result is asserted here.

## Static verification

Ten Dart source/test files parsed without syntax-error nodes using tree-sitter-language-pack 0.10.0 after the fix. Manifest paths, YAML metadata, and exact copied Retouch UI LICENSE/NOTICE content were verified. Grammar and archive checks do not replace SDK type checking or widget execution.
