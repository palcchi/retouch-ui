// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
package ui.retouch.demos

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.selection.toggleable
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp
import ui.retouch.*

@Composable fun ThemeSystemDemo(theme: ThemeChoice, onTheme: (ThemeChoice) -> Unit, reduceMotion: Boolean, onReduceMotion: (Boolean) -> Unit) {
    DemoCard("A theme that feels at home", "Use the device appearance, or choose a look. Semantic colors carry through every example.") {
        Column(Modifier.selectableGroup()) {
            ThemeChoice.entries.forEach { choice ->
                Row(Modifier.fillMaxWidth().heightIn(min = 48.dp).selectable(selected = theme == choice, onClick = { onTheme(choice) }, role = Role.RadioButton).padding(vertical = 4.dp), verticalAlignment = Alignment.CenterVertically) {
                    RadioButton(selected = theme == choice, onClick = null)
                    Spacer(Modifier.width(12.dp)); Text(choice.label)
                }
            }
        }
        Surface(color = MaterialTheme.colorScheme.secondaryContainer, shape = MaterialTheme.shapes.medium) {
            Column(Modifier.fillMaxWidth().padding(18.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text("Everything has its place", style = MaterialTheme.typography.titleMedium)
                Text("Readable type, quiet surfaces, and one considered accent.")
            }
        }
        Row(Modifier.fillMaxWidth().heightIn(min = 48.dp).toggleable(value = reduceMotion, role = Role.Switch, onValueChange = onReduceMotion), verticalAlignment = Alignment.CenterVertically) {
            Text("Reduce demo motion", Modifier.weight(1f))
            Switch(checked = reduceMotion, onCheckedChange = null)
        }
        StatusText("${theme.label} appearance. The device animation preference always takes priority.")
    }
}
