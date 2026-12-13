# Retouch UI authoring contract

Static ES-module site, no runtime/build dependency. Source modules live in `src/demos/*.js` and export named arrays: `motionDemos`, `componentDemos`, `layoutDemos`, `stateDemos`, `flowDemos`, `foundationDemos`, `accessibilityDemos`, `qualityDemos`.

Each object: `id` (unique kebab-case), `category` (foundations/layouts/components/motion/states/flows/accessibility/quality/practice), `title` (short English), `summary` (one clear English sentence), `tags` (array), `featured` (optional boolean), `html` (template string), `css` (template string), `setup` (function), `usage` (English paragraph), `steps` (array of exact actions to try), `accessibility` (array of implemented details + remaining limitations), `performance` (array), `principles` (array of {title,body}), `related` (IDs optional), `sources` (official documentation URLs).

Each example runs in its own iframe and is exported as complete standalone HTML. `setup` is serialized with `.toString()`, so it MUST NOT close over module variables or import modules. Available global helpers in that document:
- `$ = (selector) => document.querySelector(selector)`, `$$ = (selector) => [...document.querySelectorAll(selector)]`
- `motionAllowed()` returns false when reduced-motion preference is active.
- `scaledDuration(ms)` accounts for speed and reduced motion.
- `animate(el, keyframes, options)` uses WAAPI and respects reduced motion, returns Animation or null (if no WAAPI); await `?.finished` safely.
- `spring({from=0,to=1,stiffness=260,damping=24,mass=1,onUpdate,onComplete})` actual damped-oscillator RAF animation. Returns cancel function. Motion reduction snaps.
- `announce(text)` writes into a visually hidden polite live region.
- `safeStore.get(key, fallback)`, `safeStore.set(key,value)` JSON localStorage wrapped in try/catch.
- `compact` boolean for small gallery thumbnail.

Built-in CSS variables: --bg, --surface, --surface-2, --ink, --muted, --line, --accent (neutral foreground), --accent-soft, --danger, --radius. Built-in classes: .btn, .btn-primary, .btn-small, .row (flex gap), .stack (grid gap), .panel (border/padding/radius), .muted, .eyebrow, .tag, .sr-only. Basic input/select/textarea/button type styles are included. Use explicit labels, native semantic controls, scope query selectors as needed. Do not implement custom window.alert/prompt. Only author-owned trusted HTML goes in strings; user text uses textContent. No demo network calls or external assets. The shared runtime embeds a licensed Geist font. Layouts responsive from 280px up. No auto-running infinite animation. Illustrations use original CSS/SVG.

Agents must write only assigned files. Root owns shell/runtime/style/build/README and integration. Do not commit or deploy from subagents. Base sources: WCAG 2.2 https://www.w3.org/TR/WCAG22/, WAI APG https://www.w3.org/WAI/ARIA/apg/patterns/, MDN https://developer.mozilla.org/.

## Presentation and language

All authored copy is English, including metadata, controls, helper text, validation, status messages, ARIA labels, and documentation. Put one focused working object on a white or neutral stage. Explain the pattern outside the stage. Gallery iframes are directly interactive; never cover their controls with a navigation overlay. Use a caption link for details and code. In compact mode, keep the primary action visible inside a 300px stage. Combine effects only when they clarify one coherent interaction.

Extra files can export additional arrays, with sourceModule on each example when its source differs from the category module. The handbookTopics export maps every handbook chapter to real examples and states its coverage boundaries. Preserve stable IDs and existing deep links.
