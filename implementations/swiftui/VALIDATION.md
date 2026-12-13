# Validation · SwiftUI

## Authoring environment

Linux with no Swift compiler, Xcode, Apple SDK, simulator, or device. Native SDK compilation and XCTest execution have **not run**. Source review and archive/manifest integrity checks are separate from compilation.

## Prepared checks

From this directory on macOS 14+ with Xcode 15+:

```sh
swift build
swift test
```

Three XCTest methods cover stable selected IDs/immutable updates, trimmed draft validation, and the disabled archive default rule. The package's macOS executable provides a concrete native compile target; UIKit-only modifiers are conditionally compiled.

## CI suggestion

Use a macOS runner with a selected Xcode installation, run `swift build --package-path implementations/swiftui` and `swift test --package-path implementations/swiftui`, and retain build/test logs. Add an iOS app host in your consuming project to test iPhone/iPad simulator destinations. The package itself does not claim to be a signed iOS app.

## Pending device review

Check phone/tablet/macOS window resizing, largest Dynamic Type, light/dark/system appearance, Reduce Motion, VoiceOver focus return after sheet dismissal, keyboard visibility during composer expansion, invalid save feedback, and draft retention after collapse/reopen. No passing device result is asserted here.

## Repository automation

`.github/workflows/native.yml` contains a separate job for this target. It is independent of GitHub Pages deployment and does not publish native binaries. Action revisions are pinned to verified upstream tag commits. The workflow is prepared; its first repository execution must be read before treating CI compilation as passed.

## Available static verification

10 source/build-script files parsed without syntax-error nodes using tree-sitter-language-pack 0.10.0. Manifest paths and exact copied Retouch UI license/notice content were verified. XML/YAML metadata parsed successfully. This checks grammar and archive integrity only; it is not SDK type checking, API availability validation, compilation, or device QA.
