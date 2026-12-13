// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
package ui.retouch.demos

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import ui.retouch.*

@OptIn(ExperimentalMaterial3Api::class)
@Composable fun CustomSelectDemo(reduceMotion: Boolean = false) {
    var selected by rememberSaveable { mutableStateOf("studio") }
    var isOpen by rememberSaveable { mutableStateOf(false) }
    var opened by remember { mutableStateOf(false) }
    val trigger = remember { FocusRequester() }
    val current = workspaceChoices.first { it.id == selected }
    val reduced = rememberSystemReducedMotion() || reduceMotion
    LaunchedEffect(isOpen) { if (!isOpen && opened) trigger.requestFocus() }
    DemoCard("Choose your workspace", "A native sheet keeps names, context, and availability together.") {
        OutlinedButton(onClick = { opened = true; isOpen = true }, modifier = Modifier.fillMaxWidth().focusRequester(trigger), contentPadding = PaddingValues(16.dp)) {
            Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(5.dp)) {
                Text(current.name, style = MaterialTheme.typography.titleMedium)
                Text(current.detail, style = MaterialTheme.typography.bodySmall)
            }
            Text("Change", Modifier.padding(start = 12.dp))
        }
        StatusText("Selected: ${current.name}. The archive remains unavailable.")
    }
    if (isOpen) {
        val dismiss = { isOpen = false }
        val choices: @Composable () -> Unit = {
            ChoiceList(selected = selected, onSelect = { selected = it; isOpen = false }, onCancel = dismiss)
        }
        if (reduced) {
            Dialog(onDismissRequest = dismiss, properties = DialogProperties(usePlatformDefaultWidth = false)) {
                Surface(Modifier.padding(20.dp).widthIn(max = 560.dp), shape = MaterialTheme.shapes.extraLarge) { choices() }
            }
        } else {
            ModalBottomSheet(onDismissRequest = dismiss, sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)) { choices() }
        }
    }
}
@Composable private fun ChoiceList(selected: String, onSelect: (String) -> Unit, onCancel: () -> Unit) {
    Column(Modifier.fillMaxWidth().verticalScroll(rememberScrollState()).padding(20.dp).selectableGroup(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text("Choose a workspace", style = MaterialTheme.typography.headlineSmall, modifier = Modifier.semantics { heading() })
        workspaceChoices.forEach { item ->
            Row(Modifier.fillMaxWidth().selectable(selected = selected == item.id, enabled = item.available, role = Role.RadioButton, onClick = { if (item.available) onSelect(item.id) }).padding(vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
                RadioButton(selected = selected == item.id, enabled = item.available, onClick = null)
                Column(Modifier.weight(1f).padding(start = 12.dp), verticalArrangement = Arrangement.spacedBy(5.dp)) {
                    Text(item.name, style = MaterialTheme.typography.titleMedium, color = if (item.available) MaterialTheme.colorScheme.onSurface else MaterialTheme.colorScheme.onSurfaceVariant)
                    Text(item.detail, style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
            }
        }
        TextButton(onClick = onCancel, modifier = Modifier.align(Alignment.End)) { Text("Cancel") }
    }
}
