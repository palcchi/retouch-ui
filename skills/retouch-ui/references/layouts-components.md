# Layouts and components

## Contents

- [Choose a composition](#choose-a-composition)
- [Make responsive behavior real](#make-responsive-behavior-real)
- [Define component contracts](#define-component-contracts)
- [Complete custom selection](#complete-custom-selection)
- [Build forms and data views](#build-forms-and-data-views)
- [Choose navigation and overlays](#choose-navigation-and-overlays)
- [Avoid structural drift](#avoid-structural-drift)

## Choose a composition

| Product task | Starting layout | Preserve at narrow widths |
|---|---|---|
| Repeated operational work | App shell with sidebar and primary workspace | Current destination, task heading, primary action |
| Reading and storytelling | Editorial column with clear section rhythm | Reading order and comfortable line length |
| Browse then inspect | Master/detail panes | Selection, return position, filters |
| Configure an account | Grouped settings with contextual save | Labels, descriptions, save feedback |
| Evaluate a product | Media/content split with purchase details | Price/context, options, action |
| Frequent mobile destinations | Compact top region and bottom navigation | Current state and safe tap targets |

Use a grid to express the layout rather than absolute positioning. Keep DOM order aligned with reading and keyboard order.

```css
.workspace {
  display: grid;
  grid-template-columns: 15rem minmax(0, 1fr);
  min-height: 100dvh;
}
.workspace-main { min-width: 0; }
@media (max-width: 48rem) {
  .workspace { grid-template-columns: 1fr; }
  .desktop-navigation { display: none; }
}
```

The mobile navigation replacement still needs a way to reach every relevant destination. Hiding the sidebar without an alternative is an incomplete implementation.

## Make responsive behavior real

Change composition when content no longer fits, rather than targeting device brands. Prefer flexible widths and bounded maximums. Let secondary actions wrap deliberately. Avoid concealing overflow globally to mask layout defects.

Use container queries when a component must react to its allocated space independently of the viewport:

```css
.preview-container { container-type: inline-size; }
.product { display: grid; gap: 1.5rem; }
@container (min-width: 42rem) {
  .product { grid-template-columns: minmax(0, 1fr) minmax(16rem, .8fr); }
}
```

A device-width preview should constrain a real viewport or container. Scaling a large screenshot or applying `transform: scale()` to a desktop layout does not demonstrate responsive behavior.

Use `minmax(0, 1fr)` and `min-width: 0` where flexible children contain long text. Permit meaningful wrapping; reserve truncation for constrained secondary content with an available full value.

For horizontally scrollable data tables, retain semantic table markup and label the scroll region when necessary. Do not turn every cell into a disconnected card if cross-row comparison is the user's primary task.

## Define component contracts

Specify a component's purpose, semantics, values, states, events, and focus behavior. Reuse the contract instead of merely repeating its visual CSS.

| Component | Essential behavior |
|---|---|
| Button | Act on Enter/Space; expose loading/disabled states; avoid duplicate action |
| Link | Navigate to a real destination; preserve browser navigation affordances |
| Text field | Visible label, helpful constraint, error relationship, preserved value |
| Checkbox | Independent boolean choice; label clickable with the control |
| Radio group | One choice from a set; group label and native keyboard behavior |
| Switch | Immediate setting; expose checked state and stable label |
| Tabs | One displayed panel; keyboard selection and matching tab/panel relationships |
| Disclosure | Expand/collapse related content; expose expanded state |
| Dialog/sheet | Meaningful title, initial focus, modality, Escape, focus restoration |
| Toast/status | Announce result without stealing focus; avoid vanishing essential instructions |

Prefer native controls and existing accessible primitives. A styled checkbox can retain its native input. A settings switch can remain a checkbox with appropriate labeling; its look does not require a custom keyboard implementation.

## Complete custom selection

Choose a native select for ordinary value selection. Use a custom select when meaningful option detail, a search task, or a required interaction justifies the extra contract. Keep any native form value synchronized and retain an operable fallback if enhancement fails. Do not treat an action menu as a value selector.

For a select-only combobox:

- Keep committed value and explored option separate. Expose the name, value, expanded state, controlled listbox, selected option, and active descendant. Keep DOM focus on the combobox while navigating options; keep the active option visible without scrolling the entire page.
- Implement Arrow keys and Home/End, Enter/Space to open or commit, Escape to cancel, and Tab to commit and continue ordinary navigation when following that pattern. Match the documented pattern consistently. Do not accidentally trap Tab or close an outer inspector when Escape only dismissed the popup.
- Provide bounded typeahead, including repeated-letter cycling. For an editable combobox, preserve ordinary text editing and use its input for search. Define what Escape and leaving the field do to an uncommitted query.
- Expose unavailable choices with disabled semantics and skip them during selection. Provide a readable no-results or unavailable-list state and a recovery path; preserve the committed value when the list temporarily becomes empty.
- Make one tap select an available option. Outside dismissal must not commit a merely highlighted choice. Return focus after an explicit close without stealing focus from a separately chosen outside control.
- Use the popover top layer where suitable, with a positioned fallback. Measure the visible viewport and offsets when available; bound popup height, scroll its choices, and reposition only while open. A bottom panel can improve touch reachability without changing the task or pretending to be a modal.
- Preserve browser zoom and readable mobile input sizing. Remove listeners, pending typeahead, and popup positioning work on teardown.

Test selection, cancellation, disabled choices, no results, keyboard exit, first touch, short viewports, zoom, and fallback behavior. A DOM test does not establish VoiceOver or TalkBack behavior. Follow the [APG select-only example](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/), [editable combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/), and [Popover API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API) for the chosen mechanism.

## Build forms and data views

Keep labels persistent. A placeholder can provide an example but should not replace the label. Put helper text and validation near the relevant field.

```html
<div class="field">
  <label for="project-name">Project name</label>
  <input id="project-name" name="project-name"
         autocomplete="off" required maxlength="80"
         aria-describedby="project-help project-error">
  <p id="project-help">Use a name your team will recognize.</p>
  <p id="project-error" hidden></p>
</div>
```

When validation fails, set `aria-invalid="true"`, show a specific correction, and preserve the user's input. Remove or set false when the error is resolved. Do not announce every keystroke as an error before the user has had a chance to complete the field.

For sortable tables, put the action inside the column header and update `aria-sort` on the sorted header. Preserve sorting through detail navigation if that context matters. Show empty filtered results separately from a dataset that has never contained records.

For a command palette or search dialog, make the result list and activation work. Avoid using a complex combobox pattern unless its behavior is fully implemented. A labeled search input and ordinary result links can be a simpler accessible choice.

## Choose navigation and overlays

Use tabs for switching peer content in one context, links for navigation, disclosure for supplementary detail, a popover for a short contextual task, and a modal only when the task requires focused attention.

Keep tooltips available on focus and the first intentional touch. A focus event followed by a click must not open and immediately hide the explanation. Give contextual editing a defined commit/cancel boundary; reopening after Escape should agree with the committed value.

Use a sheet for narrow-screen contextual work when it improves reachability, but preserve the same semantics as the equivalent dialog. A bottom-aligned rectangle alone is not a complete sheet pattern.

```js
const dialog = document.querySelector('#rename-dialog');
let opener;
function openRename(event) {
  opener = event.currentTarget;
  dialog.showModal();
  dialog.querySelector('input').focus();
}
dialog.addEventListener('close', () => {
  if (opener?.isConnected) opener.focus();
});
```

Choose initial focus according to the content. For a long explanatory dialog, a focusable heading can be more appropriate than a field. For irreversible actions, consider the least destructive action. Handle an opener that disappears by moving focus to the next logical location.

Follow the [WAI-ARIA APG modal pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) and the relevant [APG component pattern](https://www.w3.org/WAI/ARIA/apg/patterns/) for detailed semantics and keyboard behavior.

## Avoid structural drift

Check long strings, translated labels, missing media, dense rows, and different content counts. Avoid baking layout into sample copy. Keep visual order, DOM order, and task sequence consistent. Use a small shared component vocabulary and deliberately document any exception.
