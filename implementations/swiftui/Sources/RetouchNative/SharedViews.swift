// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import SwiftUI
#if os(iOS)
import UIKit
#elseif os(macOS)
import AppKit
#endif

enum NativePalette {
    static var canvas: Color {
        #if os(iOS)
        return Color(uiColor: .systemGroupedBackground)
        #else
        return Color(nsColor: .windowBackgroundColor)
        #endif
    }
    static var surface: Color {
        #if os(iOS)
        return Color(uiColor: .secondarySystemGroupedBackground)
        #else
        return Color(nsColor: .controlBackgroundColor)
        #endif
    }
}
struct DemoCard<Content: View>: View {
    let title: String
    let detail: String
    let content: Content
    init(title: String, detail: String, @ViewBuilder content: () -> Content) {
        self.title = title; self.detail = detail; self.content = content()
    }
    var body: some View {
        VStack(alignment: .leading, spacing: 18) {
            Text(title).font(.title2.weight(.semibold)).accessibilityAddTraits(.isHeader)
            Text(detail).font(.subheadline).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            content
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(22)
        .background(NativePalette.surface, in: RoundedRectangle(cornerRadius: 24, style: .continuous))
        .overlay(RoundedRectangle(cornerRadius: 24).strokeBorder(.primary.opacity(0.08)))
    }
}
extension View {
    @ViewBuilder func nativeChoicePresentation() -> some View {
        #if os(iOS)
        self.presentationDetents([.medium, .large]).presentationDragIndicator(.visible)
        #else
        self.frame(minWidth: 360, idealWidth: 480, minHeight: 400)
        #endif
    }
}
