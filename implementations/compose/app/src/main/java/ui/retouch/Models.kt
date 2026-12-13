// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
package ui.retouch

enum class ThemeChoice(val label: String) { SYSTEM("System"), LIGHT("Light"), DARK("Dark") }
data class StudyTask(val id: String, val title: String, val detail: String, val minutes: Int)
val studyTasks = listOf(
    StudyTask("layout", "Build a calmer layout", "Foundation", 12),
    StudyTask("motion", "Give motion a purpose", "Interaction", 8),
    StudyTask("type", "Find the right rhythm", "Typography", 10),
    StudyTask("access", "Make room for everyone", "Accessibility", 15),
)
data class WorkspaceChoice(val id: String, val name: String, val detail: String, val initials: String, val available: Boolean = true)
val workspaceChoices = listOf(
    WorkspaceChoice("studio", "Design studio", "Your shared creative space", "DS"),
    WorkspaceChoice("research", "Research lab", "Notes, questions, and discoveries", "RL"),
    WorkspaceChoice("personal", "Personal space", "A quiet place for your own work", "PS"),
    WorkspaceChoice("archive", "Team archive", "Unavailable · read-only collection", "AR", false),
)
fun toggleTask(current: List<String>, id: String): List<String> =
    if (id in current) current.filterNot { it == id } else current + id
fun draftError(value: String): String? =
    if (value.trim().codePointCount(0, value.trim().length) < 8) "Write at least eight characters before saving." else null
