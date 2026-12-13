# Accessibility in working interfaces

## Contents

- [Apply requirements accurately](#apply-requirements-accurately)
- [Use semantics and accessible names](#use-semantics-and-accessible-names)
- [Implement keyboard and focus](#implement-keyboard-and-focus)
- [Make feedback understandable](#make-feedback-understandable)
- [Support touch, zoom, and motion preferences](#support-touch-zoom-and-motion-preferences)
- [Verify behavior directly](#verify-behavior-directly)

## Apply requirements accurately

Treat WCAG criteria as testable requirements with defined scope and exceptions. Avoid claiming an entire application is conformant because an automated scan reports no issues.

| Concern | Requirement or project guideline |
|---|---|
| Normal text contrast | WCAG AA generally requires at least 4.5:1 |
| Qualifying large text | WCAG AA generally requires at least 3:1 |
| Essential control/state visuals | Check non-text contrast, generally 3:1 against adjacent colors |
| Pointer target minimum | WCAG 2.2 AA uses 24 × 24 CSS px with defined exceptions |
| Comfortable touch targets | Use 44 × 44 px as a project guideline where practical |
| Focus visibility | Keep the focus indicator clear and the focused component visible |
| Narrow reflow | Check vertical content at a width equivalent to 320 CSS px, with applicable exceptions |

Sources: [WCAG Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/), [Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast), [Target Size Minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum), [Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow).

Measure the actual rendered color pair. Account for transparency, gradients, images, and state-dependent backgrounds. Do not round a failing ratio upward. Color alone should not communicate selected, invalid, warning, or success states.

## Use semantics and accessible names

Use a button for an action, an anchor with a real destination for navigation, labeled inputs for data entry, and headings for document structure. Set the document language accurately. Keep a skip link where repeated navigation is substantial.

Give icon-only controls a clear name:

```html
<button type="button" aria-label="Close settings">
  <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
    <path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" />
  </svg>
</button>
```

Prefer visible text for unfamiliar or consequential actions. Keep the accessible name consistent with the visible label so speech-control users can refer to what they see. Use `alt=""` for decorative images, and descriptive alternatives when the image contributes meaning.

Do not add redundant ARIA to native controls. Do not remove semantics with a generic clickable `div` merely to simplify styling. Verify unique IDs and valid `aria-labelledby`, `aria-describedby`, and `aria-controls` relationships.

## Implement keyboard and focus

Maintain a logical DOM order. Use `tabindex="0"` only for genuinely focusable custom interaction and `-1` for programmatic focus targets. Avoid positive tabindex values.

Show a visible focus treatment that survives both themes and clipping boundaries:

```css
:where(button, a, input, select, textarea, summary):focus-visible {
  outline: 3px solid var(--color-focus);
  outline-offset: 3px;
}
html { scroll-padding-top: 5rem; }
[id] { scroll-margin-top: 5rem; }
```

Choose offsets that reflect the actual sticky header. Do not use `outline: none` without an equally clear replacement. Check focus inside overflow containers.

For modal dialogs, move focus inside, keep its tab sequence contained, support dismissal, and restore focus to an appropriate location. Ensure background content is inert. Prefer native `dialog.showModal()` or an established accessible dialog component. Follow [WAI-ARIA APG Dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

For tabs, expose the active tab and associated panel. Use a roving tabindex, appropriate arrow keys, and selection behavior consistent with automatic or manual activation. Automatic activation is suitable only when panels can appear without disruptive delay. Follow [WAI-ARIA APG Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/).

After deleting a row or closing a view whose opener no longer exists, move focus to the next logical item or section. Do not let focus fall silently onto the document body.

## Make feedback understandable

Associate errors with their field and identify the problem in text. Prefer a specific correction such as “Enter a project name” rather than “Invalid.” For many errors, provide a summary that links to fields while retaining inline messages. Preserve all valid input. Reference: [Error Identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification).

Announce a short result without moving focus when the current task continues:

```html
<p id="save-status" role="status" aria-live="polite"></p>
```

```js
function reportSave(message) {
  document.querySelector('#save-status').textContent = message;
}
```

Create the live region before updating it. Keep announcements concise and avoid announcing every animation frame or keystroke. Reserve urgent interruption for genuinely urgent information. Keep essential instructions visible rather than placing them only in a rapidly disappearing toast. Reference: [Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages).

Expose toggle state with the correct property: `checked` for native checkboxes, `aria-pressed` for toggle buttons, `aria-expanded` for disclosures. Keep the label stable when state is already expressed separately.

## Support touch, zoom, and motion preferences

Provide space around small controls and meaningful hit areas. Account for mobile safe areas when a fixed bottom navigation exists. Avoid hover-only instructions and content.

Offer click/tap alternatives for dragging and swipe-only actions, plus keyboard operation. A reorder list can use Move up/Move down controls; a slider can include a numeric field. Reference: [Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements).

Check 200% text resizing and narrow reflow. Keep browser zoom available. Avoid fixed heights that clip text or validation. Keep two-dimensional scrolling limited to content that genuinely needs it, such as a data table or diagram.

Honor reduced motion in CSS and JavaScript. Preserve state and feedback when motion is removed. See [MDN prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion).

## Verify behavior directly

Complete the primary task using Tab, Shift+Tab, Enter, Space, Escape, and relevant arrows. Inspect the accessibility tree and test a representative screen-reader path when possible. Check touch alternatives, dark mode, zoom, reduced motion, and high-contrast/forced-color settings when relevant.

Use automated scans and `scripts/audit_source.py` to locate review candidates. Neither replaces manual behavior tests. Record the scope and method of checks and distinguish verified behavior from untested assumptions.


## Native platform target sizes and rendering

Use the platform’s units and control conventions when moving beyond the web. The web-oriented 44 × 44 CSS px recommendation in this skill is a project comfort target, separate from WCAG’s criterion and exceptions. For Apple interfaces use appropriate native controls and at least 44 × 44 pt interactive regions where applicable. Material/Android guidance uses 48 × 48 dp; Flutter guidance uses 48 × 48 logical pixels. Do not assume CSS pixels, points, density-independent pixels, and device pixels are interchangeable.

Prefer the existing native control’s accessible target and retain adequate separation. Recheck large text, system font scaling, semantics, focus, switch/keyboard access, and safe-area/keyboard insets with the appropriate simulator or device. Browser-only checks cannot establish native accessibility.

Primary references: [Apple accessibility guidance](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Android accessible touch targets](https://support.google.com/accessibility/android/answer/7101858), and [Flutter accessibility](https://docs.flutter.dev/ui/accessibility-and-internationalization/accessibility).
