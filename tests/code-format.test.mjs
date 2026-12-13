import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM,VirtualConsole} from 'jsdom';
import {demos,byId} from '../src/catalog.js';
import {demoBaseCSS} from '../src/runtime.js';
import {formatHTML,formatCSS} from '../src/code-format.js';

// Ignore indentation beside structural elements only. Inline separator spaces,
// meaningful text, attributes, comments, namespaces, and element order remain
// part of the comparison, using the browser's HTML parser independently.
const structural = /^(ADDRESS|ARTICLE|ASIDE|BLOCKQUOTE|BODY|CAPTION|DD|DETAILS|DIALOG|DIV|DL|DT|FIELDSET|FIGCAPTION|FIGURE|FOOTER|FORM|H[1-6]|HEADER|HGROUP|HR|HTML|LEGEND|LI|MAIN|MENU|NAV|OL|P|SECTION|TABLE|TBODY|TD|TFOOT|TH|THEAD|TR|UL)$/;
function signature(node) {
  if (node.nodeType === 3) {
    if (/^\s*$/.test(node.data) && [node.previousSibling,node.nextSibling].some(sibling => sibling?.nodeType === 1 && structural.test(sibling.tagName))) return null;
    return ['text',node.data];
  }
  if (node.nodeType === 8) return ['comment',node.data];
  const children = [...node.childNodes].map(signature).filter(value => value !== null);
  return node.nodeType === 1 ? [node.namespaceURI,node.tagName,[...node.attributes].map(attribute => [attribute.namespaceURI,attribute.name,attribute.value]),children] : children;
}

test('HTML formatting preserves inline text, quoted values, raw content, and SVG namespaces', () => {
  const fixtures = [
    '<div><span>One</span><span>Two</span> <a href="?a=1&amp;b=2">Three &amp; four</a>.</div>',
    '<p>Hello <strong>there</strong>! <code>&lt;button&gt;</code></p>',
    '<div><input type="text" data-description="A long attribute with > inside the quoted value, including spaces and &amp; entities" value="  Keep these spaces  "><input type=text data-long-name=unquoted-value-that-must-stay-exactly-the-same data-count=3></div>',
    '<div><pre>  line one\n    <code>line two\n</code></pre><textarea>  keep\n  this &amp; that</textarea></div>',
    '<script>const value = "<div>literal markup</div>";</script><style>.a::before{content:"<span>"}</style>',
    '<div><svg viewBox="0 0 100 100" aria-label="An illustration with text that keeps its inline spacing"><text x="10" y="20">A<tspan>B</tspan> C</text><foreignObject><div>HTML inside SVG</div></foreignObject></svg></div>',
    '<section><!-- Keep > and < inside this comment. --><div><span>A</span> <span>B</span></div><p>End</p></section>'
  ];
  for (const source of fixtures) {
    const formatted = formatHTML(source);
    assert.deepEqual(signature(JSDOM.fragment(formatted)),signature(JSDOM.fragment(source)),source);
    assert.equal(formatHTML(formatted),formatted,'Formatting must be stable.');
  }
});

test('all catalog HTML fragments retain their elements, attributes, text, and inline whitespace', () => {
  for (const demo of demos) {
    const formatted = formatHTML(demo.html);
    assert.deepEqual(signature(JSDOM.fragment(formatted)),signature(JSDOM.fragment(demo.html.trim())),demo.id);
    assert.equal(formatHTML(formatted),formatted,demo.id + ': stable formatting');
  }
});

test('the default morph HTML becomes readable without splitting quoted SVG path data', () => {
  const source = byId.get('shape-morph').html;
  const formatted = formatHTML(source);
  assert.ok(formatted.split('\n').length >= 20);
  assert.ok(Math.max(...formatted.split('\n').map(line => line.length)) < source.length / 3);
  for (const [,path] of source.matchAll(/\bd="([^"]*)"/g)) assert.ok(formatted.includes('d="' + path + '"'));
});

test('CSS formatting preserves strings, data URLs, comments, escapes, and custom-property payloads', () => {
  const source = String.raw`.a\:b[data-label="x;{y}"]{content:"a;{b}\" c";background:url("data:image/svg+xml,<svg>{;}</svg>");width:calc(100% - var(--gap, 2px));/* keep ;{} */--tokens:{a:b;c:{d:e}};--empty: }.b{--last: value  }`;
  const formatted = formatCSS(source);
  assert.ok(formatted.includes(String.raw`content:"a;{b}\" c";`));
  assert.ok(formatted.includes('url("data:image/svg+xml,<svg>{;}</svg>")'));
  assert.ok(formatted.includes('/* keep ;{} */--tokens:{a:b;c:{d:e}};'));
  assert.ok(formatted.includes('--empty: ;'));
  assert.ok(formatted.includes('--last: value  ;'));
  assert.equal(formatCSS(formatted),formatted);
});

test('all catalog CSS and shared styles produce identical browser CSS rules after formatting', () => {
  const errors = [];
  const console = new VirtualConsole();
  console.on('jsdomError', error => errors.push(error.message));
  const dom = new JSDOM('',{virtualConsole:console});
  const document = dom.window.document;
  const rules = source => {
    const style = document.createElement('style');style.textContent = source;document.head.append(style);
    assert.ok(style.sheet,'CSS parses into a stylesheet.');
    const parsed = [...style.sheet.cssRules].map(rule => rule.cssText);style.remove();return parsed;
  };
  try {
    const sources = [{id:'shared-base',css:demoBaseCSS.slice(demoBaseCSS.indexOf(':root'))},...demos];
    for (const {id,css} of sources) {
      const formatted = formatCSS(css);
      assert.deepEqual(rules(formatted),rules(css),id);
      assert.equal(formatCSS(formatted),formatted,id + ': stable formatting');
    }
    assert.deepEqual(errors,[]);
  } finally { dom.window.close(); }
});
