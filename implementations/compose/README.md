# Retouch Native · Jetpack Compose

A minimal Android application with four real Jetpack Compose examples, pure JVM state tests, and a prepared Compose instrumentation test. It uses native Android UI, not HTML or a WebView.

## Requirements and pinned versions

| Tool or library | Version |
| --- | --- |
| JDK | 17 |
| Gradle | 8.9 |
| Android Gradle Plugin | 8.7.3 |
| Kotlin / Compose compiler plugin | 2.0.21 |
| Compose BOM | 2024.12.01 |
| Activity Compose | 1.9.3 |
| Core KTX | 1.15.0 |
| Minimum Android | API 26 (Android 8.0) |
| Compile / target Android | API 35 |

This intentionally pinned baseline is not described as the latest Android toolchain. Android Studio Ladybug or a newer compatible version can import it. Install the Android SDK Platform 35 and configure Android Studio's SDK location, or set the standard `ANDROID_HOME` environment variable for command-line builds.

## Build and run

The included official Gradle 8.9 wrapper downloads the pinned distribution and verifies its SHA-256. With the JDK/Android SDK above installed, run from this directory:

```sh
./gradlew :app:assembleDebug :app:testDebugUnitTest :app:lintDebug
```

Open this directory in Android Studio and run the `app` configuration on an API 26+ emulator or physical Android device. For an already running device:

```sh
./gradlew :app:installDebug
adb shell am start -n ui.retouch.nativeexample/ui.retouch.MainActivity
```

On Windows, use `gradlew.bat` for the equivalent commands. The wrapper script/JAR were copied from the official Gradle 8.9.0 tag; dependency notices are retained in `licenses/Gradle-LICENSE.txt`.

The starter application ID is `ui.retouch.nativeexample`; replace it before distribution. No network permission is requested by the examples. The credit link opens the system browser using a native Android intent.

## Source map and reuse

| Concept | Entry |
| --- | --- |
| `theme-system` | `app/src/main/java/ui/retouch/demos/ThemeSystemDemo.kt` |
| `study-layout` | `app/src/main/java/ui/retouch/demos/StudyLayoutDemo.kt` |
| `custom-select` | `app/src/main/java/ui/retouch/demos/CustomSelectDemo.kt` |
| `study-morph` | `app/src/main/java/ui/retouch/demos/StudyMorphDemo.kt` |

`MainActivity.kt` hosts the four examples inside a MaterialTheme. `Models.kt` owns identity-based state and validation. `Shared.kt` owns card typography, live status semantics, and observation of the Android animation setting.

The theme control is a native radio group. Selection and draft state use rememberSaveable; changing layout and configuration does not intentionally reset those IDs or text. Narrow windows and larger font scales fall back to a single column. Task rows expose checkbox semantics without creating a second nested click action.

The workspace control opens a scrollable Material3 ModalBottomSheet. It includes a selected radio state and a disabled archive row, handles Back/dismissal, and restores keyboard focus to the opener. With reduced motion, it uses a native dialog presentation instead of the animated sheet. Native platform window behavior remains controlled by Android.

The expanding composer uses animateContentSize and a finite corner-radius animation, both disabled when reduced motion is requested. A LaunchedEffect focuses only when the composer opens and is canceled with composition. Native IME insets, safe drawing insets, a scrollable host, and `adjustResize` keep fields reachable. Do not remove those host behaviors when copying the composer into a screen.

The Android animation setting observer is registered with DisposableEffect and removed when the UI is disposed. There are no polling loops or persistent animation frames. Saves validate before an in-memory confirmation and never contact a server. Process death and application data storage are outside this demo's persistence contract.

## Validation

Read `VALIDATION.md`. JVM tests cover selection identity, draft validation, and the unavailable default choice. A Compose UI test is prepared in `app/src/androidTest`:

```sh
./gradlew :app:connectedDebugAndroidTest
```

Run that command with an emulator/device after the build checks. Android debug compilation, the JVM test task, and lint passed in the recorded GitHub Actions run. Emulator, device, instrumentation, and TalkBack results remain pending.

## Primary references

- [AGP 8.7 compatibility and Gradle/JDK requirements](https://developer.android.com/build/releases/agp-8-7-0-release-notes)
- [Compose BOM mapping](https://developer.android.com/develop/ui/compose/bom/bom-mapping)
- [Kotlin Compose compiler plugin](https://developer.android.com/develop/ui/compose/setup-compose-dependencies-and-compiler)
- [Activity releases](https://developer.android.com/jetpack/androidx/releases/activity)
- [Material3 bottom sheets](https://developer.android.com/develop/ui/compose/components/bottom-sheets)
- [Compose window insets](https://developer.android.com/develop/ui/compose/system/insets)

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
