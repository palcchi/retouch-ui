# Validation · Flutter

## Authoring environment

Linux with **no Flutter or Dart SDK**, simulator, or connected native device. `flutter pub get`, `flutter analyze`, `flutter test`, and native runner compilation have **not run**. This is a native source starter with prepared tests, not a verified binary or browser preview.

## Prepared tests

- `test/state_test.dart`: three tests for immutable selected IDs, trimmed draft validation, and unavailable workspace/default behavior.
- `test/composer_test.dart`: one widget test for expansion, collapse/reopen draft retention, and validation before a save.

Run after installing Flutter 3.35+:

```sh
flutter pub get
flutter analyze
flutter test
```

The generated runner is not required for widget/model tests. Generate runners using the README instructions for native builds.

## CI suggestion

Install a fixed Flutter 3.35 patch or a verified newer stable SDK, then run pub resolution, analyze, and test from `implementations/flutter`. Record the actual SDK version and preserve `pubspec.lock` in your consuming app. For an Android compile gate, generate an Android runner and run `flutter build apk --debug`. iOS/macOS compile gates require macOS/Xcode and the corresponding generated runner. No root CI workflow is modified by this starter.

## Pending device review

Check Android/iOS keyboard insets, native dropdown selection and disabled state, Back/dismissal, narrow landscape windows, tablet widths, maximum text scale, system appearance changes, iOS Reduce Motion, Android Disable Animations, VoiceOver/TalkBack, invalid/valid local save feedback, and collapse/reopen retention. No passing device result is asserted here.

## Repository automation

`.github/workflows/native.yml` contains a separate job for this target. It is independent of GitHub Pages deployment and does not publish native binaries. Action revisions are pinned to verified upstream tag commits. The workflow is prepared; its first repository execution must be read before treating CI compilation as passed.

## Available static verification

9 source/build-script files parsed without syntax-error nodes using tree-sitter-language-pack 0.10.0. Manifest paths and exact copied Retouch UI license/notice content were verified. XML/YAML metadata parsed successfully. This checks grammar and archive integrity only; it is not SDK type checking, API availability validation, compilation, or device QA.
