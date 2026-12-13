import {mkdir, readdir, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {demos} from '../src/catalog.js';
import {categories} from '../src/icons.js';
import {handbookTopics} from '../src/handbook-data.js';
import {playgroundLessons} from '../src/playground-learning.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const flag = process.argv.indexOf('--skill-root');
if (flag >= 0 && !process.argv[flag + 1]) {
  throw new Error('--skill-root requires a directory');
}
const skillRoot = flag >= 0
  ? path.resolve(process.argv[flag + 1])
  : path.join(root, 'skills/retouch-ui');
const live = 'https://palcchi.github.io/retouch-ui/';
const appStudies = demos.filter(demo => demo.category === 'apps');
const referenceRoot = path.join(skillRoot, 'references');
const ticks = String.fromCharCode(96).repeat(3);
const tableEscape = value => String(value).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const demoURL = demo => live + (demo.category === 'apps'
  ? '#/playground?sample=' + demo.id
  : '#/example/' + demo.id);
const link = demo => '[' + demo.title + '](' + demoURL(demo) + ')';
const catalog = categories.map(category => {
  const examples = demos.filter(demo => demo.category === category.id);
  return '### ' + category.title + ' — ' + examples.length + '\n\n'
    + examples.map(demo => '- ' + link(demo) + ' — ' + demo.summary).join('\n');
}).join('\n\n');
const catalogContents = categories.map(category => '- [' + category.title + ']('
  + '#'+(category.title + ' — ' + demos.filter(demo => demo.category === category.id).length)
    .toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-')
  + ')').join('\n');
const topicMap = handbookTopics.map(topic => '| ' + topic.id + ' | ['
  + tableEscape(topic.title) + '](' + live + '#/handbook?topic=' + topic.id + ') | '
  + topic.demos.map(id => '[' + id + '](' + live + '#/example/' + id + ')').join(', ')
  + ' | ' + tableEscape(topic.coverage) + ' |').join('\n');
const lessonMap = playgroundLessons.map((lesson, index) => '| ' + (index + 1)
  + ' | ' + tableEscape(lesson.titleShort || lesson.title)
  + ' | ' + tableEscape(lesson.message) + ' |').join('\n');
const exportContract = 'The full HTML export contains the example markup, styles, setup, '
  + 'shared runtime, and licensed Geist font. App-study downloads also embed the Phosphor icon sprite '
  + 'with its MIT notice; images and audio are linked from the published Retouch UI library and require network access. '
  + 'To make an offline bundle, vendor the credited assets, adjust their URLs, and retain the required notices.';

await mkdir(referenceRoot, {recursive: true});
await writeFile(path.join(referenceRoot, 'examples.md'), [
  '# Working examples',
  '',
  'Open the [guided Playground](' + live + '#/playground) to try ' + appStudies.length
    + ' composed app studies and an optional ' + playgroundLessons.length + '-lesson tour. '
    + 'The full [catalogue](' + live + '#/explore) contains ' + demos.length
    + ' examples across ' + categories.length + ' categories. The Playground is the default entry; existing example and handbook links remain available.',
  '',
  'Use each widget directly. Its dedicated Inspect action, or non-control card space, opens a native inspector with Preview, Code, and Design guide capsule tabs. '
    + 'The guide explains anatomy, principles, adaptation, accessibility, performance, and sample scope. '
    + 'The optional mascot lesson teaches one observed interaction at a time and lets the learner continue or skip.',
  '',
  'Choose one relevant example first. Adapt it to the product’s existing tokens and content. '
    + 'Keep one coherent interaction in a focused stage, combine compatible patterns when they clarify the task, '
    + 'and preserve keyboard, touch, interruption, and reduced-motion behavior. '
    + 'Use the experiential-library recipe only when the brief calls for this kind of playground; preserve other successful library layouts.',
  '',
  '## Contents',
  '',
  catalogContents,
  '- [App-study scope](#app-study-scope)',
  '- [Source and asset contract](#source-and-asset-contract)',
  '',
  catalog,
  '',
  '## App-study scope',
  '',
  'The focus countdown measures elapsed time and the music player plays a real licensed sample clip. '
    + 'Weather and flight details are fixed sample data. Connection and meeting controls update local interface state without changing the device network, starting a call, or accessing a microphone or camera. '
    + 'Activity and charging progress are labeled simulations. Tasks, calendar records, profiles, and notes are local examples with explicit save boundaries. '
    + 'Do not infer provider, account, sensor, or hardware integration from a convincing preview.',
  '',
  '## Source and asset contract',
  '',
  'Examples contain independent HTML, CSS, and a serialized setup function. Setup cannot close over module variables. '
    + 'Native app widgets accept a scoped root, abort signal, and announcement callback, return cleanup, and also initialize without arguments in standalone documents. '
    + 'Keep preview and export behavior aligned. Include the actual runtime helpers in standalone code. '
    + 'Use the repository’s DEVELOPMENT.md for the complete authoring contract.',
  '',
  exportContract,
  '',
  'Consult the [asset credits](' + live + 'docs/asset-credits.md) and [asset manifest]('
    + live + 'assets/playground/manifest.json) for original publishers, source URLs, licenses, and modifications. '
    + 'Use [Experiential library](experiential-library.md) for the optional board, inspector, and lesson contract. '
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
  '**A little space to play.**',
  '',
  'A guided UI/UX Playground with ' + appStudies.length + ' composed app studies, '
    + playgroundLessons.length + ' optional mascot lessons, and ' + demos.length + ' working examples across '
    + categories.length + ' categories. Try an interaction, inspect its source, and understand the design choice behind it.',
  '',
  '**[Open the Playground](' + live + '#/playground) · [Explore the library](' + live
    + '#/explore) · [43-topic handbook](' + live + '#/handbook) · [The skill](' + live + '#/skill)**',
  '',
  '## What changed in 3.0',
  '',
  '- The guided Playground is the default entry, with a responsive board of ' + appStudies.length
    + ' app studies: connection, flight, activity, focus, tasks, meeting, weather, calendar, music, team, charging, and notes.',
  '- Orbit’s optional ' + playgroundLessons.length
    + '-lesson tour explains one interaction at a time. An observed result unlocks Next; learners choose when to continue, skip, resume, or replay.',
  '- A native inspector keeps the working widget alive while the board blurs behind it. Capsule tabs switch between **Preview**, **Code**, and **Design guide**.',
  '- Real audio playback and elapsed countdowns sit alongside clearly labeled local controls, fixed data, and simulations.',
  '- Publicly licensed avatars, a mascot, icons, a photograph, and a sample melody are vendored with [asset credits](docs/asset-credits.md), notices, and a [source manifest](assets/playground/manifest.json).',
  '- The full library now contains ' + demos.length + ' examples across ' + categories.length
    + ' categories. The existing 43-topic handbook, mappings, coverage boundaries, and established deep links are preserved.',
  '- English remains consistent across the interface, examples, feedback, design guides, handbook, and reusable skill.',
  '',
  '## Start in the Playground',
  '',
  'Operate the controls directly. Use a card’s **Look inside** action, or click non-control card space, '
    + 'to open its inspector. Preview holds the same live widget; Code exposes its implementation; Design guide explains its anatomy, principles, application, accessibility, performance, and a small challenge. '
    + 'Close the inspector to return to the board with the widget state and context preserved.',
  '',
  'Choose **Show me around** for Orbit’s optional tour. It follows this sequence:',
  '',
  '| Step | Focus | Action |',
  '|---|---|---|',
  lessonMap,
  '',
  'The lesson waits for the matching result and keeps advancement under your control. Audio starts only after Play. '
    + 'Skipping preserves the board; replaying the lesson does not silently reset your widgets. '
    + 'Read the [Playground design brief](docs/playground-design.md) for the interaction and acceptance contracts.',
  '',
  '[Open Weather’s design guide](' + live + '#/playground?sample=app-weather&tab=guide) '
    + 'for a direct link into a composed study.',
  '',
  '## Explore the full library',
  '',
  'The [Library](' + live + '#/explore) retains directly interactive catalogue specimens and the established example detail pages. '
    + 'Click or drag inside a specimen. Open its title or **View code** for Preview, Code, and Usage & notes. '
    + 'Adjust the iframe width, animation speed, or reduced-motion preference, and save useful examples locally.',
  '',
  '[Open the whole-site responsive preview](' + live + 'preview.html) to inspect the actual site at 320, 390, 768, 1024, 1200, and 1440 CSS pixels. '
    + 'This changes an iframe viewport rather than scaling a screenshot.',
  '',
  catalog,
  '',
  '## Reuse the code and assets',
  '',
  exportContract,
  '',
  'Use [DEVELOPMENT.md](DEVELOPMENT.md) for both the iframe example contract and native app-widget lifecycle. '
    + 'The [asset credits](docs/asset-credits.md) document Microsoft Fluent Emoji, Phosphor Icons, the Simon Joseph photograph, '
    + 'and the Samplelib melody. Source snippets and full HTML begin from the initial example state.',
  '',
  '## Use the skill',
  '',
  'The complete package is in [skills/retouch-ui](skills/retouch-ui). Copy the entire directory into the skill location supported by your agent, including references, assets, and scripts.',
  '',
  '> Use $retouch-ui to build this interface. Preserve the product identity, refine typography and hierarchy, complete loading/empty/error/success states, add motion with a purpose, and verify mobile, keyboard, and reduced-motion behavior.',
  '',
  'The skill includes a workflow, ' + referenceCount
    + ' references, semantic starter tokens, cancellable spring/WAAPI utilities, and a focused source-review helper. '
    + 'Its experiential-library recipe is optional; a bento board, mascot, glass surface, or inspector is applied only when the requested product calls for it. '
    + 'The source helper does not render the page or certify accessibility.',
  '',
  '## Run locally',
  '',
  'Node.js 22 or newer is required for the DOM test suite. The published site has no runtime package dependencies. Install the development-only test dependency before running checks.',
  '',
  ticks + 'bash',
  'npm ci',
  'npm run check',
  'npm test',
  'npm run build',
  'node scripts/serve.mjs --dist --port 4173',
  ticks,
  '',
  'Open http://localhost:4173/retouch-ui/. Use npm run dev for source editing. '
    + 'Standalone exports are generated by the build and available with --dist; app-study exports use linked public assets as described above.',
  '',
  '## Structure',
  '',
  ticks + 'text',
  'src/app.js                 Main navigation, routes, preferences, library pages',
  'src/playground.js          Native board, inspector, state-preserving transitions',
  'src/playground-learning.js ' + playgroundLessons.length + ' lesson steps and ' + appStudies.length + ' widget design guides',
  'src/playground-assets.js   Public asset URLs and Phosphor icon helpers',
  'src/demos/app-widgets.js   ' + appStudies.length + ' composed app studies and scoped lifecycles',
  'src/content.js             English guidelines, token and skill pages',
  'src/handbook-data.js        43-topic map with coverage boundaries',
  'src/runtime.js             Shared demo runtime and standalone exporter',
  'src/demos/                 Focused library examples',
  'assets/playground/         Vendored public media and asset manifest',
  'docs/                      Playground brief, asset credits, handbook coverage',
  'skills/retouch-ui/          Reusable agent skill',
  'scripts/                   Check, build, documentation, local server',
  'tests/                     Behavior, export, language, coverage regressions',
  'licenses/                  Font and public asset licenses/notices',
  '.github/workflows/         GitHub Pages checks and publishing',
  ticks,
  '',
  'See [handbook coverage](docs/handbook-coverage.md) for the complete unchanged chapter map. '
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
  '- Music plays a real licensed clip and Focus measures elapsed time. Playback errors, pause, completion, and reset have explicit UI states.',
  '- Wi-Fi and meeting controls are local demonstrations. They do not change device networking, start a call, or access a microphone or camera. Weather and flight details are fixed sample data; activity and charging progress are labeled simulations.',
  '- Tasks, calendar completion, profiles, and notes demonstrate local state. A save message must describe the actual storage outcome; these studies do not establish account synchronization or hardware/provider integration.',
  '- Forms, onboarding, checkout, recovery, research datasets, and collaboration specimens use local example data. They do not create real accounts, charge payments, or modify remote permissions.',
  '- Preferences and supported draft/card customizations are local to the browser. Storage failures have explicit feedback.',
  '- The Moneta example supports three flat cards and one sticker per card, validated PNG/JPG uploads, and simple color-key background removal. It does not segment arbitrary photographic backgrounds.',
  '- A contrast pair calculator is not a complete accessibility audit. A local frame interval measurement is not a field Core Web Vitals score. A checklist records the review actually performed.',
  '- Native haptics, voice/stylus hardware, multi-window features, provider collaboration, Lottie/Rive assets, and other platform integrations are identified in the handbook rather than presented as implemented services.',
  '- Visual-language presets are illustrative directions applied to one control group. They are not official replicas of entire design systems.',
  '',
  '## Credits and references',
  '',
  'Geist is embedded under the SIL Open Font License; [the complete license](licenses/Geist.txt) also accompanies standalone exports. '
    + 'The [public asset inventory](docs/asset-credits.md) records original publishers, authors, exact sources, modifications, and required notices. '
    + 'Brand marks and source names identify example tools or asset provenance and do not imply affiliation.',
  '',
  'The original interaction implementation draws on [Magic UI’s focused composition](https://magicui.design/docs/components/bento-grid), '
    + '[Motion’s layout guidance](https://motion.dev/docs/react-layout-animations), '
    + '[Driver.js tour examples](https://driverjs.com/docs/basic-usage), and '
    + '[Intro.js tour examples](https://introjs.com/docs/tour/examples/hello-world). These are references, not installed dependencies.',
  '',
  '- [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/)',
  '- [WAI-ARIA patterns](https://www.w3.org/WAI/ARIA/apg/patterns/)',
  '- [MDN reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)',
  '- [Animation performance](https://web.dev/articles/animations-guide)',
  '- [Geist](https://vercel.com/font)',
  '',
].join('\n');
await writeFile(path.join(root, 'README.md'), readme);
console.log('Generated documentation for ' + demos.length + ' examples, ' + categories.length
  + ' categories, ' + appStudies.length + ' app studies, ' + playgroundLessons.length
  + ' lessons, and ' + handbookTopics.length + ' handbook topics. Skill references: ' + skillRoot);
