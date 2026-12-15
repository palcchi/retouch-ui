import test from 'node:test';
import assert from 'node:assert/strict';
import { Script } from 'node:vm';
import { access, readFile } from 'node:fs/promises';
import { demos, byId, sourceModules } from '../src/catalog.js';
import { buildDemoDocument } from '../src/runtime.js';
import { playgroundAssetRoot,resolveDemoAssets } from '../src/playground-assets.js';
import { renderGuide, renderSkill, renderTokens } from '../src/content.js';

// These are artifact checks, not a browser, visual, or WCAG conformance audit.
// They catch broken routes, missing explanation, and unusable standalone exports.
const categories = new Set([
  'foundations', 'layouts', 'components', 'motion',
  'states', 'flows', 'accessibility', 'quality', 'practice', 'apps', 'studies',
]);
const attrValues = (html, name) => [...html.matchAll(new RegExp(`(?:^|\\s)${name}\\s*=\\s*["']([^"']+)["']`, 'g'))].map(match => match[1]);
const scriptBodies = html => [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi)].map(match => match[1]);

test('the catalog provides unique, routable examples in every advertised area', async () => {
  assert.ok(demos.length > 0, 'The gallery must not be empty.');
  const ids = demos.map(demo => demo.id);
  assert.equal(new Set(ids).size, ids.length, 'Duplicate IDs would overwrite routes and saved items.');
  assert.equal(byId.size, ids.length, 'The route lookup must include every example.');
  for (const demo of demos) {
    assert.match(demo.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `${demo.id}: ID must be safe in hashes and filenames.`);
    assert.ok(categories.has(demo.category), `${demo.id}: Unknown category ${demo.category}.`);
    assert.equal(byId.get(demo.id), demo, `${demo.id}: Route lookup points at the wrong example.`);
  }
  for (const category of categories) {
    assert.ok(demos.some(demo => demo.category === category), `${category}: Advertised section has no examples.`);
    assert.ok(sourceModules[category], `${category}: Missing source-code link mapping.`);
    await access(new URL(`../src/demos/${sourceModules[category]}.js`, import.meta.url));
  }
});

test('each example teaches its purpose, actions, constraints, and primary references', () => {
  for (const demo of demos) {
    const message = part => `${demo.id}: ${part}`;
    for (const field of ['title', 'summary', 'usage', 'html', 'css']) {
      assert.equal(typeof demo[field], 'string', message(`${field} must be text.`));
      assert.ok(demo[field].trim().length > 0, message(`${field} is empty.`));
    }
    assert.ok(demo.usage.trim().length >= 40, message('Explain when the example is useful.'));
    for (const [field, minimum] of [['tags', 1], ['steps', 2], ['accessibility', 1], ['performance', 1]]) {
      assert.ok(Array.isArray(demo[field]) && demo[field].length >= minimum, message(`${field} must contain usable guidance.`));
      demo[field].forEach(value => assert.ok(typeof value === 'string' && value.trim(), message(`${field} has an empty entry.`)));
    }
    assert.ok(Array.isArray(demo.principles) && demo.principles.length > 0, message('Explain at least one design decision.'));
    demo.principles.forEach(principle => {
      assert.ok(principle.title?.trim() && principle.body?.trim(), message('A design principle needs a title and explanation.'));
    });
    const prose = [demo.title, demo.summary, demo.usage, ...demo.steps, ...demo.accessibility, ...demo.performance].join('\n');
    assert.doesNotMatch(prose, /\b(?:TODO|TBD|lorem ipsum)\b/i, message('Unfinished placeholder copy is visible to the user.'));
    assert.ok(Array.isArray(demo.sources) && demo.sources.length > 0, message('Provide a technical reference.'));
    demo.sources.forEach(source => {
      const url = new URL(source);
      assert.equal(url.protocol, 'https:', message('Reference links must use HTTPS.'));
      assert.ok(url.hostname && !url.username && !url.password, message('Reference links cannot contain credentials.'));
    });
  }
});

test('related examples and guide links resolve to real destinations', () => {
  for (const demo of demos) {
    for (const related of demo.related || []) {
      assert.ok(byId.has(related), `${demo.id}: Related example ${related} does not exist.`);
      assert.notEqual(related, demo.id, `${demo.id}: A related link should not point back to itself.`);
    }
  }
  for (const [name, render] of [['guide', renderGuide], ['skill', renderSkill], ['tokens', renderTokens]]) {
    const html = render();
    const ids = new Set(attrValues(html, 'id'));
    for (const href of attrValues(html, 'href')) {
      if (href.startsWith('#/example/')) {
        assert.ok(byId.has(href.slice('#/example/'.length)), `${name}: Broken example link ${href}.`);
      } else if (href.startsWith('#/category/')) {
        assert.ok(categories.has(href.slice('#/category/'.length)), `${name}: Broken category link ${href}.`);
      } else if (href.startsWith('#') && !href.startsWith('#/')) {
        assert.ok(ids.has(href.slice(1)), `${name}: Missing in-page anchor ${href}.`);
      } else if (/^https?:/.test(href)) {
        const url = new URL(href);
        assert.equal(url.protocol, 'https:', `${name}: Non-HTTPS external link ${href}.`);
      }
    }
  }
});

