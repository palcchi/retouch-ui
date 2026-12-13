// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import SwiftUI
public struct StudyMorphView: View {
    public var reduceMotion: Bool
    @State private var expanded = false
    @State private var draft = ""
    @State private var error: String?
    @State private var savedDraft: String?
    @State private var status = "Your draft stays here when you collapse the composer."
    @FocusState private var editing: Bool
    @Environment(\.accessibilityReduceMotion) private var systemReduceMotion
    public init(reduceMotion: Bool = false) { self.reduceMotion = reduceMotion }
    public var body: some View {
        DemoCard(title: "A little room to write", detail: "Expand the same surface into a composer. Motion never replaces the result.") {
            VStack(alignment: .leading, spacing: 16) {
                Button(expanded ? "Collapse composer" : draft.isEmpty ? "Write a note" : "Continue your draft") {
                    if expanded { editing = false }
                    expanded.toggle()
                }.buttonStyle(.bordered).controlSize(.large)
                    .accessibilityValue(expanded ? "Expanded" : "Collapsed")
                if expanded {
                    VStack(alignment: .leading, spacing: 12) {
                        Text("Your note").font(.headline)
                        TextField("What made today a little better?", text: $draft, axis: .vertical)
                            .lineLimit(3...6).textFieldStyle(.roundedBorder).focused($editing)
                            .accessibilityLabel("Your note")
                            .accessibilityHint(error ?? "Write at least eight characters. The draft is kept when collapsed.")
                            .submitLabel(.done).onSubmit(save)
                        if let error { Text(error).font(.subheadline).foregroundStyle(.red) }
                        Text("\(draft.count) / 400 characters").font(.footnote).foregroundStyle(.secondary)
                        Button("Save local draft", action: save).buttonStyle(.borderedProminent).controlSize(.large)
                    }.transition(.opacity)
                }
            }.frame(maxWidth: .infinity, alignment: .leading).padding(18)
                .background(.primary.opacity(0.04), in: RoundedRectangle(cornerRadius: expanded ? 18 : 28, style: .continuous))
                .animation((reduceMotion || systemReduceMotion) ? nil : .spring(response: 0.35, dampingFraction: 0.9), value: expanded)
            Text(status).font(.footnote).foregroundStyle(.secondary)
        }
        .task(id: expanded) { if expanded { editing = true } }
        .onChange(of: draft) { _, value in
            if value.count > 400 { draft = String(value.prefix(400)) }
            error = nil
            if let savedDraft, savedDraft != value.trimmingCharacters(in: .whitespacesAndNewlines) {
                status = "New changes are not saved yet."
            }
        }
        #if os(iOS)
        .toolbar { ToolbarItemGroup(placement: .keyboard) { Spacer(); Button("Done") { editing = false } } }
        #endif
    }
    private func save() {
        error = DraftPolicy.error(for: draft)
        guard error == nil else { editing = true; return }
        savedDraft = draft.trimmingCharacters(in: .whitespacesAndNewlines)
        status = "Draft saved for this session. Nothing was sent to a server."
        editing = false
    }
}
