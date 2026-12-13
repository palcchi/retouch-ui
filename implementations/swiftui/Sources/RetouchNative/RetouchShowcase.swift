// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import SwiftUI
public struct RetouchShowcase: View {
    @State private var theme = ThemeChoice.system
    @State private var reduceDemoMotion = false
    @Environment(\.accessibilityReduceMotion) private var systemReduceMotion
    public init() {}
    public var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 24) {
                Text("Small details. Native feeling.").font(.largeTitle.bold()).accessibilityAddTraits(.isHeader)
                Text("Four SwiftUI examples. Try a control, then make it your own.").foregroundStyle(.secondary)
                ThemeSystemView(choice: $theme, reduceDemoMotion: $reduceDemoMotion)
                StudyLayoutView(reduceMotion: systemReduceMotion || reduceDemoMotion)
                CustomSelectView()
                StudyMorphView(reduceMotion: systemReduceMotion || reduceDemoMotion)
                Link("Built with Retouch UI", destination: URL(string: "https://palcchi.github.io/retouch-ui/")!)
                    .font(.footnote).padding(.vertical, 14).frame(maxWidth: .infinity)
            }.frame(maxWidth: 760).padding(20).frame(maxWidth: .infinity)
        }
        .scrollDismissesKeyboard(.interactively)
        .background(NativePalette.canvas)
        .preferredColorScheme(theme.colorScheme)
    }
}
