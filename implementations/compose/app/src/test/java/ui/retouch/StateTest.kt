// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
package ui.retouch

import org.junit.Assert.*
import org.junit.Test
class StateTest {
    @Test fun selectionUsesStableIdsWithoutMutatingPreviousState() {
        val previous = listOf("layout")
        val next = toggleTask(previous, "motion")
        assertEquals(listOf("layout"), previous)
        assertEquals(listOf("layout", "motion"), next)
        assertEquals(listOf("motion"), toggleTask(next, "layout"))
    }
    @Test fun localDraftRequiresMeaningfulText() {
        assertNotNull(draftError("        "))
        assertNotNull(draftError("  short  "))
        assertNull(draftError("  A small useful note.  "))
    }
    @Test fun unavailableWorkspaceCannotBeDefault() {
        assertTrue(workspaceChoices.first { it.id == "studio" }.available)
        assertFalse(workspaceChoices.first { it.id == "archive" }.available)
    }
}
