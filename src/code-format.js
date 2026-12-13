// Display/copy formatting only. The preview and standalone exporter use the
// original source. Preserve source tokens instead of parsing and reserializing
// HTML, which can rewrite attributes, entities, and foreign SVG markup.
const blockTags = new Set('address article aside blockquote body caption dd details dialog div dl dt fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hgroup hr html legend li main menu nav ol p section table tbody td tfoot th thead tr ul'.split(' '));
const voidTags = new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));
const protectedTags = new Set('pre code svg math template p h1 h2 h3 h4 h5 h6 dt dd figcaption legend summary'.split(' '));
const rawTags = new Set('script style textarea title xmp iframe noembed noframes plaintext'.split(' '));
const indent = depth => '  '.repeat(Math.max(0, depth));

function tagEnd(source, start) {
  let quote = '';
  for (let i = start + 1; i < source.length; i++) {
    const char = source[i];
    if (quote) { if (char === quote) quote = ''; }
    else if (char === '"' || char === "'") quote = char;
    else if (char === '>') return i + 1;
  }
  return source.length;
}

// Break long opening tags between attributes, never inside an attribute value.
// Whitespace within tags has no effect on text nodes or inline spacing.
function formatTag(raw, depth) {
  const start = raw.match(/^<[a-zA-Z][\w:-]*/);
  if (!start || raw.length < 100 || !raw.endsWith('>')) return raw;
  const attributes = [];
  let i = start[0].length;
  let ending = '>';
  while (i < raw.length - 1) {
    while (/\s/.test(raw[i] || '')) i++;
    if (i === raw.length - 1) break;
    if (raw.slice(i).match(/^\/\s*>$/)) { ending = '/>'; break; }
    const from = i;
    while (i < raw.length - 1 && !/[\s=<>/]/.test(raw[i])) i++;
    if (i === from) return raw;
    const nameEnd = i;
    while (/\s/.test(raw[i] || '')) i++;
    if (raw[i] === '=') {
      i++;
      while (/\s/.test(raw[i] || '')) i++;
      if (raw[i] === '"' || raw[i] === "'") {
        const quote = raw[i++];
        while (i < raw.length - 1 && raw[i] !== quote) i++;
        if (raw[i] !== quote) return raw;
        i++;
      } else {
        const valueStart = i;
        while (i < raw.length - 1 && !/\s/.test(raw[i])) i++;
        if (i === valueStart) return raw;
      }
    } else i = nameEnd;
    attributes.push(raw.slice(from, i));
  }
  return attributes.length ? start[0] + '\n' + attributes.map(value => indent(depth + 1) + value).join('\n') + ending : raw;
}

export function formatHTML(value) {
  const source = String(value).trim();
  const tokens = [];
  const stack = [];
  const blocked = () => stack.some(node => node.protected);
  let i = 0;
  while (i < source.length) {
    if (source.startsWith('<!--', i)) {
      const end = source.indexOf('-->', i + 4);
      const next = end < 0 ? source.length : end + 3;
      tokens.push({kind:'text', raw:source.slice(i, next)}); i = next; continue;
    }
    const match = source.slice(i).match(/^<(\/?)\s*([a-zA-Z][\w:-]*)\b/);
    if (!match) {
      const next = source.indexOf('<', i + 1);
      const end = next < 0 ? source.length : next;
      tokens.push({kind:'text', raw:source.slice(i, end)}); i = end; continue;
    }
    const name = match[2].toLowerCase();
    const closing = Boolean(match[1]);
    const before = !blocked();
    let end = tagEnd(source, i);
    const raw = source.slice(i, end);
    if (!closing && rawTags.has(name)) {
      const close = new RegExp('</' + name + '\\s*>', 'ig'); close.lastIndex = end;
      const found = name === 'plaintext' ? null : close.exec(source);
      end = found ? close.lastIndex : source.length;
      tokens.push({kind:'tag', name, raw:source.slice(i, end), depth:stack.length, block:false, before, after:before, opening:false, closing:false, preserve:true});
      i = end; continue;
    }
    if (closing) {
      const at = stack.map(node => node.name).lastIndexOf(name);
      if (at >= 0) stack.length = at;
    }
    const token = {kind:'tag', name, raw, depth:stack.length, block:blockTags.has(name), before, opening:!closing, closing, preserve:false};
    if (!closing && !voidTags.has(name) && !/\/\s*>$/.test(raw)) {
      stack.push({name, protected:protectedTags.has(name) || !blockTags.has(name)});
    }
    token.after = !blocked();
    tokens.push(token); i = end;
  }
  const canBreak = (previous, next) => {
    if (!previous?.after || !next.before || previous.kind !== 'tag' || next.kind !== 'tag') return false;
    if (previous.opening && next.closing && previous.name === next.name) return false;
    if (previous.opening) return previous.block && next.block && !next.closing;
    if (next.closing) return next.block && previous.block && previous.closing;
    return previous.block || next.block;
  };
  let output = '';
  let previous = null;
  let whitespace = '';
  for (const token of tokens) {
    if (token.kind === 'text' && /^\s*$/.test(token.raw)) { whitespace += token.raw; continue; }
    const newline = canBreak(previous, token);
    output += newline ? '\n' + indent(token.depth) : whitespace;
    output += token.kind === 'tag' && !token.preserve ? formatTag(token.raw, token.depth) : token.raw;
    whitespace = ''; previous = token;
  }
  return output + whitespace;
}

// Format rule/declaration boundaries, leaving selector and value tokens alone.
// In particular, do not split data URLs, quoted strings, functions, escaped
// punctuation, comments, or the arbitrary token stream of a custom property.
export function formatCSS(value) {
  const source = String(value).trim();
  const lines = [];
  let segment = '';
  let depth = 0;
  let parentheses = 0;
  let brackets = 0;
  let customBraces = 0;
  const isCustom = () => /^\s*(?:\/\*[\s\S]*?\*\/\s*)*--[^\s:]+\s*:/.test(segment);
  const flush = suffix => {
    const text = isCustom() ? segment.trimStart() : segment.trim();
    if (text || suffix) lines.push(indent(depth) + text + (suffix || ''));
    segment = '';
  };
  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (char === '\\') { segment += char + (source[++i] || ''); continue; }
    if (char === '"' || char === "'") {
      const quote = char; segment += char;
      while (++i < source.length) {
        segment += source[i];
        if (source[i] === '\\') segment += source[++i] || '';
        else if (source[i] === quote) break;
      }
      continue;
    }
    if (char === '/' && source[i + 1] === '*') {
      const end = source.indexOf('*/', i + 2);
      const next = end < 0 ? source.length : end + 2;
      segment += source.slice(i, next); i = next - 1; continue;
    }
    if (char === '(') parentheses++;
    if (char === ')') parentheses--;
    if (char === '[') brackets++;
    if (char === ']') brackets--;
    if (parentheses || brackets) { segment += char; continue; }
    const customProperty = isCustom();
    if (char === '{' && customProperty) { customBraces++; segment += char; continue; }
    if (char === '}' && customBraces) { customBraces--; segment += char; continue; }
    if (customBraces) { segment += char; continue; }
    if (char === '{') { flush(' {'); depth++; }
    else if (char === ';') flush(';');
    // Terminate a final custom property before the line break so that the
    // inserted newline does not become part of its arbitrary value tokens.
    else if (char === '}') { flush(customProperty ? ';' : ''); depth = Math.max(0, depth - 1); lines.push(indent(depth) + '}'); }
    else segment += char;
  }
  flush('');
  return lines.join('\n');
}