test('each downloaded example includes its actual markup, styles, and executable behavior', () => {
  for (const demo of demos) {
    const html = buildDemoDocument(demo);
    assert.match(html, /^<!doctype html>/i, `${demo.id}: Export is not a complete HTML document.`);
    assert.match(html, /<meta\s+charset="utf-8"/i, `${demo.id}: Unicode copy needs an explicit charset.`);
    assert.match(html, /name="viewport"/, `${demo.id}: Responsive metadata is missing.`);
    assert.ok(html.includes(resolveDemoAssets(demo.html,playgroundAssetRoot())), `${demo.id}: Export must contain the actual preview markup.`);
    assert.ok(html.includes(resolveDemoAssets(demo.css,playgroundAssetRoot())), `${demo.id}: Export must contain the actual preview styles.`);
    assert.equal(typeof demo.setup, 'function', `${demo.id}: Example has no executable setup.`);
    assert.doesNotMatch(html, /<script\b[^>]*\bsrc\s*=/i, `${demo.id}: Standalone exports must not depend on an unbundled script.`);
    assert.doesNotMatch(html, /<link\b[^>]*\brel=["']stylesheet["']/i, `${demo.id}: Standalone exports must include their CSS.`);
    const scripts = scriptBodies(html);
    assert.equal(scripts.length, 1, `${demo.id}: Export script was lost or split by serialization.`);
    assert.doesNotThrow(() => new Script(scripts[0], { filename: `${demo.id}.export.js` }), `${demo.id}: Exported runtime/setup is not valid classic JavaScript.`);
    assert.match(scripts[0], /window\.motionAllowed\s*=/, `${demo.id}: The shared motion runtime is absent.`);
    assert.match(scripts[0], /window\.spring\s*=/, `${demo.id}: The shared spring runtime is absent.`);
  }
});

test('exported labels and ARIA references point to unique IDs', () => {
  for (const demo of demos) {
    // Inspect markup only; scripts and CSS legitimately contain ID-like strings.
    const markup = `<main id="demo-root">${demo.html}</main><div id="demo-announcement"></div>`;
    const ids = attrValues(markup, 'id');
    const uniqueIds = new Set(ids);
    assert.equal(uniqueIds.size, ids.length, `${demo.id}: Duplicate IDs break labels and selectors.`);
    for (const attribute of ['for', 'aria-controls', 'aria-labelledby', 'aria-describedby']) {
      for (const references of attrValues(markup, attribute)) {
        for (const id of references.split(/\s+/)) {
          assert.ok(uniqueIds.has(id), `${demo.id}: ${attribute} refers to absent ID ${id}.`);
        }
      }
    }
  }
});

test('export settings produce the requested theme, motion, speed, and compact mode', () => {
  const html = buildDemoDocument(demos[0], { theme: 'dark', motion: 'reduce', speed: 0.5, compact: true });
  assert.match(html, /data-theme="dark"/);
  assert.match(html, /data-motion="reduce"/);
  assert.match(html, /data-speed="0\.5"/);
  assert.match(html, /data-compact="true"/);
  const defaults = buildDemoDocument(demos[0]);
  assert.match(defaults, /data-theme="light"/);
  assert.match(defaults, /data-motion="system"/);
  assert.match(defaults, /data-compact="false"/);
});

test('the interactive preview permits native form submission and example scripts', async () => {
  // A sandbox can suppress submit events before a form's preventDefault handler
  // runs. Export checks alone miss this host integration failure.
  const appSource = await readFile(new URL('../src/app.js', import.meta.url), 'utf8');
  const liveFrame = [...appSource.matchAll(/<iframe\b[^>]*>/gi)]
    .map(match => match[0])
    .find(markup => /\sdata-demo=/.test(markup));
  assert.ok(liveFrame, 'The live example iframe must be identifiable in the card template.');
  const sandbox = attrValues(liveFrame, 'sandbox')[0];
  if (sandbox !== undefined) {
    const permissions = new Set(sandbox.split(/\s+/));
    assert.ok(permissions.has('allow-scripts'), 'Interactive examples need their event handlers to run.');
    assert.ok(permissions.has('allow-forms'), 'Native form submits must reach the example validation/save handlers.');
  }
});

test('HTML titles and script-close text cannot accidentally break a standalone export', () => {
  const specimen = {
    ...demos[0],
    title: 'A <title> & "quoted" idea',
    html: '<p id="serialization-result">Ready</p>',
    css: 'p { color: inherit; }',
    setup: function () { document.querySelector('#serialization-result').textContent = '</script><script>not a second script</script>'; },
  };
  const html = buildDemoDocument(specimen);
  assert.match(html, /<title>A &lt;title&gt; &amp; &quot;quoted&quot; idea/);
  const scripts = scriptBodies(html);
  assert.equal(scripts.length, 1, 'Literal closing-script text must remain inside the original script.');
  assert.doesNotThrow(() => new Script(scripts[0]), 'Escaping must preserve executable JavaScript.');
});
