# Retouch Native · Flutter

Four Material 3 examples implemented with Flutter widgets and state. This directory contains the app's reusable source, pubspec, and tests. It contains no HTML or WebView implementation.

## Requirements

- **Flutter 3.35+**, with **Dart 3.9+**.
- `url_launcher` is pinned to **6.3.2** for the readable external credit link.
- `flutter_lints` is pinned to **6.0.0**. Other dependencies come from the Flutter SDK.
- Native deployment baselines: Android **API 24+**, iOS **13+**, macOS **10.15+**. Use the generated platform runner's higher minimum if the selected Flutter release raises it.

Flutter 3.35 is the explicit source baseline, not a claim about the newest SDK. The first package resolution creates `pubspec.lock`; retain that lockfile in your consuming app after validating it.

## Install and check

Install Flutter with its official setup instructions, then run from this directory:

```sh
flutter pub get
flutter analyze
flutter test
```

## Generate native runners and run

The source archive intentionally does not include generated platform build trees or signing settings. Create the platform runners with the installed Flutter SDK:

```sh
flutter create --platforms=android,ios,macos --project-name retouch_native_starter .
flutter pub get
flutter run
```

The create command adds missing runner files; do not pass `--overwrite`, because the demo source is already present. On Linux, you can request only `--platforms=android`. iOS and macOS builds require a Mac with Xcode. Select a simulator or connected device using `flutter devices` and `flutter run -d <device-id>`.

Before distribution, set your application identifier, icons, deployment targets, and signing in the generated runners. On Android, keep the SDK-generated keyboard resize configuration. The app's Scaffold uses `resizeToAvoidBottomInset: true`, SafeArea, and a scrollable body.

## Source map and reuse

| Concept | Entry |
| --- | --- |
| `theme-system` | `lib/demos/theme_system.dart` |
| `study-layout` | `lib/demos/study_layout.dart` |
| `custom-select` | `lib/demos/custom_select.dart` |
| `study-morph` | `lib/demos/study_morph.dart` |

`lib/main.dart` composes `RetouchApp`. `lib/models.dart` contains sample IDs and pure selection/validation. `lib/shared.dart` provides semantic cards and `RetouchMotion`.

For another app, keep `RetouchMotion` above these demos and provide a MaterialApp/Scaffold. `ThemeSystemDemo` is controlled through its `mode` and `onMode` parameters; bind those to MaterialApp.themeMode. The sample uses native seeded light and dark ColorSchemes.

`RetouchMotion` observes platform accessibility changes and combines Android Disable Animations, iOS Reduce Motion, and the local reduce switch. It unregisters its observer on disposal. The layout and composer use finite transitions. The shared MotionSize wrapper renders static content directly when motion is reduced, avoiding a zero-duration layout animation. There are no idle tickers or custom perpetual loops.

The layout adapts to constraints and text scale rather than a fixed phone resolution. The custom dropdown is Flutter's native Material DropdownMenu, with rich label widgets, initial selection, and a disabled archive row. It does not launch the software keyboard just to choose an item. The composer retains its TextEditingController while collapsed, validates a local save, uses a FocusNode and scroll padding, and disposes both controller and focus resources.

State remains in memory while the widget instance exists. Local save confirmation does not imply durable storage or a server submission.

## Validation

GitHub CI using **Flutter 3.35.7 / Dart 3.9.2** passed `flutter analyze` with no issues and **all five tests**. `test/state_test.dart` covers immutable selection, meaningful draft validation, and unavailable choices. `test/composer_test.dart` verifies draft retention across collapse/reopen and validation before saving. `test/reduced_motion_test.dart` verifies grid/list changes with selection retained while motion is reduced. The previously failing zero-duration size-animation regression now passes. See `VALIDATION.md` for the exact commit, job, and logs. These checks do not claim an Android/iOS/macOS binary build or device QA.

## Primary references

- [Flutter 3.35 release notes](https://docs.flutter.dev/release/release-notes/release-notes-3.35.0)
- [Create a Flutter app](https://docs.flutter.dev/reference/create-new-app)
- [DropdownMenu](https://api.flutter.dev/flutter/material/DropdownMenu-class.html)
- [AccessibilityFeatures.reduceMotion](https://api.flutter.dev/flutter/dart-ui/AccessibilityFeatures/reduceMotion.html)
- [MediaQueryData.disableAnimations](https://api.flutter.dev/flutter/widgets/MediaQueryData/disableAnimations.html)
- [Scaffold keyboard inset behavior](https://api.flutter.dev/flutter/material/Scaffold/resizeToAvoidBottomInset.html)
- [url_launcher 6.3.2](https://pub.dev/packages/url_launcher/versions/6.3.2)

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
