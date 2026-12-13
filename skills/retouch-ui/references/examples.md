# Interactive examples and adaptation recipes

## Contents

- [Use the gallery](#use-the-gallery)
- [Foundations](#foundations)
- [Layouts](#layouts)
- [Components](#components)
- [Motion](#motion)
- [States](#states)
- [Flows](#flows)
- [Accessibility](#accessibility)
- [Quality](#quality)
- [Adapt a pattern to a real product](#adapt-a-pattern-to-a-real-product)
- [Author another example](#author-another-example)

## Use the gallery

Open [Retouch UI](https://palcchi.github.io/retouch-ui/), [all examples](https://palcchi.github.io/retouch-ui/#/explore), [tokens](https://palcchi.github.io/retouch-ui/#/tokens), [guide](https://palcchi.github.io/retouch-ui/#/guide), or [skill](https://palcchi.github.io/retouch-ui/#/skill). Inspect the current implementation and its documented limitations before adapting it.

Each example has a real preview, controls, usage guidance, actions to try, and source. Treat the examples as reusable mechanisms and quality references. Adapt names, density, data, navigation, persistence, and visual identity to the host product.

The 44 sample IDs below form the initial catalog. Example routes use `#/example/{id}`; categories use `#/category/{category}`. Source modules live under `src/demos/` in [palcchi/retouch-ui](https://github.com/palcchi/retouch-ui).

## Foundations

| Example | Study | Adaptation decision |
|---|---|---|
| [semantic-colors](https://palcchi.github.io/retouch-ui/#/example/semantic-colors) | Change semantic roles across multiple controls | Map to existing token names; verify actual color pairs |
| [type-scale](https://palcchi.github.io/retouch-ui/#/example/type-scale) | Heading/body/label hierarchy | Choose density and readable line length from content |
| [spacing-grid](https://palcchi.github.io/retouch-ui/#/example/spacing-grid) | Consistent spacing and density | Keep related items closer than unrelated groups |
| [surface-hierarchy](https://palcchi.github.io/retouch-ui/#/example/surface-hierarchy) | Border, elevation, and layer choices | Add separation only where relationships need it |
| [icon-language](https://palcchi.github.io/retouch-ui/#/example/icon-language) | Icon size, label, and target relationship | Keep unfamiliar actions visibly labeled |
| [theme-system](https://palcchi.github.io/retouch-ui/#/example/theme-system) | Light/dark/system preference | Persist valid preference and tolerate storage failure |

## Layouts

| Example | Study | Adaptation decision |
|---|---|---|
| [dashboard-shell](https://palcchi.github.io/retouch-ui/#/example/dashboard-shell) | Navigation and workspace hierarchy | Preserve access when sidebar collapses |
| [editorial-layout](https://palcchi.github.io/retouch-ui/#/example/editorial-layout) | Reading rhythm and restrained composition | Let real text determine width and spacing |
| [master-detail](https://palcchi.github.io/retouch-ui/#/example/master-detail) | Selection and contextual details | Preserve selection and return position on mobile |
| [settings-layout](https://palcchi.github.io/retouch-ui/#/example/settings-layout) | Grouping and progressive disclosure | Decide immediate versus explicit save consistently |
| [product-layout](https://palcchi.github.io/retouch-ui/#/example/product-layout) | Product information and action hierarchy | Keep options, price, and action understandable together |
| [mobile-navigation](https://palcchi.github.io/retouch-ui/#/example/mobile-navigation) | Reachable destinations and retained state | Fit safe areas and prevent content obstruction |

## Components

| Example | Study | Adaptation decision |
|---|---|---|
| [button-family](https://palcchi.github.io/retouch-ui/#/example/button-family) | Primary/secondary and pending/disabled behavior | Match appearance to action priority |
| [form-fields](https://palcchi.github.io/retouch-ui/#/example/form-fields) | Labels, helpers, and validation | Preserve values and connect errors to fields |
| [selection-controls](https://palcchi.github.io/retouch-ui/#/example/selection-controls) | Checkbox, radio, switch, and choice semantics | Choose based on the decision, not preferred appearance |
| [tabs-segments](https://palcchi.github.io/retouch-ui/#/example/tabs-segments) | Peer panels and active state | Distinguish tab navigation from ordinary toggle buttons |
| [disclosure](https://palcchi.github.io/retouch-ui/#/example/disclosure) | Optional detail and expanded state | Keep the primary task visible without expansion |
| [dialog-sheet](https://palcchi.github.io/retouch-ui/#/example/dialog-sheet) | Focused tasks, dismissal, and focus return | Use modality only when the task needs it |
| [data-table](https://palcchi.github.io/retouch-ui/#/example/data-table) | Sorting/filtering and aligned information | Preserve semantic tables for comparison |
| [command-search](https://palcchi.github.io/retouch-ui/#/example/command-search) | Find and activate a real result | Use a simple result structure unless richer semantics are needed |

## Motion

| Example | Study | Adaptation decision |
|---|---|---|
| [easing-lab](https://palcchi.github.io/retouch-ui/#/example/easing-lab) | Timing and acceleration profiles | Choose duration from purpose and distance |
| [spring-lab](https://palcchi.github.io/retouch-ui/#/example/spring-lab) | Physical stiffness, damping, and mass | Preserve velocity when retargeting an active spring |
| [shared-element](https://palcchi.github.io/retouch-ui/#/example/shared-element) | Object identity across states | Use stable keys/names and an instant fallback |
| [shape-morph](https://palcchi.github.io/retouch-ui/#/example/shape-morph) | Compatible shape transformation | Keep geometry compatible and label the mechanism accurately |
| [stagger-reveal](https://palcchi.github.io/retouch-ui/#/example/stagger-reveal) | Short sequential entrance | Bound total delay and leave content usable |
| [micro-feedback](https://palcchi.github.io/retouch-ui/#/example/micro-feedback) | Small action confirmation | Reflect a real result and expose selected state |
| [drag-reorder](https://palcchi.github.io/retouch-ui/#/example/drag-reorder) | Direct manipulation and alternatives | Provide pointer buttons and keyboard operation |
| [page-transition](https://palcchi.github.io/retouch-ui/#/example/page-transition) | Relationship between views | Preserve URL, history, focus, and reduced-motion behavior |

## States

| Example | Study | Adaptation decision |
|---|---|---|
| [async-states](https://palcchi.github.io/retouch-ui/#/example/async-states) | Loading/success/empty/error in one path | Connect states to real requests in production |
| [validation-recovery](https://palcchi.github.io/retouch-ui/#/example/validation-recovery) | Correction without lost input | Give a specific next step and appropriate focus |
| [optimistic-undo](https://palcchi.github.io/retouch-ui/#/example/optimistic-undo) | Immediate local action and restoration | Add rollback/reconciliation for server persistence |
| [search-states](https://palcchi.github.io/retouch-ui/#/example/search-states) | Initial, results, and no-results states | Preserve the query and provide clear/reset actions |
| [offline-retry](https://palcchi.github.io/retouch-ui/#/example/offline-retry) | Recover from a simulated connection failure | Keep local work and distinguish actual backend reachability |

## Flows

| Example | Study | Adaptation decision |
|---|---|---|
| [onboarding-flow](https://palcchi.github.io/retouch-ui/#/example/onboarding-flow) | Steps, Back, validation, and completion | Ask only for information needed at that point |
| [checkout-flow](https://palcchi.github.io/retouch-ui/#/example/checkout-flow) | Review, edit, and confirmation | Treat payment/account integration as separate production work |
| [search-detail-flow](https://palcchi.github.io/retouch-ui/#/example/search-detail-flow) | Open detail and return with context | Preserve filters, selection, and meaningful navigation |
| [wallet-customizer](https://palcchi.github.io/retouch-ui/#/example/wallet-customizer) | Flat Moneta cards, saved gradients, and local stickers | Validate uploads/storage and scope background-removal claims |

## Accessibility

| Example | Study | Adaptation decision |
|---|---|---|
| [keyboard-focus](https://palcchi.github.io/retouch-ui/#/example/keyboard-focus) | Focus visibility and keyboard sequence | Keep DOM order aligned with task order |
| [contrast-lab](https://palcchi.github.io/retouch-ui/#/example/contrast-lab) | Foreground/background contrast | Check real rendered combinations and state changes |
| [target-size-lab](https://palcchi.github.io/retouch-ui/#/example/target-size-lab) | Hit area and spacing | Distinguish comfortable 44px guidance from WCAG AA minimum |
| [reduced-motion](https://palcchi.github.io/retouch-ui/#/example/reduced-motion) | Motion alternatives | Preserve functionality and feedback without travel/zoom |

## Quality

| Example | Study | Adaptation decision |
|---|---|---|
| [responsive-lab](https://palcchi.github.io/retouch-ui/#/example/responsive-lab) | Actual layout changes at constrained widths | Test content and input behavior, not a scaled screenshot |
| [performance-lab](https://palcchi.github.io/retouch-ui/#/example/performance-lab) | Animation workload and measurement boundaries | Separate demonstration, lab evidence, and field metrics |
| [visual-qa](https://palcchi.github.io/retouch-ui/#/example/visual-qa) | Consistent review and recorded checks | Mark untested items honestly; preserve evidence |

## Adapt a pattern to a real product

For “make this dashboard clean and modern,” start with the existing screen and identify task hierarchy. Use `dashboard-shell`, `spacing-grid`, `type-scale`, and `data-table` as references. Keep actual product routes and data. Add complete request states from `async-states` and verify focus/contrast rather than applying decorative polish alone.

For “add a smooth card-to-detail interaction,” first implement the detail navigation with correct Back and focus behavior. Then use `shared-element` and `reduced-motion`. Keep the task correct without the animation API and test repeated opening/closing.

For “make the form feel better,” use `form-fields`, `validation-recovery`, and `offline-retry`. Fix labels, grouping, submission feedback, value preservation, and recovery. Add press/confirmation feedback only after those mechanics work.

For “build a Moneta-style wallet,” combine `wallet-customizer`, `spring-lab`, and `target-size-lab`. Keep the optional wallet visual identity local. Treat file validation, persistent card IDs, storage failures, and non-drag controls as part of the feature.

## Author another example

Follow the repository's current `DEVELOPMENT.md`. Export the named category array from the corresponding module. Provide a unique kebab-case ID and these fields:

```js
{
  id: 'descriptive-example',
  category: 'components',
  title: 'A clear title',
  summary: 'Satu kalimat tentang manfaat interaksi.',
  tags: ['relevant', 'terms'],
  html: '<button type="button" id="action">Try it</button>',
  css: '#action { min-height: 44px; }',
  setup: function () {
    // Keep this function self-contained: the gallery serializes it.
    document.querySelector('#action').addEventListener('click', () => {
      document.querySelector('#action').textContent = 'Done';
    });
  },
  usage: 'Jelaskan kapan pola ini membantu pengguna.',
  steps: ['Tekan Try it.', 'Periksa hasil dan ulangi melalui reset preview.'],
  accessibility: ['Native button mendukung keyboard.'],
  performance: ['Tidak ada pekerjaan berulang saat idle.'],
  principles: [{ title: 'Clear result', body: 'Aksi mengubah state yang terlihat.' }],
  sources: ['https://www.w3.org/WAI/ARIA/apg/patterns/button/'],
}
```

Use trusted author-owned HTML only. Insert user text with `textContent`. Keep setup independent of module closures and imported variables. Match the code panel to the runnable source. Make the example usable at narrow widths and with reduced motion. Do not invent backend success, audit results, or measurements.
