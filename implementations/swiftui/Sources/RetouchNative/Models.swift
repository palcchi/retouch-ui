// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import Foundation
import SwiftUI
public enum ThemeChoice: String, CaseIterable, Identifiable {
    case system, light, dark
    public var id: String { rawValue }
    public var title: String { rawValue.capitalized }
    public var colorScheme: ColorScheme? {
        switch self { case .system: return nil; case .light: return .light; case .dark: return .dark }
    }
}
public struct StudyTask: Identifiable {
    public let id: String
    public let title: String
    public let detail: String
    public let minutes: Int
    public static let samples = [
        StudyTask(id: "layout", title: "Give content room", detail: "Layout foundations", minutes: 12),
        StudyTask(id: "motion", title: "Move with meaning", detail: "Interaction design", minutes: 8),
        StudyTask(id: "type", title: "Find the right rhythm", detail: "Type and hierarchy", minutes: 10),
        StudyTask(id: "access", title: "Make room for everyone", detail: "Inclusive interfaces", minutes: 15)
    ]
}
public struct WorkspaceChoice: Identifiable {
    public let id: String
    public let name: String
    public let detail: String
    public let initials: String
    public let available: Bool
    public static let samples = [
        WorkspaceChoice(id: "studio", name: "Studio North", detail: "Design team · 12 members", initials: "SN", available: true),
        WorkspaceChoice(id: "research", name: "Research room", detail: "Product discovery · 6 members", initials: "RR", available: true),
        WorkspaceChoice(id: "personal", name: "Personal space", detail: "Private · Just you", initials: "PS", available: true),
        WorkspaceChoice(id: "archive", name: "Archive", detail: "Unavailable · Read-only workspace", initials: "AR", available: false)
    ]
}
public enum DraftPolicy {
    public static func error(for draft: String) -> String? {
        draft.trimmingCharacters(in: .whitespacesAndNewlines).count < 8
            ? "Write at least 8 characters before saving." : nil
    }
}
public enum TaskSelection {
    public static func toggling(_ id: String, in selected: Set<String>) -> Set<String> {
        var next = selected
        if next.contains(id) { next.remove(id) } else { next.insert(id) }
        return next
    }
}
