// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import SwiftUI
public struct CustomSelectView: View {
    @State private var selected = "studio"
    @State private var presented = false
    @FocusState private var triggerFocused: Bool
    @AccessibilityFocusState private var triggerAccessible: Bool
    private var current: WorkspaceChoice { WorkspaceChoice.samples.first { $0.id == selected }! }
    public init() {}
    public var body: some View {
        DemoCard(title: "Choose your workspace", detail: "A native sheet keeps names, context, and availability together.") {
            Button { presented = true } label: {
                HStack(spacing: 12) {
                    VStack(alignment: .leading, spacing: 5) {
                        Text(current.name).font(.headline)
                        Text(current.detail).font(.footnote).foregroundStyle(.secondary)
                    }.frame(maxWidth: .infinity, alignment: .leading)
                    Image(systemName: "chevron.up.chevron.down").accessibilityHidden(true)
                }.frame(minHeight: 44).padding(14)
                    .background(.primary.opacity(0.04), in: RoundedRectangle(cornerRadius: 16))
            }.buttonStyle(.plain).focused($triggerFocused).accessibilityFocused($triggerAccessible)
                .accessibilityLabel("Workspace: \(current.name). Change workspace.")
            Text("Selected: \(current.name). The archive remains unavailable.").font(.footnote).foregroundStyle(.secondary)
        }
        .sheet(isPresented: $presented, onDismiss: { triggerFocused = true; triggerAccessible = true }) {
            NavigationStack {
                List(WorkspaceChoice.samples) { workspace in
                    Button {
                        guard workspace.available else { return }
                        selected = workspace.id; presented = false
                    } label: {
                        HStack(spacing: 14) {
                            Text(workspace.initials).font(.caption.bold()).frame(width: 38, height: 38)
                                .background(Color.accentColor.opacity(0.12), in: Circle()).accessibilityHidden(true)
                            VStack(alignment: .leading, spacing: 5) {
                                Text(workspace.name).font(.headline)
                                Text(workspace.detail).font(.subheadline).foregroundStyle(.secondary)
                            }
                            Spacer(minLength: 8)
                            if selected == workspace.id { Image(systemName: "checkmark").accessibilityHidden(true) }
                        }.padding(.vertical, 6).contentShape(Rectangle())
                    }.disabled(!workspace.available)
                        .accessibilityValue(selected == workspace.id ? "Selected" : workspace.available ? "Available" : "Unavailable")
                }
                .navigationTitle("Choose a workspace")
                .toolbar { ToolbarItem(placement: .cancellationAction) { Button("Cancel") { presented = false } } }
            }.nativeChoicePresentation()
        }
    }
}
