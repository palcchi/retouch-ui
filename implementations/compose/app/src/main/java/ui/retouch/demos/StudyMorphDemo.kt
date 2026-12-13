// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
package ui.retouch.demos

import androidx.compose.animation.animateContentSize
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.snap
import androidx.compose.animation.core.tween
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.unit.dp
import ui.retouch.*

@Composable fun StudyMorphDemo(reduceMotion: Boolean = false) {
    var expanded by rememberSaveable { mutableStateOf(false) }
    var draft by rememberSaveable { mutableStateOf("") }
    var saved by rememberSaveable { mutableStateOf<String?>(null) }
    var error by rememberSaveable { mutableStateOf<String?>(null) }
    var status by rememberSaveable { mutableStateOf("Your draft stays here when you collapse the composer.") }
    val focus = remember { FocusRequester() }
    val focusManager = LocalFocusManager.current
    val reduced = rememberSystemReducedMotion() || reduceMotion
    val radius by animateDpAsState(if (expanded) 18.dp else 28.dp, animationSpec = if (reduced) snap() else tween(260), label = "Composer corner radius")
    LaunchedEffect(expanded) { if (expanded) focus.requestFocus() }
    val save = {
        error = draftError(draft)
        if (error != null) focus.requestFocus()
        else { saved = draft.trim(); status = "Draft saved for this session. Nothing was sent to a server."; focusManager.clearFocus() }
    }
    DemoCard("A little room to write", "Expand the same surface into a composer. Motion never replaces the result.") {
        Surface(shape = RoundedCornerShape(radius), color = MaterialTheme.colorScheme.surfaceContainerHighest) {
            Column(Modifier.fillMaxWidth().animateContentSize(if (reduced) snap() else tween(260)).padding(18.dp), verticalArrangement = Arrangement.spacedBy(16.dp)) {
                OutlinedButton(onClick = { if (expanded) focusManager.clearFocus(); expanded = !expanded }, modifier = Modifier.semantics { stateDescription = if (expanded) "Expanded" else "Collapsed" }) {
                    Text(if (expanded) "Collapse composer" else if (draft.isEmpty()) "Write a note" else "Continue your draft")
                }
                if (expanded) {
                    OutlinedTextField(value = draft, onValueChange = { value ->
                        draft = value.take(400); error = null
                        if (saved != null && saved != draft.trim()) status = "New changes are not saved yet."
                    }, modifier = Modifier.fillMaxWidth().focusRequester(focus), label = { Text("Your note") }, placeholder = { Text("What made today a little better?") },
                        minLines = 3, maxLines = 6, isError = error != null,
                        supportingText = { Text(error ?: "${draft.length} / 400 characters") },
                        keyboardOptions = KeyboardOptions(imeAction = ImeAction.Done), keyboardActions = KeyboardActions(onDone = { save() }))
                    Button(onClick = save) { Text("Save local draft") }
                }
            }
        }
        StatusText(status)
    }
}
