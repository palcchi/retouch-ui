// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import SwiftUI
public struct StudyLayoutView: View {
    public var reduceMotion: Bool
    @State private var grid = true
    @State private var selected: Set<String> = ["layout"]
    @Environment(\.dynamicTypeSize) private var dynamicTypeSize
    @Environment(\.accessibilityReduceMotion) private var systemReduceMotion
    public init(reduceMotion: Bool = false) { self.reduceMotion = reduceMotion }
    private var columns: [GridItem] {
        grid && !dynamicTypeSize.isAccessibilitySize
            ? [GridItem(.adaptive(minimum: 190), spacing: 12)]
            : [GridItem(.flexible())]
    }
    public var body: some View {
        DemoCard(title: "One list, two perspectives", detail: "Change the composition. Stable task IDs keep your selection intact.") {
            Picker("Layout", selection: $grid) {
                Text("Grid").tag(true); Text("List").tag(false)
            }.pickerStyle(.segmented)
            LazyVGrid(columns: columns, alignment: .leading, spacing: 12) {
                ForEach(StudyTask.samples) { task in
                    let checked = selected.contains(task.id)
                    Button { selected = TaskSelection.toggling(task.id, in: selected) } label: {
                        VStack(alignment: .leading, spacing: 10) {
                            HStack(alignment: .top) {
                                Text(task.title).font(.headline).multilineTextAlignment(.leading)
                                Spacer(minLength: 8)
                                Image(systemName: checked ? "checkmark.circle.fill" : "circle").foregroundStyle(checked ? Color.accentColor : Color.secondary).accessibilityHidden(true)
                            }
                            Text("\(task.detail) · \(task.minutes) min").font(.footnote).foregroundStyle(.secondary).multilineTextAlignment(.leading)
                        }.frame(maxWidth: .infinity, minHeight: 76, alignment: .leading).padding(16)
                            .background(.primary.opacity(0.04), in: RoundedRectangle(cornerRadius: 18))
                            .overlay(RoundedRectangle(cornerRadius: 18).strokeBorder(checked ? Color.accentColor : Color.primary.opacity(0.10)))
                    }.buttonStyle(.plain)
                        .accessibilityLabel("\(task.title), \(task.detail), \(task.minutes) minutes")
                        .accessibilityValue(checked ? "Selected" : "Not selected")
                        .accessibilityAddTraits(checked ? .isSelected : [])
                        .accessibilityHint("Select or clear this task.")
                }
            }.animation((reduceMotion || systemReduceMotion) ? nil : .snappy(duration: 0.28), value: grid)
            Text("\(selected.count) of \(StudyTask.samples.count) selected. Columns adapt to available room and text size.").font(.footnote).foregroundStyle(.secondary)
        }
    }
}
