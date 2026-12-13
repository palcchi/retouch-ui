# Retouch Native · SwiftUI

A reusable Swift package with four SwiftUI examples, a macOS showcase executable, and XCTest model tests. It uses SwiftUI views, native sheets, focus state, Dynamic Type, and the system color scheme.

## Requirements

- Swift tools **5.9**, Xcode **15 or later**, macOS **14 or later** for the package showcase.
- iOS **17 or later** when adding the library to an iOS app.
- No third-party package dependency.

This is an explicit supported baseline, not a claim that these are the newest SDK releases. SwiftUI compilation requires an Apple SDK. Linux Swift alone cannot compile these views.

## Install and run

From this directory on a Mac with Xcode selected:

```sh
swift package resolve
swift build
swift test
swift run RetouchShowcase
```

You can also open `Package.swift` in Xcode and select the RetouchShowcase executable scheme. The package provides a macOS executable, not a pre-signed iOS app bundle.

For iOS, create a SwiftUI App target in Xcode, add this directory as a local package dependency, add the `RetouchNative` product, and use:

```swift
import SwiftUI
import RetouchNative

@main
struct ExampleApp: App {
    var body: some Scene {
        WindowGroup { RetouchShowcase() }
    }
}
```

Keep that iOS app's deployment target at 17 or higher. Xcode manages its app identifier, signing, launch configuration, and simulator destination.

## Source map and reuse

| Concept | Entry |
| --- | --- |
| `theme-system` | `Sources/RetouchNative/Demos/theme-system/ThemeSystemView.swift` |
| `study-layout` | `Sources/RetouchNative/Demos/study-layout/StudyLayoutView.swift` |
| `custom-select` | `Sources/RetouchNative/Demos/custom-select/CustomSelectView.swift` |
| `study-morph` | `Sources/RetouchNative/Demos/study-morph/StudyMorphView.swift` |

`RetouchShowcase` composes all four. `Models.swift` owns stable sample IDs and pure state policies. `SharedViews.swift` owns semantic surfaces and shared card layout. Import the library product to reuse the public demo views; these files are not HTML wrappers.

`ThemeSystemView` accepts bindings. Apply `preferredColorScheme(choice.colorScheme)` at the containing window or scene's root view, as the showcase does. A nil scheme follows the device. The layout and composer read `accessibilityReduceMotion` themselves, so using either outside the showcase still respects the device setting.

The composer uses a native multiline TextField, a FocusState, and a cancelable SwiftUI task tied to its expanded state. Its keyboard Done toolbar is compiled only for iOS. The ScrollView remains in the keyboard-safe area. The sheet uses native iOS detents and a resizable native macOS presentation. Closing it restores the opener's keyboard and accessibility focus. No repeating timer or display loop runs at rest.

Selection and drafts belong to the view instance. They survive local layout/expansion changes; this starter does not promise persistence after the view is destroyed or the app exits. System sheets retain platform transition behavior; the local motion switch controls the demo's layout and composer animations.

## Validation

Read `VALIDATION.md` for exact executed and pending checks. XCTest cases cover selection identity, immutable updates, draft validation, and the unavailable default choice. Simulator/device interaction and VoiceOver checks are still required before shipping an app built from the starter.

## Primary references

- [SwiftUI Reduce Motion environment](https://developer.apple.com/documentation/swiftui/environmentvalues/accessibilityreducemotion)
- [SwiftUI color scheme](https://developer.apple.com/documentation/swiftui/environmentvalues/colorscheme)
- [Swift package documentation](https://www.swift.org/documentation/package-manager/)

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
