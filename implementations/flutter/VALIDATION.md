# Validation · Flutter

## Verified CI result

[Native workflow run 49164317571](https://github.com/palcchi/retouch-ui/actions/runs/49164317571), commit `5f3d5b2995059343f120a8df40f022bbd023f434`, Flutter job `151240188783` completed successfully using **Flutter 3.35.7 / Dart 3.9.2**.

| Check | Observed result |
| --- | --- |
| Official SDK acquisition and `flutter pub get` | Passed |
| `flutter analyze` | Passed, no issues found |
| Three model/state tests | Passed |
| Composer retention/validation widget test | Passed |
| Reduced-motion grid/list widget test | Passed |
| Total | **5 tests passed, 0 failures** |

The job log explicitly reports all five passing cases:

1. Selection uses stable identities without mutating the original.
2. Local validation rejects empty and short drafts.
3. The unavailable workspace is explicit and is not the default.
4. The composer retains a draft across collapse and validates before saving.
5. Reduced-motion layout switches preserve selection without layout exceptions.

The native workflow also completed successfully overall. This record describes the Flutter analyzer and model/widget tests; it does not infer another target's results or a native device pass.

## Reduced-motion regression

The previous [run 49163028609](https://github.com/palcchi/retouch-ui/actions/runs/49163028609), on commit `501558e9b474393f0488c499410c8d83a0aaacef`, exposed an AnimatedSize controller notification during its own layout when the duration was zero. The original composer test was retained.

The shared `MotionSize` wrapper now renders its child directly when motion is reduced and uses AnimatedSize only with a positive finite duration. Both the composer and grid/list demo use it. The verified run above passed the original composer regression and the added reduced-motion layout regression. No test failure was suppressed or converted into a passing result.

## Repeat checks

```sh
flutter pub get
flutter analyze
flutter test
```

The test set consists of three model tests and two widget tests. Native platform runner generation is not required for these checks. Generate runners using the README instructions for Android/iOS/macOS builds.

## Execution and native build scope

The recorded SDK checks ran in the isolated GitHub Actions job. No local SDK retry was used. `.github/workflows/native.yml` installs the official, commit-verified Flutter SDK and runs dependency resolution, analysis, and tests. It is independent of Pages and does not mask failures.

These results **do not establish an Android APK, iOS app, macOS app, simulator, emulator, or physical-device build/run**. For an Android compile gate, generate an Android runner and run `flutter build apk --debug`. iOS/macOS compilation requires macOS/Xcode and the corresponding runner. Record the exact SDK version and preserve the resolved pubspec.lock in your consuming app.

## Pending device review

Check Android/iOS keyboard insets, native dropdown selection and disabled state, Back/dismissal, narrow landscape windows, tablet widths, maximum text scale, system appearance changes, iOS Reduce Motion, Android Disable Animations, VoiceOver/TalkBack, invalid/valid local save feedback, and collapse/reopen retention. No passing device result is asserted here.

## Supplementary static verification

Ten Dart source/test files parsed without syntax-error nodes using tree-sitter-language-pack 0.10.0 after the fix. Manifest paths, YAML metadata, and exact copied Retouch UI LICENSE/NOTICE content were verified. Grammar and archive checks supplement the observed SDK analyzer/widget tests; they do not establish device behavior.
