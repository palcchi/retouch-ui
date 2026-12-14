# Working on Retouch UI

Read `DEVELOPMENT.md` and the relevant instructions in `skills/retouch-ui/SKILL.md` before changing the interface. Preserve existing behavior and keep all public UI, accessible names, examples, and authored documentation in English.

The shell and standalone examples use HTML, CSS, and JavaScript. The gallery lists the full original collection from src/catalog.js. Historical studies also retain their direct links and exports. `implementations/` contains four explicit patterns in nine targets; do not claim every vanilla example is ported. Five web starters compile into real previews. Four native starters provide native source and platform instructions. Keep validation status tied to actual evidence.

Use the existing stack in each directory. Native targets must use native controls, not WebViews. Tailwind is the styling layer around React and TypeScript. Keep dependencies pinned and platform version families compatible.

For relevant changes, run `npm run check`, `npm test`, and `npm run build`. The build type-checks and compiles all five web starters, creates source manifests and complete ZIP archives, then exports the site. Native checks use each project’s README and the native validation workflow. Do not equate source checks with device QA.

Keep a live preview’s mounted state when opening its inspector. Preview, Code, Design guide, and downloads must describe the same implementation. Preserve keyboard, touch, focus, zoom, reduced motion, and mobile editing behavior.

The Fieldwork comparison uses the same brief, content, and interactions in both versions. Keep the baseline credible and the comparison labeled as an authored study. Do not invent customer or conversion evidence.

Preserve `LICENSE`, `NOTICE`, `ATTRIBUTION.md`, and separate third-party notices. Apply one clear product credit for copied original material. Preserve the host product’s branding when using the skill elsewhere.

Generate shared documentation with `npm run docs`. Do not publish build caches or dependency directories. Report actual test and deployment outcomes and remaining limitations.
