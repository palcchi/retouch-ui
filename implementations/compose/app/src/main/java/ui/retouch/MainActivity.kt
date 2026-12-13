// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
package ui.retouch

import android.content.ActivityNotFoundException
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import ui.retouch.demos.*

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent { RetouchShowcase() }
    }
}
@Composable fun RetouchShowcase() {
    var theme by rememberSaveable { mutableStateOf(ThemeChoice.SYSTEM) }
    var reduceOverride by rememberSaveable { mutableStateOf(false) }
    val systemDark = isSystemInDarkTheme()
    val dark = when (theme) { ThemeChoice.SYSTEM -> systemDark; ThemeChoice.DARK -> true; ThemeChoice.LIGHT -> false }
    val reduced = rememberSystemReducedMotion() || reduceOverride
    MaterialTheme(colorScheme = if (dark) darkColorScheme() else lightColorScheme()) {
        val context = LocalContext.current
        Surface(Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.background) {
            Box(Modifier.fillMaxSize().safeDrawingPadding().imePadding(), contentAlignment = Alignment.TopCenter) {
                Column(Modifier.widthIn(max = 760.dp).fillMaxWidth().verticalScroll(rememberScrollState()).padding(20.dp), verticalArrangement = Arrangement.spacedBy(24.dp)) {
                    Text("Small details. Native feeling.", style = MaterialTheme.typography.headlineLarge, modifier = Modifier.semantics { heading() })
                    Text("Four Jetpack Compose examples. Try a control, then make it your own.")
                    ThemeSystemDemo(theme, { theme = it }, reduceOverride, { reduceOverride = it })
                    StudyLayoutDemo(reduced)
                    CustomSelectDemo(reduced)
                    StudyMorphDemo(reduced)
                    TextButton(onClick = {
                        try { context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://palcchi.github.io/retouch-ui/"))) }
                        catch (_: ActivityNotFoundException) { Toast.makeText(context, "Visit https://palcchi.github.io/retouch-ui/ in your browser.", Toast.LENGTH_LONG).show() }
                    }) { Text("Built with Retouch UI") }
                }
            }
        }
    }
}
