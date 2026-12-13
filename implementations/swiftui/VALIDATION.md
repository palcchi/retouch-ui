# Validation · SwiftUI

## Authoring environment

The local Linux authoring environment has no Apple SDK or simulator. Native compilation and XCTest were then executed successfully in GitHub Actions on macOS. Device interaction remains unverified.

## Observed CI result

[Native workflow run 49163028609](https://github.com/palcchi/retouch-ui/actions/runs/49163028609), commit `501558e9b474393f0488c499410c8d83a0aaacef`, job `151236146809`:

- Xcode **26.6**, Apple Swift **6.3.3**.
- `swift build`: passed, including the library and macOS showcase executable.
- `swift test`: **3 tests passed, 0 failures**.

This verifies the macOS compile target and pure state tests. It does not establish iOS compilation, interactive app operation, VoiceOver, simulator, or physical-device QA.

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

`.github/workflows/native.yml` contains a separate job for this target. It is independent of GitHub Pages deployment and does not publish native binaries. Action revisions are pinned to verified upstream tag commits. The macOS job in the first repository execution passed as recorded above. No device pass is inferred from that result.

## Available static verification

10 source/build-script files parsed without syntax-error nodes using tree-sitter-language-pack 0.10.0. Manifest paths and exact copied Retouch UI license/notice content were verified. XML/YAML metadata parsed successfully. This checks grammar and archive integrity only; it is not SDK type checking, API availability validation, compilation, or device QA.
