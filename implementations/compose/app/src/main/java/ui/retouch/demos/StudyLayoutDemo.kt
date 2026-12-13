// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
package ui.retouch.demos

import androidx.compose.animation.animateContentSize
import androidx.compose.animation.core.snap
import androidx.compose.animation.core.tween
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp
import ui.retouch.*

@Composable fun StudyLayoutDemo(reduceMotion: Boolean = false) {
    var grid by rememberSaveable { mutableStateOf(true) }
    var selected by rememberSaveable { mutableStateOf(listOf("layout")) }
    val reduced = rememberSystemReducedMotion() || reduceMotion
    DemoCard("One list, two perspectives", "Change the composition. Stable task IDs keep your selection intact.") {
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            FilterChip(selected = grid, onClick = { grid = true }, label = { Text("Grid") })
            FilterChip(selected = !grid, onClick = { grid = false }, label = { Text("List") })
        }
        val largeType = LocalDensity.current.fontScale >= 1.5f
        BoxWithConstraints(Modifier.fillMaxWidth().animateContentSize(if (reduced) snap() else tween(260))) {
            val columns = if (grid && maxWidth >= 480.dp && !largeType) 2 else 1
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                studyTasks.chunked(columns).forEach { row ->
                    Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                        row.forEach { task -> key(task.id) {
                            val checked = task.id in selected
                            Surface(modifier = Modifier.weight(1f), shape = RoundedCornerShape(18.dp), color = MaterialTheme.colorScheme.surfaceContainer,
                                border = BorderStroke(1.dp, if (checked) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.outlineVariant)) {
                                Column(Modifier.fillMaxWidth().toggleable(value = checked, role = Role.Checkbox, onValueChange = { selected = toggleTask(selected, task.id) }).padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                                    Row(verticalAlignment = Alignment.Top) {
                                        Text(task.title, Modifier.weight(1f), style = MaterialTheme.typography.titleMedium)
                                        Checkbox(checked = checked, onCheckedChange = null)
                                    }
                                    Text("${task.detail} · ${task.minutes} min", style = MaterialTheme.typography.bodySmall)
                                }
                            }
                        } }
                        if (row.size < columns) Spacer(Modifier.weight(1f))
                    }
                }
            }
        }
        StatusText("${selected.size} of ${studyTasks.size} selected. Columns adapt to available room and text size.")
    }
}
