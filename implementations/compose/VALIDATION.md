# Validation · Jetpack Compose

## Authoring environment

Linux has Java **21.0.13.1**, but no Android SDK, Gradle installation, Kotlin compiler, emulator, or device. The documented build baseline is JDK 17 / Gradle 8.9 / AGP 8.7.3. Android compile, JVM tests, lint, and instrumentation tests have **not run**. Source review and archive/manifest checks do not establish native compilation.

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

`.github/workflows/native.yml` contains a separate job for this target. It is independent of GitHub Pages deployment and does not publish native binaries. Action revisions are pinned to verified upstream tag commits. The workflow is prepared; its first repository execution must be read before treating CI compilation as passed.

## Available static verification

12 source/build-script files parsed without syntax-error nodes using tree-sitter-language-pack 0.10.0. Manifest paths and exact copied Retouch UI license/notice content were verified. XML/YAML metadata parsed successfully. This checks grammar and archive integrity only; it is not SDK type checking, API availability validation, compilation, or device QA.
