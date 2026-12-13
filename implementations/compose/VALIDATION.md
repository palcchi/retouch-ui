# Validation · Jetpack Compose

## Authoring environment

The local authoring environment lacks an Android SDK and device. Android compilation, JVM tests, and lint were subsequently executed successfully in GitHub Actions using the documented toolchain. Instrumentation and device QA remain unexecuted.

## Observed CI result

[Native workflow run 49163028609](https://github.com/palcchi/retouch-ui/actions/runs/49163028609), commit `501558e9b474393f0488c499410c8d83a0aaacef`, job `151236147027`:

- Temurin **17.0.21**, Gradle **8.9**, AGP **8.7.3**, Android Platform **35**.
- `:app:compileDebugKotlin` and `:app:assembleDebug`: passed.
- `:app:compileDebugUnitTestKotlin` and `:app:testDebugUnitTest`: passed.
- `:app:lintDebug`: passed.
- Gradle reported **BUILD SUCCESSFUL**, with **51 actionable tasks executed** in **2m 26s**.

The three JVM test methods are included in the project. CI logs establish that their test task executed successfully; no instrumented UI test or device interaction pass is inferred.

The official Gradle 8.9 wrapper JAR was verified against the published checksum `498495120a03b9a6ab5d155f5de3c8f0d986a449153702fb80fc80e134484f17`. The distribution checksum is pinned in `gradle-wrapper.properties`. Wrapper integrity is not an Android compile result.

## Prepared checks

```sh
./gradlew :app:assembleDebug :app:testDebugUnitTest :app:lintDebug
```

`app/src/test/java/ui/retouch/StateTest.kt` contains three JVM tests for immutable selection identity, trimmed local validation, and the disabled archive default rule.

The prepared instrumentation test exercises invalid submit and draft retention through collapse/reopen:

```sh
./gradlew :app:connectedDebugAndroidTest
```

That command requires an emulator or connected device. It has not been executed here.

## CI suggestion

Use a Linux runner with Temurin JDK 17, Gradle 8.9, the Android command-line tools, Platform 35, and Build Tools compatible with AGP 8.7.3. Run assemble, unit tests, and lint in `implementations/compose`. Keep the reports from `app/build/reports/`. Add a separate API 35 emulator job for connectedDebugAndroidTest. The root workflow is outside this starter's scope.

## Pending device review

Check API 26 and 35, phone/tablet widths, landscape/large fonts, TalkBack, hardware keyboard navigation, system animation scale zero, light/dark/system appearance, sheet/dialog dismissal and focus, the software keyboard while editing, and local save validation. No emulator/device QA or release-signing result is claimed.

## Repository automation

`.github/workflows/native.yml` contains a separate job for this target. It is independent of GitHub Pages deployment and does not publish native binaries. Action revisions are pinned to verified upstream tag commits. The Android compile/unit-test/lint job in the first repository execution passed as recorded above. Instrumentation and device review remain separate pending checks.

## Available static verification

12 source/build-script files parsed without syntax-error nodes using tree-sitter-language-pack 0.10.0. Manifest paths and exact copied Retouch UI license/notice content were verified. XML/YAML metadata parsed successfully. This checks grammar and archive integrity only; it is not SDK type checking, API availability validation, compilation, or device QA.
