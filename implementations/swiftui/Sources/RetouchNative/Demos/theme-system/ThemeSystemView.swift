// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import SwiftUI
public struct ThemeSystemView: View {
    @Binding private var choice: ThemeChoice
    @Binding private var reduceDemoMotion: Bool
    @Environment(\.colorScheme) private var colorScheme
    @Environment(\.accessibilityReduceMotion) private var systemReduceMotion
    @Environment(\.dynamicTypeSize) private var dynamicTypeSize
    public init(choice: Binding<ThemeChoice>, reduceDemoMotion: Binding<Bool>) {
        _choice = choice; _reduceDemoMotion = reduceDemoMotion
    }
    public var body: some View {
        DemoCard(title: "A theme that follows you", detail: "Use the device appearance or choose one for this session.") {
            if dynamicTypeSize.isAccessibilitySize {
                appearancePicker.pickerStyle(.menu)
            } else {
                appearancePicker.pickerStyle(.segmented)
            }
            VStack(alignment: .leading, spacing: 8) {
                Text("Your next good idea").font(.headline)
                Text("Surfaces, controls, and text share semantic colors.").font(.subheadline).foregroundStyle(.secondary)
            }.frame(maxWidth: .infinity, alignment: .leading).padding(18)
                .background(.primary.opacity(0.04), in: RoundedRectangle(cornerRadius: 18))
            Toggle("Reduce demo motion", isOn: $reduceDemoMotion)
            Text("\(colorScheme == .dark ? "Dark" : "Light") appearance · \(systemReduceMotion ? "System Reduce Motion is enabled." : "System motion preference is respected.")")
                .font(.footnote).foregroundStyle(.secondary)
        }
    }
    private var appearancePicker: some View {
        Picker("Appearance", selection: $choice) {
            ForEach(ThemeChoice.allCases) { choice in Text(choice.title).tag(choice) }
        }
    }
}
