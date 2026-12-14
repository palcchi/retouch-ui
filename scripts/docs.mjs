import {mkdir, readdir, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {demos, libraryDemos} from '../src/catalog.js';
import {categories} from '../src/icons.js';
import {handbookTopics} from '../src/handbook-data.js';
import {playgroundLessons, widgetLessons} from '../src/playground-learning.js';
import {courseLessons, courseInfo} from '../src/course-data.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const flag = process.argv.indexOf('--skill-root');
if (flag >= 0 && !process.argv[flag + 1]) {
  throw new Error('--skill-root requires a directory');
}
const skillRoot = flag >= 0
  ? path.resolve(process.argv[flag + 1])
  : path.join(root, 'skills/retouch-ui');
const live = 'https://palcchi.github.io/retouch-ui/';
const patternStudies = demos.filter(demo => demo.category === 'studies');
const appStudies = demos.filter(demo => demo.category === 'apps');
const libraryAppCount = libraryDemos.filter(demo => demo.category === 'apps').length;
const appVersionCount = appStudies.reduce((total, demo) => total + (demo.variants?.length || 0), 0);
const referenceRoot = path.join(skillRoot, 'references');
const ticks = String.fromCharCode(96).repeat(3);
const tableEscape = value => String(value).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const demoURL = demo => live + (['studies', 'apps'].includes(demo.category)
  ? '#/playground?sample=' + demo.id
  : '#/example/' + demo.id);
const link = demo => '[' + demo.title + '](' + demoURL(demo) + ')';
const catalog = categories.map(category => {
  const examples = libraryDemos.filter(demo => demo.category === category.id);
  return '### ' + category.title + ' — ' + examples.length + '\n\n'
    + examples.map(demo => '- ' + link(demo) + ' — ' + demo.summary).join('\n');
}).join('\n\n');
const catalogContents = categories.map(category => '- [' + category.title + ']('
  + '#' + (category.title + ' — ' + libraryDemos.filter(demo => demo.category === category.id).length)
    .toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-')
  + ')').join('\n');
const topicMap = handbookTopics.map(topic => '| ' + topic.id + ' | ['
  + tableEscape(topic.title) + '](' + live + '#/handbook?topic=' + topic.id + ') | '
  + topic.demos.map(id => '[' + id + '](' + live + '#/example/' + id + ')').join(', ')
  + ' | ' + tableEscape(topic.coverage) + ' |').join('\n');
const lessonMap = playgroundLessons.map((lesson, index) => '| ' + (index + 1)
  + ' | ' + tableEscape(lesson.titleShort || lesson.title)
  + ' | ' + tableEscape(lesson.message) + ' |').join('\n');
const courseMap = courseLessons.map(lesson => '| ' + lesson.number + ' | [' + tableEscape(lesson.title)
  + '](' + live + '#/learn/' + lesson.id + ') | ' + tableEscape(lesson.summary) + ' |').join('\n');
const variantMap = appStudies.map(demo => '| ' + link(demo) + ' | '
  + (demo.variants || []).map(variant => '**' + tableEscape(variant.label) + '**'
    + (variant.description ? ': ' + tableEscape(variant.description) : '')).join('<br>')
  + ' |').join('\n');
const exportContract = 'Full HTML exports include the markup, styles, setup, shared runtime, and licensed Geist font. '
  + 'Native study and app-widget exports also embed the Phosphor symbol sprite with its MIT notice. '
  + 'The retained app widgets link their image and audio media from the published Retouch UI library and require network access for those media. '
  + 'For an offline derivative, vendor or embed its required media, adjust URLs, and retain the required notices. '
  + 'Original Retouch UI material is provided under the custom Retouch UI Attribution License 1.0. '
  + 'Keep its copyright and full license notice; public products include one readable linked Built with Retouch UI credit. '
  + 'Third-party terms continue to apply separately.';

await mkdir(referenceRoot, {recursive: true});
await writeFile(path.join(referenceRoot, 'examples.md'), [
  '# Working examples',
  '',
  'Open the [Playground](' + live + '#/playground) to try ' + libraryAppCount
    + ' app widgets or switch to [UI studies](' + live + '#/playground?collection=studies) for '
    + patternStudies.length + ' focused mechanisms and Pip’s optional ' + playgroundLessons.length + '-lesson tour. '
    + 'The [catalogue](' + live + '#/explore) contains ' + libraryDemos.length
    + ' examples across ' + categories.length + ' categories, including '
    + libraryAppCount + ' app widgets with switchable compositions. '
    + 'Versions belong to their existing examples; they do not inflate the example count. Existing example and handbook links remain available.',
  '',
  'Use each pattern directly. Playground Inspect actions or non-control card space open a shared view over the blurred board. Across the full Library, each title or Inspect link opens its live iframe in place inside the same dialog, preserving the browsing context. '
    + 'A floating navbar switches Preview, Get component, and Design guide. Preview keeps the live study itself as the active object; the guide explains anatomy, principles, adaptation, accessibility, performance, and scope. '
    + 'Pip is an original CSS/HTML circle with capsule eyes, subtle blinks, bounded gaze, and brief reactions. Its collapsed avatar can optionally follow a desktop mouse, then docks for reading, touch, editing, zoom, and reduced motion. '
    + 'Floating chat bubbles provide contextual guidance, while the optional lesson explains one observed interaction at a time.',
  '',
  'Choose one relevant example first. Adapt it to the product’s existing tokens and content. '
    + 'Keep one coherent interaction in a focused stage, combine compatible patterns when they clarify the task, '
    + 'and preserve keyboard, touch, interruption, and reduced-motion behavior. '
    + 'Use the experiential-library recipe only when the brief calls for this kind of playground; preserve other successful library layouts.',
  '',
  'The Playground and Library support light and dark themes across the shell, studies, previews, and floating help. '
    + 'Mobile editable fields use at least 16 CSS px, and the page preserves user pinch zoom. '
    + 'The floating controls use visualViewport as a progressive enhancement for a reduced visible area during text entry; '
    + 'keep a usable CSS fallback, separate zoom from keyboard heuristics, and verify real-device behavior before claiming it. '
    + 'See DEVELOPMENT.md and the optional experiential recipe for theme, focus, and viewport checks.',
  '',
  '## Contents',
  '',
  catalogContents,
  '- [Pattern-study scope](#pattern-study-scope)',
  '- [App-widget versions](#app-widget-versions)',
  '- [App-widget scope](#app-widget-scope)',
  '- [Source and asset contract](#source-and-asset-contract)',
  '',
  catalog,
  '',
  '## Pattern-study scope',
  '',
  'The studies demonstrate morphing, physical springs, typography, layout, feedback, progress, glass, dock interaction, stacked cards, and semantic tokens. '
    + 'The morph draft is retained in the mounted instance; feedback and tool selection use browser-local storage. '
    + 'The progress ring advances through explicit local steps and does not claim to measure an upload or server job. '
    + 'Pip and the study geometry are original HTML/CSS/SVG; utility icons use licensed Phosphor symbols. Keep preview summaries concise and place detailed adaptation and scope guidance in the design guide.',
  '',
  'Refine compact studies around one focal object, a usable control area, and feedback tied to actual state. '
    + 'The type specimen, spring ruler, progress steps, selected-tool preview, and named token roles make their mechanisms easier to inspect. '
    + 'Keep the small board view useful as well as the expanded view; fit labels, controls, focus, and recovery before adding detail.',
  '',
  '## App-widget versions',
  '',
  'Each app widget offers named compositions for the same task and state. Switch versions without resetting its timer, playback, selection, or draft. '
    + 'The variants change the arrangement or focal visualization, and keep the working controls available in the preview and standalone example.',
  '',
  '| Widget | Versions |',
  '|---|---|',
  variantMap,
  '',
  '## App-widget scope',
  '',
  'The Playground and Library feature ' + libraryAppCount + ' app widgets. '
    + 'The focus countdown measures elapsed time and the music player plays a real licensed sample clip. '
    + 'Weather and flight details are fixed sample data. Connection and meeting controls update local interface state without changing the device network, starting a call, or accessing a microphone or camera. '
    + 'Activity and charging progress are labeled simulations. Tasks, calendar records, profiles, and notes are local examples with explicit save boundaries. '
    + 'Do not infer provider, account, sensor, or hardware integration from a convincing preview.',
  '',
  '## Source and asset contract',
  '',
  'Examples contain independent HTML, CSS, and a serialized setup function. Setup cannot close over module variables. '
    + 'Native studies and app widgets accept a scoped root, abort signal, and announcement callback, return cleanup, and also initialize without arguments in standalone documents. '
    + 'Keep preview and export behavior aligned. Include the actual runtime helpers in standalone code. '
    + 'Use the repository’s DEVELOPMENT.md for the complete authoring contract.',
  '',
  exportContract,
  '',
  'Consult the [asset credits](' + live + 'docs/asset-credits.md) and [asset manifest]('
    + live + 'assets/playground/manifest.json) for original publishers, source URLs, licenses, and modifications to the retained public assets. '
    + 'Pip does not use the retained legacy Robot image. '
    + 'Use [Experiential library](experiential-library.md) for the optional board, shared view, and lesson contract. '
    + 'A font embedded in an export must retain its accompanying license.',
  '',
].join('\n'));

await writeFile(path.join(referenceRoot, 'handbook.md'), '# UI/UX handbook map\n\n'
  + 'Use this map to connect a design task to the relevant samples. The 43-topic source handbook is a broad taxonomy. '
  + 'A working example demonstrates a concept; the coverage column identifies what still requires a platform, provider, asset, or deeper product-specific implementation. '
  + 'Do not claim that every subtechnique or every named design system is fully implemented.\n\n'
  + '| Chapter | Topic | Examples | Coverage boundary |\n|---|---|---|---|\n' + topicMap + '\n');

await mkdir(path.join(root, 'docs'), {recursive: true});
await writeFile(path.join(root, 'docs/handbook-coverage.md'), '# Handbook coverage\n\n'
  + 'All 43 chapters are indexed in the [interactive handbook](' + live + '#/handbook). '
  + 'This table states the sample coverage and remaining integration boundaries.\n\n'
  + '| Chapter | Topic | Examples | Coverage boundary |\n|---|---|---|---|\n' + topicMap + '\n');

const referenceCount = (await readdir(referenceRoot)).filter(name => name.endsWith('.md')).length;
const readme = [
  '# Retouch UI',
  '',
  '**Learn UI visually. Try the patterns. Understand the decisions.**',
  '',
  'An original Playground with ' + patternStudies.length + ' interactive UI studies, '
    + libraryAppCount + ' app widgets, '
    + playgroundLessons.length + ' optional lessons with Pip, and ' + libraryDemos.length + ' catalog examples across '
    + categories.length + ' categories. Try a mechanism, inspect its source, and understand the design choice behind it.',
  '',
  '**[Learn with Pip](' + live + '#/learn) · [Open the Playground](' + live + '#/playground) · [Explore the library](' + live
    + '#/explore) · [43-topic handbook](' + live + '#/handbook) · [The skill](' + live + '#/skill)**',
  '',
  '## What is new',
  '',
  '- **[UI Foundations with Pip](' + live + '#/learn):** eight visual lessons and a final project, each with a guided exercise and a transfer challenge. Tap Pip for Hint, Example, or Task; short instructions keep the preview central while full explanations remain available. Edit real specimens with visual controls and check explicit criteria. The shell stays monochrome, with blue Pip and restrained blue accents.',
  '- **[Supported stacks](' + live + '#/implementations):** a short guide to applying the skill in existing web or native projects. The packaged starter source still lives in the repository.',
  '- **[Easy agent installation](docs/installation.md):** install the portable skill with the Skills CLI, or download the complete folder. It adapts to the host agent and existing framework.',
  '',
  '- The same inspection experience now covers foundations, layouts, components, motion, states, flows, accessibility, practice, and quality. Each Library iframe expands in place inside its existing native dialog, preserving its draft, selection, timer, and browsing context. Floating **Preview**, **Get component**, and **Design guide** controls keep the specimen central.',
  '- The new **Custom dropdown, complete** example includes keyboard exploration, typeahead, disabled choices, an unavailable-team state, cancellation, and a touch-friendly popup that follows the visible viewport. The searchable combobox and contextual menus also complete their keyboard, touch, and recovery paths.',
  '- **Refractive glass**, the Glass study, and the visual-language lab now use a real SVG displacement map over a bounded authored scene. Clear/Frosted/Solid or independent material controls expose the mechanism. Foreground controls stay crisp, with an intentional blur/tint or solid fallback.',
  '- Pip can optionally follow a desktop mouse while its bubble is minimized. The avatar settles beside the pointer and pauses near its control. Touch, tablet-sized views, keyboard navigation, editing, zoom, reading, and reduced motion keep help at a stable dock. The Follow cursor preference remains under your control.',
  '- Foundations and layouts gain readable controls and real state: typography presets, surface boundaries, dashboard destinations, and settings Save/Revert. Workspace refinements preserve keyframe focus, canceled canvas moves, native browser zoom, and recovery context.',
  '- Compact examples preserve real form submission, filtering, selection, reset, and feedback controls. Complex examples receive enough height; mobile text remains readable and pinch zoom stays available. Canceled drags restore their state and do not consume the next keyboard action.',
  '- The ' + appStudies.length + ' app widgets retain ' + appVersionCount + ' named, switchable compositions. Versions share one state, working controls, and lifecycle. UI studies retains ' + patternStudies.length + ' focused mechanisms and the optional ' + playgroundLessons.length + '-lesson Pip tour.',
  '- Light and dark themes cover the shell, studies, app-widget versions, floating navigation, and help. The code and design guide describe the actual mechanism, accessibility contract, and simulation boundaries.',
  '- Reuse now has explicit original-material terms: Retouch UI Attribution License 1.0. Public products retain one readable linked credit; packages and skills keep a documentation credit and the license. Third-party licenses remain separate.',
  '- The catalogue contains ' + libraryDemos.length + ' examples across ' + categories.length + ' categories. The handbook, bookmarks, and direct links still open all ' + demos.length + ' standalone examples.',
  '',
  '## Learn without writing code',
  '',
  '**' + courseInfo.title + '** contains ' + (courseLessons.length - 1) + ' focused lessons and one final project. '
    + 'Each exercise opens a focused page. Pip introduces its case, goal, and menus through a short, skippable guide, then gives one concise cue as the learner selects, edits, and tests. The Guide button replays the introduction. '
    + 'An optional example, graduated hints, and feedback against the exercise criteria remain available. '
    + 'The guided exercise unlocks its fresh challenge only after a verified Check. Completion never advances automatically.',
  '',
  '| Lesson | Focus | Practice |',
  '|---|---|---|',
  courseMap,
  '',
  'In Edit design, tap a component in the preview or choose its name, then drag its visible sliders and watch the live result. Categorical styles use visual choices; optional Quick choices offer starting values. '
    + 'Drag preview sections or use their move arrows. Switch to Try it to test the actual form. No code editor or setup is required. '
    + 'A failed Check gives one next adjustment with Show me; the full criterion list stays available.',
  '',
  'The **Ask Pip** avatar opens **Hint**, **Example**, and **Task** shortcuts. Choose Hint for the next authored cue, Example to toggle the comparison, or Task to open the full brief. '
    + 'Tapping the avatar alone opens the choices without using a hint or running a test. A contextual **Show me**, **Try it**, **Phone**, or **Check** action leads to the relevant controls, preview, or review. '
    + 'Short instructions and hints are authored separately from their complete explanations; open **Why?** for the reasoning or **Task details** for the case, goal, and criteria. **Settings** starts closed. '
    + 'Pip reacts to deliberate interactions, settled changes, and completed trials; live tips can be paused. Guide state stays separate from exercise progress and never earns a pass.',
  '',
  'The preview and tools stay inside one viewport: a side panel on desktop and a bottom panel on phones. The **Edit**, **Pip**, and **Check** controls open the relevant tools. '
    + 'Distinct neutral tones separate the phone’s preview canvas, tool panel, and bottom navigation, with blue retained as the accent. Hide the panel for more preview space or expand it for longer controls. '
    + 'Opening help or switching panels keeps the same learner preview mounted. Before and Pip’s example use separate preview instances, preserving the live form and design. '
    + 'Undo and Reset exercise are reversible within the mounted exercise. Drafts, checks, hints, and optional reflections are stored in this browser; blocked storage falls back to the open session. '
    + 'The responsive, recovery, and motion lessons require actual preview interactions, not only property values. '
    + 'The reservation is a local practice simulation. These deterministic checks evaluate authored constraints, not beauty or universal accessibility. '
    + 'Read the [course contract](docs/course.md) for scope and state boundaries.',
  '',
  '## Start in the Playground',
  '',
  'Start with **App widgets**, or switch to **UI studies**. Operate a widget directly. Use its **Look inside** action, or click non-control card space, '
    + 'to open the shared view. Preview keeps the same live object; Get component shows the runnable HTML and offers copy and download; Design guide explains anatomy, principles, application, accessibility, performance, and a small challenge. '
    + 'The floating navigation stays separate from the active content. Close to return to the board with the study state and context preserved.',
  '',
  'The Playground’s separate **Learn with Pip** tour introduces its UI studies collection. This nine-step orientation remains available alongside the visual course:',
  '',
  '| Step | Focus | Action |',
  '|---|---|---|',
  lessonMap,
  '',
  'The lesson waits for the matching result and unlocks Next without advancing automatically. '
    + 'Skipping preserves the board; replaying the lesson does not silently reset a study. '
    + 'Read the [Playground design brief](docs/playground-design.md) for the shared-view, lesson, and acceptance contracts.',
  '',
  '[Open the Glass design guide](' + live + '#/playground?sample=study-glass&tab=guide) '
    + 'for a direct link into a pattern study.',
  '',
  '## App widgets and versions',
  '',
  'Use the [App widgets collection](' + live + '#/playground?collection=apps) to compare complete compact interfaces. '
    + 'Each version has a named choice; switching presentation preserves the current task state. '
    + 'The ' + appVersionCount + ' compositions belong to the same ' + appStudies.length + ' examples and are included in their reusable code.',
  '',
  '| Widget | Versions |',
  '|---|---|',
  variantMap,
  '',
  'Pip’s floating help explains the selected widget and reacts to meaningful results. Minimize the bubble when you want more room, and reopen it when needed. On a suitable desktop mouse viewport, the minimized avatar can follow the cursor; turn Follow cursor off in its bubble for a stationary companion. '
    + 'This is authored local guidance, without a chat service, microphone, or remote assistant. Essential instructions and controls remain available with reduced motion.',
  '',
  '## Themes and mobile editing',
  '',
  'Use the header theme control or the shared-view theme button to switch between light and dark. Both themes apply to the board, shared view, floating navigation, '
    + 'Pip’s coach, and every study and app-widget version while preserving the current draft, selection, and interaction state.',
  '',
  'Mobile Playground text inputs use at least 16 CSS px to reduce unwanted focus zoom. User pinch zoom stays available. '
    + 'Where supported, visualViewport helps floating controls adapt to the visible area during text entry; CSS remains the fallback. '
    + 'Read [DEVELOPMENT.md](DEVELOPMENT.md) for the theme and viewport contract, and the '
    + '[design brief](docs/playground-design.md#qa-acceptance) for keyboard, zoom, contrast, and reduced-motion checks. '
    + 'Responsive previews and simulated viewport tests do not establish real iOS or Android keyboard behavior.',
  '',
  '## Explore the library',
  '',
  'The [Library](' + live + '#/explore) provides directly interactive specimens for every category, including '
    + libraryAppCount + ' app widgets with their version controls. Established example detail pages remain available. '
    + 'Click or drag inside a specimen. Open its title or **Inspect** for a modal Preview, Get component, and Design guide over the blurred catalogue. The same iframe stays attached to its original parent while the existing dialog enters the top layer. Closing returns to the catalogue context; tab changes do not add extra history entries. '
    + 'Adjust the preview width, animation speed, or reduced-motion preference, and save useful examples locally. Restart is the explicit action that reloads an example.',
  '',
  '[Open the whole-site responsive preview](' + live + 'preview.html) to inspect the actual site at 320, 390, 768, 1024, 1200, and 1440 CSS pixels. '
    + 'This changes an iframe viewport rather than scaling a screenshot.',
  '',
  catalog,
  '',
  '## License and credit',
  '',
  'Original project code, components, examples, documentation, skill files, and artwork released with this project use the **[Retouch UI Attribution License 1.0](LICENSE)**. '
    + 'It permits commercial and noncommercial reuse, modification, distribution, sublicensing, and sale subject to its notice and attribution conditions. '
    + 'This is a custom license; it is not MIT and is not represented as OSI-approved.',
  '',
  'Retain the copyright and complete license with distributed copies or substantial portions. A public product incorporating copied or adapted original material includes '
    + 'one readable **[Built with Retouch UI](' + live + ')** credit in a reachable footer, About, or Credits location. '
    + 'Libraries, packages, templates, and redistributed skills carry the linked credit in README or user documentation. '
    + 'No logo, per-component badge, or replacement of your product branding is required.',
  '',
  'Read [ATTRIBUTION.md](ATTRIBUTION.md) for HTML and Markdown snippets and [NOTICE](NOTICE) for portable wording. '
    + 'Third-party material retains its separate [licenses and notices](licenses/). These terms do not revoke an earlier grant under another license, '
    + 'claim ownership of general techniques or independent work, or imply endorsement.',
  '',
  '## Reuse the code and assets',
  '',
  exportContract,
  '',
  'Use [DEVELOPMENT.md](DEVELOPMENT.md) for the iframe example contract, native study lifecycle, lesson schema, and shared-view behavior. '
    + 'The [asset credits](docs/asset-credits.md) retain the provenance of Microsoft Fluent Emoji, Phosphor Icons, the Simon Joseph photograph, '
    + 'and the Samplelib melody used by existing examples. Pip is original CSS/HTML, separate from the retained legacy Robot image. '
    + 'Source snippets and full HTML begin from the initial example state.',
  '',
  '## Use the skill',
  '',
  'Use Node.js 22.20 or later and run this from your project. The Skills CLI asks which supported coding agent to install for:',
  '',
  ticks + 'bash',
  'npx skills add palcchi/retouch-ui --skill retouch-ui',
  ticks,
  '',
  'For a specific agent add `-a codex`, `-a claude-code`, `-a cursor`, or `-a opencode`. Project scope is the default; add `-g` for global scope. See [installation and update instructions](docs/installation.md). This uses the independently maintained [Skills CLI](https://github.com/vercel-labs/skills), not a separately published Retouch UI npm package.',
  '',
  'The complete package is in [skills/retouch-ui](skills/retouch-ui) and the [skill ZIP](' + live + 'downloads/retouch-ui-skill.zip). For manual installation, keep its references, assets, scripts, license, and notice together in the host agent’s supported directory.',
  '',
  '> Use $retouch-ui to build this interface. Use my existing stack, clean modern typography, neutral surfaces, and the accent color in the brief. Use an aligned bento where the content benefits. Complete the interaction states and verify mobile, keyboard, and reduced-motion behavior.',
  '',
  'The skill includes a workflow, ' + referenceCount
    + ' references, semantic starter tokens, cancellable spring/WAAPI utilities, and a focused source-review helper. '
    + 'Its experiential-library recipe is optional; the brief determines whether to use a pattern board, app fragments, a mascot, glass, or a shared view. '
    + 'The source helper does not render the page or certify accessibility.',
  '',
  'When the Retouch UI skill materially contributes to a project, its workflow adds one acknowledgement to the project README or existing Credits documentation. '
    + 'This guidance is separate from the license on actual copied or adapted material: using general ideas does not place independently authored output under the Retouch UI license. '
    + 'Preserve the host product identity and reuse an existing equivalent acknowledgement.',
  '',
  'The compact-component procedure connects visual refinement to the focal object, control area, state feedback, and actual display budget. '
    + 'It also checks nested-icon clicks, preserves live interaction state, and compares compact and expanded layouts. '
    + 'The optional recipe explains meaningful versions and floating coaching that preserves focus, respects dismissal, and stays clear of the task. '
    + 'These are reusable design decisions; they do not impose this Playground’s layout or identity on another product.',
  '',
  '## Run locally',
  '',
  'Node.js 22.20 or later is required. The gallery shell and original catalog are vanilla modules. Framework previews include their compiled framework runtimes. Root npm workspaces install the five web starters and the DOM test dependency; native projects keep their own platform dependency families.',
  '',
  ticks + 'bash',
  'npm ci',
  'npm run check',
  'npm test',
  'npm run build',
  'node scripts/serve.mjs --dist --port 4173',
  ticks,
  '',
  'Open http://localhost:4173/retouch-ui/. The build checks and compiles all five web targets and creates complete source archives. Use npm run dev for shell source editing after a build; implementation previews resolve from dist/. '
    + 'Standalone exports are generated by the build and available with --dist; retained app-widget exports use linked public media as described above.',
  '',
  '## Structure',
  '',
  ticks + 'text',
  'LICENSE / NOTICE / ATTRIBUTION.md   Original-material terms and reusable credit wording',
  'src/attribution.js                 Exact license and credit text for code exports',
  'src/app.js                         Main navigation, routes, preferences, library pages',
  'src/course.js                      Visual course, comparison, checks, hints, learner workflow',
  'src/course-data.js                 Authored lesson briefs and measurable criteria',
  'src/course-state.js                Versioned drafts, evidence, attempts, guarded local progress',
  'src/course-exercise.js             Direct selection, Edit/Try modes, working reservation specimen',
  'src/course-controls.js             Contextual sliders, live values, visual styles and quick choices',
  'src/course-mobile.js               Focused desktop/phone workspace, panels and viewport lifecycle',
  'src/course-guide.js                Case orientation, menu tour, focus and separate seen state',
  'src/course-coaching.js             Full and compact stage briefs, hints, evidence-based guidance',
  'src/course-pip.js                  Ask Pip shortcuts, contextual actions, optional explanations',
  'src/playground.js                  Pattern/app collections, native shared view, floating guidance',
  'src/library-inspector.js           In-place iframe dialog, source, guide, history integration',
  'src/ui-select.js                   Progressively enhanced shell selection controls',
  'src/playground-follow.js           Optional mouse following and stable docking',
  'src/playground-companion.js         Contextual chat bubbles, tip controls, modal placement',
  'src/playground-mascot.js            Pip expressions, gaze, bounded reactions, cleanup',
  'src/playground-viewport.js         Progressive visual viewport and keyboard geometry',
  'src/playground-learning.js         ' + playgroundLessons.length + ' lessons and ' + Object.keys(widgetLessons).length + ' widget guides',
  'src/demos/interaction-studies.js    ' + patternStudies.length + ' native UI-pattern studies',
  'src/demos/app-widgets.js            ' + appStudies.length + ' app examples and ' + appVersionCount + ' compositions',
  'src/playground-assets.js           Retained public asset URLs and icon helpers',
  'src/content.js                     English guidelines, token and skill pages',
  'src/handbook-data.js                43-topic map with coverage boundaries',
  'src/runtime.js                     Shared demo runtime and standalone exporter',
  'src/demos/                         Focused library examples',
  'assets/playground/                 Retained public media and asset manifest',
  'docs/                              Playground brief, asset credits, handbook coverage',
  'implementations/                   Four patterns in nine real platform projects',
  'docs/installation.md               CLI, manual, update, and starter instructions',
  'llms.txt                           Machine-readable entry points and scope',
  'skills/retouch-ui/                  Portable agent skill, references, assets, and audit helper',
  'scripts/                           Check, build, documentation, local server',
  'tests/                             Behavior, export, language, coverage regressions',
  'licenses/                          Font and public asset licenses/notices',
  '.github/workflows/                 GitHub Pages checks and publishing',
  ticks,
  '',
  'See [handbook coverage](docs/handbook-coverage.md) for the unchanged chapter map. '
    + 'Run npm run docs to regenerate this README, handbook coverage, and project skill references from source.',
  '',
  '## Publishing',
  '',
  'GitHub Pages uses the GitHub Actions workflow. Pushes to main check the source, run tests, build dist/, and publish the artifact. '
    + 'Local module imports are versioned by the source fingerprint so a refreshed entry point does not combine new and stale modules. '
    + 'Relative assets and hash routes work below /retouch-ui/.',
  '',
  '## Scope',
  '',
  `- The cross-stack collection contains 4 concepts in 9 targets (36 implementations). It does not imply that all ${demos.length} vanilla examples have been ported to every framework.`,
  '- Native source, JavaScript bundling, SDK compilation, simulator execution, and physical-device QA are separate validation levels. Read each implementation manifest and VALIDATION.md where present for the actual evidence.',
  '',
  '- The pattern studies demonstrate working UI mechanisms. The morph draft lasts in the mounted instance; feedback and tool selection use browser-local storage; progress advances by explicit input. These states do not imply server jobs or account synchronization.',
  '- The retained Music example plays a real licensed clip and Focus measures elapsed time. Playback errors, pause, completion, and reset have explicit UI states.',
  '- The retained Wi-Fi and meeting controls are local demonstrations. They do not change device networking, start a call, or access a microphone or camera. Weather and flight details are fixed sample data; activity and charging progress are labeled simulations.',
  '- Retained tasks, calendar completion, profiles, and notes demonstrate local state. A save message must describe the actual storage outcome; these examples do not establish hardware/provider integration.',
  '- Forms, onboarding, checkout, recovery, research datasets, and collaboration specimens use local example data. They do not create real accounts, charge payments, or modify remote permissions.',
  '- Preferences and supported draft/card customizations are local to the browser. Storage failures have explicit feedback.',
  '- The Moneta example supports three flat cards and one sticker per card, validated PNG/JPG uploads, and simple color-key background removal. It does not segment arbitrary photographic backgrounds.',
  '- A contrast pair calculator is not a complete accessibility audit. A local frame interval measurement is not a field Core Web Vitals score. A checklist records the review actually performed.',
  '- Native haptics, voice/stylus hardware, multi-window features, provider collaboration, Lottie/Rive assets, and other platform integrations are identified in the handbook rather than presented as implemented services.',
  '- Visual-language presets are illustrative directions applied to one control group. They are not official replicas of entire design systems.',
  '- Refractive glass displaces a known decorative SVG scene. It does not sample arbitrary HTML behind a surface or claim platform-identical Apple Liquid Glass. Unsupported enhancement retains a usable material and controls.',
  '',
  '## Credits and references',
  '',
  'Pip and the pattern-study geometry are original HTML/CSS/SVG; utility icons use licensed Phosphor symbols. Geist is embedded under the SIL Open Font License; '
    + '[the complete license](licenses/Geist.txt) also accompanies standalone exports. '
    + 'The [public asset inventory](docs/asset-credits.md) records original publishers, authors, exact sources, modifications, and required notices for retained assets and utility icons. '
    + 'Brand marks and source names identify example tools or provenance and do not imply affiliation.',
  '',
  'Reference material includes [Magic UI’s focused composition](https://magicui.design/docs/components/bento-grid), '
    + '[Motion’s layout guidance](https://motion.dev/docs/react-layout-animations), '
    + '[Driver.js tour examples](https://driverjs.com/docs/basic-usage), and '
    + '[Intro.js tour examples](https://introjs.com/docs/tour/examples/hello-world). These are references, not installed dependencies or replicas of the Playground.',
  '',
  '- [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/)',
  '- [WAI-ARIA patterns](https://www.w3.org/WAI/ARIA/apg/patterns/)',
  '- [MDN reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)',
  '- [MDN VisualViewport](https://developer.mozilla.org/en-US/docs/Web/API/VisualViewport)',
  '- [APG select-only combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/)',
  '- [MDN SVG displacement](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feDisplacementMap)',
  '- [Apple material guidance](https://developer.apple.com/design/human-interface-guidelines/materials)',
  '- [MDN viewport and user zoom](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport)',
  '- [Focus not obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)',
  '- [Animation performance](https://web.dev/articles/animations-guide)',
  '- [Geist](https://vercel.com/font)',
  '',
].join('\n');
await writeFile(path.join(root, 'README.md'), readme);
console.log('Generated documentation for ' + demos.length + ' examples, ' + categories.length
  + ' categories, ' + patternStudies.length + ' pattern studies, ' + appStudies.length
  + ' app widgets in ' + appVersionCount + ' compositions, ' + playgroundLessons.length + ' lessons, and '
  + handbookTopics.length + ' handbook topics. Skill references: ' + skillRoot);
