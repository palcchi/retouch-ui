# Design foundations

## Contents

- [Choose appropriate depth and assets](#choose-appropriate-depth-and-assets)
- [Choose a visual direction](#choose-a-visual-direction)
- [Define semantic tokens](#define-semantic-tokens)
- [Set typography and spacing](#set-typography-and-spacing)
- [Use color and surfaces deliberately](#use-color-and-surfaces-deliberately)
- [Demonstrate refractive materials](#demonstrate-refractive-materials)
- [Refine compact components](#refine-compact-components)
- [Design both themes](#design-both-themes)
- [Review an actual screen](#review-an-actual-screen)
- [Component-library presentation](#component-library-presentation)

## Choose a visual direction

Start with the user's task and the information structure. For a dashboard, prioritize comparison and scanning. For an editorial page, prioritize reading sequence and line length. For a mobile wallet, prioritize recognition, reachability, and a clear selected object.

Use modern minimalist/Swiss defaults when no specific direction is supplied:

- Establish a clear grid and common alignment edges.
- Give the primary heading, current task, and main action distinct levels.
- Use negative space to separate meaningful groups.
- Keep ornamental treatments subordinate to content.
- Use a restrained accent; let semantic state colors retain their meaning.

Read an existing design before changing it. If a reference has a compact toolbar, do not inflate it into a large card. If the user asks for exact fidelity, preserve composition, proportions, and density before interpreting style.

## Define semantic tokens

Separate primitive colors from their role in the interface. A component should request `--color-text-muted`, not an arbitrary gray number. This allows themes and accessibility improvements without rewriting every component.

```css
:root {
  --neutral-950: #18181b;
  --neutral-600: #52525b;
  --neutral-900: #18181b;
  --color-bg: #ffffff;
  --color-surface: #fff;
  --color-text: var(--neutral-950);
  --color-text-muted: var(--neutral-600);
  --color-action: var(--neutral-900);
  --color-on-action: #fff;
  --color-focus: #2563eb;
}
.primary-button {
  color: var(--color-on-action);
  background: var(--color-action);
}
```

Keep names compatible with the host codebase. Add separate tokens for danger, warning, success, selected, and disabled states when their behavior is meaningful. Avoid making every component expose a different brand color.

Use the bundled `assets/tokens.css` for a small complete starter: surfaces, text, borders, semantic status, spacing, typography, radii, size, and motion. Treat values as starting decisions to verify in the actual product.

## Set typography and spacing

Choose a readable body size and line height first. A practical starting point is 16 CSS px body text with line-height around 1.5–1.7, then a limited scale for labels, headings, and display text. These are design defaults rather than WCAG mandates.

Use `rem` for text and spacing that should scale with user settings. Let display text respond with a bounded `clamp()`. Avoid relying only on viewport units for font sizing.

```css
.page-title {
  font-size: clamp(2.25rem, 1.5rem + 3vw, 4.5rem);
  line-height: 1.08;
  letter-spacing: -.035em;
  max-width: 18ch;
  text-wrap: balance;
}
.article {
  max-width: 68ch;
  font-size: 1rem;
  line-height: 1.65;
}
.field-group { display: grid; gap: .5rem; }
.section { display: grid; gap: 1.5rem; }
```

Do not spread letter spacing over paragraph text for a fashionable effect. Reserve tabular numerals for aligned measurements, balances, and tables. Use consistent weight and size roles instead of assigning a custom font size to every line.

Build spacing from a limited scale, for example 4, 8, 12, 16, 24, 32, 48, and 64 px. Make related items closer than separate groups. Optical correction is acceptable when documented by the visual result; a spacing scale should support judgment rather than prevent it.

## Use color and surfaces deliberately

Choose a surface treatment according to the relationship:

| Relationship | Useful treatment |
|---|---|
| Ordinary section in a document | Heading, whitespace, optional separator |
| Repeated distinct object | Card or list row |
| Dense comparison | Table with aligned columns |
| Temporary elevated control | Popover, dialog, or sheet with deliberate elevation |
| Selected object | Semantic selected style plus shape/text cue |
| Critical state | Specific text and icon plus semantic color |

Use a border or shadow to explain separation, not automatically both. Avoid stacking multiple shadows, blurs, glows, gradients, and outlines on an ordinary control.

Use icon families with consistent stroke and optical weight. Align to an intentional size scale. Hide purely decorative icons from assistive technology; give icon-only actions an accessible name. Keep visible text for unfamiliar or consequential actions.

Use gradients where they help recognition or communicate the product's identity. A wallet card can use a gradient without making every surface in the site a gradient. Verify text against the least favorable region behind it.

## Choose appropriate depth and assets

Start from the information the audience needs to see. Inspect the same content in two realistic compositions. Preserve selection and keep the interaction available in both modes. Give an editorial cover one strong focal object. Make an index compact enough to compare entries. Put working controls on a stable reading edge.

| Goal | Technique | What to verify |
| --- | --- | --- |
| Read, compare, fill in, or configure | Planar type, alignment, scale, spacing, and color roles | Readable labels, common alignment, a visible primary action, and a useful reflow at the content's minimum width. |
| Recognize the active object in a deck or carousel | Perspective, occlusion, and scale on a few layers | Only the front item takes focus. The gesture has a tap and keyboard path. Changing direction or advancing twice preserves a valid active item. |
| Inspect shape, volume, or an unseen side | A textured mesh and bounded camera orbit | Supply a useful poster and still views. Load or allocate the viewer on intent. Keep a working page when 3D fails. Check drag, scrolling, keyboard controls and a mobile browser. |

Find a strong existing asset before making a substitute. Use the actual display size, theme, crop, and compression to compare options. Look for a readable silhouette, plausible material, and details that survive the crop. Choose imagery that contributes information or establishes the story. Keep a generic decorative render out of the interface if it fails that test. Record creator, source, license, transformations, and redistribution terms, including exports. Distinguish the license of a public file from rights to logos or imported artwork within it.

Take ideas from [Framer's Swipe Cards](https://www.framer.com/marketplace/components/swipe-cards/) for active-card hierarchy, [Substance](https://www.framer.com/marketplace/templates/substance/) for editorial versus index layouts, and [Figma's 3D transforms](https://help.figma.com/hc/en-us/articles/44568893374999-Use-3D-transform-and-perspective-effects-in-Figma-Design) for editable perspective on a plane. For mesh assets, [Poly Haven](https://polyhaven.com/license) publishes its assets under CC0. Review the exact source before reusing it. Use [model-viewer loading examples](https://modelviewer.dev/examples/loading/index.html) to design a poster and an explicit fallback even when the renderer differs.


## Demonstrate refractive materials

Use a material to clarify a functional layer and protect the content hierarchy. If the brief asks for Apple-like glass, study [Apple’s material guidance](https://developer.apple.com/design/human-interface-guidelines/materials) while retaining the product’s identity. Do not imply a web treatment reproduces a native platform material.

Distinguish the mechanisms: blur softens background detail, tint changes foreground separation, and displacement bends pixels. A frosted rectangle alone does not demonstrate refraction. Make the difference observable with a grid, an edge, or a movable shape, then keep text, focus indicators, and actionable controls outside the filtered layer.

For a self-contained optical specimen, use one bounded authored SVG or image scene. Render it normally and through a displacement map clipped by the rounded lens. Keep both views aligned from the same source. An SVG `feImage` map with red/green displacement channels and `feDisplacementMap` can express the lens; generate a small map once and keep the filter static unless a finite user-triggered change is needed. Do not clone arbitrary interactive DOM, duplicate live text, or run a decorative filter loop while idle.

Describe that bounded scope explicitly. It does not sample every HTML element behind the glass. Do not infer support for SVG URLs in `backdrop-filter` from ordinary blur support; verify the exact browser mechanism separately. Preserve a readable tint/blur or solid fallback when the optical enhancement is absent, and respect reduced-transparency and forced-color preferences where supported. Keep a stronger reading plate when the background is unpredictable.

Verify the exported example independently. Include its map, geometry, and setup; keep SVG IDs unique and anchor internal references to the current document when a `<base>` element would redirect them. Inspect actual painted distortion in a browser as well as the filter parameters in tests. Use [MDN feDisplacementMap](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feDisplacementMap), [feImage](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feImage), and [backdrop-filter](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter) for the platform details.

## Refine compact components

Give each widget three clear roles: a focal object, a usable control area, and feedback derived from the current state. Allocate space to those roles before refining decoration. Let the mechanism determine the composition: a spring needs travel, typography needs a readable specimen, a stack needs distinguishable layers, and a composer needs room for its actual fields and errors.

1. Inspect the smallest allocated footprint and the expanded state. Budget for labels, controls, focus rings, and the longest expected result. Recompose or remove secondary detail before shrinking essential text or targets.
2. Establish one strong silhouette and a few shared alignment edges. Keep an outer card only when it explains grouping; avoid repeating a border, shadow, and title at every nested level.
3. Separate the specimen from its controls with spacing and alignment. Keep button weight, icon size, labels, numeric values, and units consistent across related controls. Preserve the product's type scale and brand.
4. Add detail that helps the user understand a real change: a selected glyph, a position marker, a completed step, a selected tool preview, or a named semantic role. Derive related visuals and text from the same state; omit invented metrics and ornamental status badges.
5. Make initial, active, completed, and recovery states feel like the same object. Keep action labels specific, feedback adjacent, repeated use predictable, and motion interruptible.
6. Compare before and after at the same viewport, theme, and interaction state. Verify the normal compact view as carefully as the enlarged presentation. Retain an embellishment only when it improves clarity, recognition, or feedback.

Use these decisions for dashboards, controls, previews, and other compact interfaces without imposing a bento layout or this library's visual identity.

## Design both themes

Define dark surfaces and foregrounds explicitly. Check these pairs independently: body text/background, muted text/surface, action text/action fill, danger text/danger surface, borders/adjacent surfaces, focus ring/background.

Honor system preference until the user makes a choice. Persist only a valid choice and recover from unavailable storage:

```js
const modes = new Set(['system', 'light', 'dark']);
function setTheme(mode) {
  if (!modes.has(mode)) mode = 'system';
  const root = document.documentElement;
  if (mode === 'system') delete root.dataset.theme;
  else root.dataset.theme = mode;
  try { localStorage.setItem('theme', mode); } catch {}
}
try { setTheme(localStorage.getItem('theme') || 'system'); }
catch { setTheme('system'); }
```

Do not use unavailable storage as a reason to fail rendering. Avoid a large flash of the wrong theme by applying a small initial theme selection early, within the project's content-security policy.

## Review an actual screen

Use realistic labels and long content. Compare the most common, empty, loading, and error screen. Ask:

1. Can a first-time user identify the page's purpose and primary action?
2. Do alignment, spacing, and typography make grouping clear without extra containers?
3. Does the primary action remain distinct when several controls appear together?
4. Does muted text remain readable in both themes?
5. Does the layout still work when text is larger or translated?

For measurable accessibility requirements, use [WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/). The typography scale, accent color, spacing values, and stylistic direction above are project conventions, not requirements from that standard.


## Component-library presentation

Use a neutral shell and a loaded, readable typeface. Keep page headings around the scale required by the content; do not make a documentation catalogue look like a large marketing hero. Put a focused, interactive specimen on a white or neutral stage. Keep notes below the stage, code one action away, and optional stylistic effects inside their own demonstrations. Use a caption link instead of an overlay that blocks the component. Make narrow previews demonstrate a useful state instead of clipping a miniature page.

Use English consistently when the brief requests English: visible labels, helper text, validation, status messages, accessible names, sample metadata, and documentation. Preserve proper names and product identities.
