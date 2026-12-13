// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
package ui.retouch

import androidx.compose.material3.MaterialTheme
import androidx.compose.ui.test.*
import androidx.compose.ui.test.junit4.createComposeRule
import org.junit.Rule
import org.junit.Test
import ui.retouch.demos.StudyMorphDemo
class ComposerTest {
    @get:Rule val compose = createComposeRule()
    @Test fun collapsingPreservesDraftAndValidationStaysLocal() {
        compose.setContent { MaterialTheme { StudyMorphDemo(reduceMotion = true) } }
        compose.onNodeWithText("Write a note").performClick()
        compose.onNodeWithText("Save local draft").performClick()
        compose.onNodeWithText("Write at least eight characters before saving.").assertExists()
        compose.onNodeWithText("Your note").performTextInput("A useful idea for tomorrow")
        compose.onNodeWithText("Collapse composer").performClick()
        compose.onNodeWithText("Continue your draft").performClick()
        compose.onNodeWithText("A useful idea for tomorrow").assertExists()
    }
}
