// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import SwiftUI
import RetouchNative
@main
struct RetouchShowcaseApp: App {
    var body: some Scene {
        WindowGroup("Retouch Native") {
            RetouchShowcase().frame(minWidth: 320, minHeight: 540)
        }
        #if os(macOS)
        .defaultSize(width: 780, height: 900)
        #endif
    }
}
