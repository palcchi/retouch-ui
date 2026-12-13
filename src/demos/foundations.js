// Self-contained, editable specimens. Setup functions are serialized into standalone previews.
export const foundationDemos = [
{
  "id": "semantic-colors",
  "category": "foundations",
  "title": "Semantic colors",
  "summary": "Change one token and watch actions, selection, and status follow it.",
  "tags": [
    "tokens",
    "color",
    "theme",
    "semantic"
  ],
  "featured": true,
  "html": "<div class=\"foundation color-lab\"><div class=\"controls color-swatches\" aria-label=\"Accent color\"><button data-color=\"#27272a\" style=\"--swatch:#27272a\" aria-label=\"Graphite\" aria-pressed=\"true\"></button><button data-color=\"#245c43\" style=\"--swatch:#245c43\" aria-label=\"Forest\" aria-pressed=\"false\"></button><button data-color=\"#275f9f\" style=\"--swatch:#275f9f\" aria-label=\"Blue\" aria-pressed=\"false\"></button><button data-color=\"#8a4139\" style=\"--swatch:#8a4139\" aria-label=\"Terracotta\" aria-pressed=\"false\"></button><code>--action</code><output id=\"color-value\">#27272a</output></div><div class=\"color-product specimen\"><div class=\"color-item\"><div><strong>Project settings</strong><span class=\"muted\">Changes are private to this example.</span></div><span class=\"color-state\">Draft</span></div><label class=\"color-option\"><input id=\"color-notify\" type=\"checkbox\" checked> Send update notifications</label><div class=\"controls\"><button class=\"btn btn-primary\" id=\"color-action\">Save changes</button><button class=\"btn\" id=\"color-reset\">Reset</button></div></div><dl class=\"color-roles\"><div><dt>Surface</dt><dd>Workspace background</dd></div><div><dt>Action</dt><dd>Primary control and selection</dd></div><div><dt>Danger</dt><dd>Independent error role</dd></div></dl><p id=\"color-message\" class=\"note\" role=\"status\">Choose a color. UI roles stay the same.</p></div>",
  "css": ".foundation{max-width:560px;margin:auto;display:grid;gap:24px}.foundation label{font-size:12px}.foundation input[type=range]{width:100%}.foundation .controls{display:flex;flex-wrap:wrap;gap:16px;align-items:center}.foundation .controls label{display:flex;align-items:center;gap:9px}.foundation output,.foundation code{font-size:11px;font-variant-numeric:tabular-nums}.foundation h2{font-size:20px;font-weight:550;letter-spacing:-.4px;margin:0}.foundation .specimen{padding:24px 0;border-block:1px solid var(--line)}.foundation .note{font-size:12px;line-height:1.6;margin:0;color:var(--muted)}.foundation :focus-visible{outline:2px solid var(--ink);outline-offset:4px}.color-swatches{gap:12px!important}.color-swatches button{width:32px;height:32px;min-height:32px;padding:0;border-radius:50%;border:4px solid var(--surface);background:var(--swatch);box-shadow:0 0 0 1px var(--line)}.color-swatches button[aria-pressed=true]{box-shadow:0 0 0 2px var(--ink)}.color-product{--accent:#27272a;display:grid;gap:24px}.color-product .btn-primary{background:var(--accent);color:#fff}.color-item{display:flex;align-items:center;justify-content:space-between;gap:16px}.color-item strong{display:block;font-size:15px;font-weight:550}.color-item .muted{display:block;margin-top:6px;font-size:12px}.color-state{font-size:11px;color:var(--accent);border:1px solid currentColor;padding:4px 8px;border-radius:5px}.color-option{display:flex;align-items:center;gap:9px}.color-option input{accent-color:var(--accent)}.color-roles{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:0}.color-roles dt{font-size:11px;font-weight:550;margin-bottom:6px}.color-roles dd{margin:0;font-size:11px;line-height:1.5;color:var(--muted)}@media(max-width:340px){.color-roles{grid-template-columns:1fr}.color-roles>div{display:flex;gap:10px}}",
  "setup": function(){const choose=b=>{$('.color-product').style.setProperty('--accent',b.dataset.color);$('#color-value').textContent=b.dataset.color;$$('.color-swatches button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#color-message').textContent='Action token: '+b.dataset.color+'. Structure and roles are unchanged.';};$$('.color-swatches button').forEach(b=>b.onclick=()=>choose(b));$('#color-action').onclick=()=>{$('.color-state').textContent='Saved';$('#color-message').textContent='Preferences saved in this example session.';};$('#color-reset').onclick=()=>{choose($('.color-swatches button'));$('#color-notify').checked=true;$('.color-state').textContent='Draft';};},
  "usage": "Separate primitive palettes from semantic roles. Components consume roles such as action, surface, border, and danger. This specimen changes several controls through one accent token while preserving their structure and behavior.",
  "steps": [
    "Choose Graphite, Forest, Blue, or Terracotta.",
    "Change the checkbox and save the local preference.",
    "Reset restores the initial accent and state."
  ],
  "accessibility": [
    "Swatches have names and aria-pressed.",
    "Status uses text; color is not the only selection cue.",
    "These action fills use white text; verify contrast again if replacing their values."
  ],
  "performance": [
    "A CSS custom property updates related controls without rebuilding the view."
  ],
  "principles": [
    {
      "title": "Role before pigment",
      "body": "Change a color role at its source instead of scattering unrelated values across components."
    }
  ],
  "sources": [
    "https://www.w3.org/WAI/WCAG22/quickref/",
    "https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties"
  ]
},
{
  "id": "type-scale",
  "category": "foundations",
  "title": "Type & hierarchy",
  "summary": "Compare body size, leading, tracking, and heading weight on realistic text.",
  "tags": [
    "typography",
    "scale",
    "reading",
    "leading",
    "tracking"
  ],
  "html": "<div class=\"foundation type-lab\"><div class=\"type-controls\"><label for=\"type-size\">Body <output id=\"type-output\">16 px</output><input id=\"type-size\" type=\"range\" min=\"14\" max=\"20\" value=\"16\"></label><label for=\"type-leading\">Leading <output id=\"leading-output\">1.6</output><input id=\"type-leading\" type=\"range\" min=\"1.2\" max=\"2\" step=\"0.1\" value=\"1.6\"></label><label for=\"type-tracking\">Tracking <output id=\"tracking-output\">0 em</output><input id=\"type-tracking\" type=\"range\" min=\"-0.02\" max=\"0.08\" step=\"0.01\" value=\"0\"></label><label for=\"type-weight\">Heading weight <output id=\"weight-output\">600</output><input id=\"type-weight\" type=\"range\" min=\"300\" max=\"800\" step=\"10\" value=\"600\"></label></div><article class=\"type-article specimen\"><span class=\"type-meta\">FIELD NOTES / 014</span><h1>Start with what matters.</h1><p class=\"type-lead\">Hierarchy gives every piece of information a clear place.</p><h2>Make reading comfortable</h2><p>Group related ideas. Keep line length measured. Use a small type scale, and let space separate one thought from the next.</p><dl><div><dt>Reading time</dt><dd>03:45</dd></div><div><dt>Characters</dt><dd>1,248</dd></div></dl></article><p class=\"note\">The numbers are specimens. Headings, body text, labels, and data have distinct roles.</p></div>",
  "css": ".foundation{max-width:560px;margin:auto;display:grid;gap:24px}.foundation label{font-size:12px}.foundation input[type=range]{width:100%}.foundation .controls{display:flex;flex-wrap:wrap;gap:16px;align-items:center}.foundation .controls label{display:flex;align-items:center;gap:9px}.foundation output,.foundation code{font-size:11px;font-variant-numeric:tabular-nums}.foundation h2{font-size:20px;font-weight:550;letter-spacing:-.4px;margin:0}.foundation .specimen{padding:24px 0;border-block:1px solid var(--line)}.foundation .note{font-size:12px;line-height:1.6;margin:0;color:var(--muted)}.foundation :focus-visible{outline:2px solid var(--ink);outline-offset:4px}.type-controls{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.type-controls label{display:grid;gap:8px}.type-controls output{color:var(--muted)}.type-article{--base:16px;--leading:1.6;--tracking:0em;font-size:var(--base)}.type-meta{font:10px ui-monospace,monospace;color:var(--muted);letter-spacing:.08em}.type-article h1{font-size:1.9em;line-height:1.16;letter-spacing:-.035em;font-weight:600;margin:18px 0 12px}.type-article h2{font-size:1.15em;letter-spacing:-.015em;margin:26px 0 10px}.type-article p{font-size:1em;line-height:var(--leading);letter-spacing:var(--tracking);max-width:62ch;margin:0 0 14px}.type-lead{color:var(--muted)}.type-article dl{display:flex;gap:36px;margin:28px 0 0;font-size:11px}.type-article dt{color:var(--muted);margin-bottom:7px}.type-article dd{margin:0;font-variant-numeric:tabular-nums;font-size:14px}@media(max-width:360px){.type-controls{gap:10px}.type-article h1{font-size:1.65em}}.type-controls{grid-template-columns:repeat(2,minmax(0,1fr))}.type-article h1{font-weight:var(--sample-weight,600);font-variation-settings:\"wght\" var(--sample-weight,600)}",
  "setup": function(){const controls=[['type-size','--base','type-output',' px'],['type-leading','--leading','leading-output',''],['type-tracking','--tracking','tracking-output',' em'],['type-weight','--sample-weight','weight-output','']];controls.forEach(([id,token,out,unit])=>$('#'+id).oninput=e=>{$('.type-article').style.setProperty(token,e.target.value+(token==='--base'?'px':token==='--tracking'?'em':''));$('#'+out).textContent=e.target.value+unit;});},
  "usage": "Test typography with paragraphs, metadata, headings, and numbers. Adjust leading and tracking for the content, use relative sizing, and inspect zoom and line length. The weight control uses the active font’s supported weights; optical and variable axes depend on the actual font.",
  "steps": [
    "Change body size from 14 to 20 px.",
    "Compare leading at 1.2 and 1.6, then adjust tracking.",
    "Move heading weight from 300 to 800 and inspect the hierarchy."
  ],
  "accessibility": [
    "Real text, ordered headings, and native labels.",
    "No fixed content height clips text when it grows.",
    "Tabular numerals align the numerical specimen."
  ],
  "performance": [
    "Font behavior follows the preview’s configured font; no per-change network request."
  ],
  "principles": [
    {
      "title": "Read before decorating",
      "body": "Size, measure, leading, weight, and contrast work together to make text readable."
    }
  ],
  "sources": [
    "https://www.w3.org/WAI/WCAG22/quickref/",
    "https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties"
  ]
},
{
  "id": "spacing-grid",
  "category": "foundations",
  "title": "Spacing & grid",
  "summary": "Change the spacing unit and column count to compare density and grouping.",
  "tags": [
    "spacing",
    "grid",
    "density",
    "baseline",
    "responsive"
  ],
  "html": "<div class=\"foundation\"><div class=\"controls\"><label for=\"space-density\">Density<select id=\"space-density\"><option value=\"8\">Comfortable</option><option value=\"6\">Compact</option><option value=\"10\">Relaxed</option></select></label><label for=\"space-columns\">Columns<select id=\"space-columns\"><option>2</option><option>3</option><option>1</option></select></label><button class=\"btn btn-small\" id=\"space-overlay\" aria-pressed=\"false\">Show guides</button></div><div class=\"space-composition\"><div class=\"space-heading\"><strong>Project files</strong><span>6 items</span></div><div class=\"space-grid\"><div><span>01 / CSS</span><strong>Foundations</strong><small>Design tokens</small></div><div><span>02 / JS</span><strong>Motion</strong><small>Shared helpers</small></div><div><span>03 / MD</span><strong>Guidelines</strong><small>Working principles</small></div><div><span>04 / SVG</span><strong>Symbols</strong><small>Icon family</small></div><div><span>05 / HTML</span><strong>Components</strong><small>Interactive examples</small></div><div><span>06 / JSON</span><strong>Themes</strong><small>Semantic roles</small></div></div></div><p class=\"note\" id=\"space-status\" role=\"status\">Unit 8 px · internal 8 px · between items 16 px · between sections 24 px.</p></div>",
  "css": ".foundation{max-width:560px;margin:auto;display:grid;gap:24px}.foundation label{font-size:12px}.foundation input[type=range]{width:100%}.foundation .controls{display:flex;flex-wrap:wrap;gap:16px;align-items:center}.foundation .controls label{display:flex;align-items:center;gap:9px}.foundation output,.foundation code{font-size:11px;font-variant-numeric:tabular-nums}.foundation h2{font-size:20px;font-weight:550;letter-spacing:-.4px;margin:0}.foundation .specimen{padding:24px 0;border-block:1px solid var(--line)}.foundation .note{font-size:12px;line-height:1.6;margin:0;color:var(--muted)}.foundation :focus-visible{outline:2px solid var(--ink);outline-offset:4px}.space-composition{--unit:8px;--columns:2;display:grid;gap:calc(var(--unit)*3);padding:calc(var(--unit)*3) 0;border-block:1px solid var(--line)}.space-heading{display:flex;justify-content:space-between;font-size:13px}.space-heading span{font-size:11px;color:var(--muted)}.space-grid{display:grid;grid-template-columns:repeat(var(--columns),minmax(0,1fr));gap:calc(var(--unit)*2)}.space-grid>div{display:grid;gap:var(--unit);padding:calc(var(--unit)*2);border:1px solid var(--line);border-radius:6px;min-width:0}.space-grid span{font-size:9px;font-family:ui-monospace,monospace;color:var(--muted)}.space-grid strong{font-size:12px;font-weight:550;overflow-wrap:anywhere}.space-grid small{font-size:10px;color:var(--muted)}.space-composition[data-guides=true]{background-image:linear-gradient(#7771 1px,transparent 1px);background-size:100% var(--unit)}.space-composition[data-guides=true] .space-grid>div{outline:1px dashed #999;outline-offset:3px}@media(max-width:360px){.space-grid>div{padding:12px 9px}.space-grid small{font-size:9px}}",
  "setup": function(){function update(){const n=Number($('#space-density').value);$('.space-composition').style.setProperty('--unit',n+'px');$('.space-composition').style.setProperty('--columns',$('#space-columns').value);$('#space-status').textContent='Unit '+n+' px · internal '+n+' px · between items '+(n*2)+' px · between sections '+(n*3)+' px.';}$('#space-density').onchange=update;$('#space-columns').onchange=update;$('#space-overlay').onclick=e=>{const on=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',on);$('.space-composition').dataset.guides=on;};},
  "usage": "Use a consistent spacing scale and intrinsic grid. Internal gaps should communicate relationships within a group, while larger gaps separate groups. Column counts are layout choices; the handbook’s 4/8/12 examples are starting points rather than universal rules.",
  "steps": [
    "Switch between Comfortable, Compact, and Relaxed.",
    "Change the column count and check text wrapping.",
    "Show spacing guides to inspect the unit rhythm."
  ],
  "accessibility": [
    "Labeled keyboard-operable controls.",
    "Guides are decorative; spacing values are also available as text."
  ],
  "performance": [
    "CSS Grid and custom properties require no per-frame layout measurement."
  ],
  "principles": [
    {
      "title": "Space communicates structure",
      "body": "Clarify relationships with spacing before adding another visual container."
    }
  ],
  "sources": [
    "https://www.w3.org/WAI/WCAG22/quickref/",
    "https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties"
  ]
},
{
  "id": "surface-hierarchy",
  "category": "foundations",
  "title": "Border, radius & depth",
  "summary": "Control boundaries, corners, and elevation independently on a small dialog-like surface.",
  "tags": [
    "surface",
    "elevation",
    "radius",
    "shadow"
  ],
  "html": "<div class=\"foundation\"><div class=\"controls\"><label for=\"surface-mode\">Elevation<select id=\"surface-mode\"><option value=\"flat\">Flat</option><option value=\"raised\">Raised</option><option value=\"floating\">Floating</option></select></label><label for=\"surface-radius\">Radius <output id=\"surface-radius-value\">8 px</output><input id=\"surface-radius\" type=\"range\" min=\"0\" max=\"28\" value=\"8\" step=\"2\"></label></div><div class=\"surface-stage\"><div class=\"surface-note\"><div class=\"surface-note-heading\"><strong>Export document</strong><span>PDF</span></div><p>Choose a format that preserves your layout.</p><label><input type=\"checkbox\" checked> Include annotations</label><div class=\"controls\"><button class=\"btn btn-primary\" id=\"surface-export\">Export</button><button class=\"btn\" id=\"surface-cancel\">Cancel</button></div></div></div><p id=\"surface-description\" class=\"note\" role=\"status\">Flat: suitable for content on the same layer.</p></div>",
  "css": ".foundation{max-width:560px;margin:auto;display:grid;gap:24px}.foundation label{font-size:12px}.foundation input[type=range]{width:100%}.foundation .controls{display:flex;flex-wrap:wrap;gap:16px;align-items:center}.foundation .controls label{display:flex;align-items:center;gap:9px}.foundation output,.foundation code{font-size:11px;font-variant-numeric:tabular-nums}.foundation h2{font-size:20px;font-weight:550;letter-spacing:-.4px;margin:0}.foundation .specimen{padding:24px 0;border-block:1px solid var(--line)}.foundation .note{font-size:12px;line-height:1.6;margin:0;color:var(--muted)}.foundation :focus-visible{outline:2px solid var(--ink);outline-offset:4px}.surface-stage{padding:34px 22px;background:var(--surface-2);border-radius:8px}.surface-note{max-width:350px;margin:auto;padding:22px;background:var(--surface);border:1px solid var(--line);border-radius:var(--sample-radius,8px)}.surface-note-heading{display:flex;justify-content:space-between;align-items:center;font-size:14px}.surface-note-heading strong{font-weight:550}.surface-note-heading span{font:10px ui-monospace,monospace;color:var(--muted)}.surface-note p{font-size:12px;color:var(--muted);line-height:1.6;margin:15px 0 20px}.surface-note label{display:flex;gap:8px;align-items:center;margin-bottom:24px}.surface-stage[data-mode=raised] .surface-note{box-shadow:0 4px 10px #0000000c}.surface-stage[data-mode=floating] .surface-note{box-shadow:0 16px 36px #00000025}.foundation #surface-radius{width:80px}",
  "setup": function(){const copy={flat:'Flat: suitable for content on the same layer.',raised:'Raised: subtle elevation separates a group.',floating:'Floating: stronger elevation marks a temporary control above its context.'};$('#surface-mode').onchange=e=>{$('.surface-stage').dataset.mode=e.target.value;$('#surface-description').textContent=copy[e.target.value];};$('#surface-radius').oninput=e=>{$('.surface-note').style.setProperty('--sample-radius',e.target.value+'px');$('#surface-radius-value').textContent=e.target.value+' px';};$('#surface-export').onclick=()=>$('#surface-description').textContent='Export is simulated. Elevation and radius do not change behavior.';$('#surface-cancel').onclick=()=>$('#surface-description').textContent='Cancelled. The document content is preserved.';},
  "usage": "Borders explain boundaries, radius changes the character of a shape, and elevation suggests layering. Compare these choices independently. The export action is a local interaction specimen and does not generate a document.",
  "steps": [
    "Compare Flat, Raised, and Floating.",
    "Change radius from 0 to 28 px.",
    "Try Export and Cancel to inspect feedback."
  ],
  "accessibility": [
    "Content and controls remain available across visual choices.",
    "Grouping does not rely only on a shadow."
  ],
  "performance": [
    "Shadows change on selection; there is no continuous animation."
  ],
  "principles": [
    {
      "title": "Depth follows function",
      "body": "Temporary controls may need separation while ordinary content can use rules and space."
    }
  ],
  "sources": [
    "https://www.w3.org/WAI/WCAG22/quickref/",
    "https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties"
  ]
},
{
  "id": "icon-language",
  "category": "foundations",
  "title": "Icon language",
  "summary": "Compare glyph size, stroke, labels, and interaction targets within one icon family.",
  "tags": [
    "icons",
    "stroke",
    "labels",
    "touch"
  ],
  "html": "<div class=\"foundation\"><div class=\"controls\"><label for=\"icon-size\">Glyph<select id=\"icon-size\"><option>20</option><option>16</option><option>24</option></select></label><label for=\"icon-stroke\">Stroke<select id=\"icon-stroke\"><option>1.5</option><option>1</option><option>2</option></select></label><label><input type=\"checkbox\" id=\"icon-labels\" checked> Labels</label></div><div class=\"icon-toolbar\" aria-label=\"Document actions\"><button aria-label=\"Save document\" data-action=\"save\" aria-pressed=\"false\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 3h12v18l-6-4-6 4z\"/></svg><span>Save</span></button><button aria-label=\"Duplicate document\" data-action=\"duplicate\"><svg viewBox=\"0 0 24 24\"><rect x=\"8\" y=\"8\" width=\"12\" height=\"13\" rx=\"2\"/><path d=\"M16 8V3H3v13h5\"/></svg><span>Duplicate</span></button><button aria-label=\"Download note\" data-action=\"download\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5\"/></svg><span>Download</span></button></div><div class=\"icon-specimen\"><span class=\"icon-grid\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><path d=\"M8 8h8M8 12h8M8 16h5\"/></svg></span><div><strong>24 × 24 viewBox</strong><p>Glyph 20 px · target remains 44 px</p></div></div><p id=\"icon-status\" class=\"note\" role=\"status\">Document 1. Choose an action in the toolbar.</p></div>",
  "css": ".foundation{max-width:560px;margin:auto;display:grid;gap:24px}.foundation label{font-size:12px}.foundation input[type=range]{width:100%}.foundation .controls{display:flex;flex-wrap:wrap;gap:16px;align-items:center}.foundation .controls label{display:flex;align-items:center;gap:9px}.foundation output,.foundation code{font-size:11px;font-variant-numeric:tabular-nums}.foundation h2{font-size:20px;font-weight:550;letter-spacing:-.4px;margin:0}.foundation .specimen{padding:24px 0;border-block:1px solid var(--line)}.foundation .note{font-size:12px;line-height:1.6;margin:0;color:var(--muted)}.foundation :focus-visible{outline:2px solid var(--ink);outline-offset:4px}.icon-toolbar{display:flex;gap:8px;padding:18px 0;border-block:1px solid var(--line)}.icon-toolbar button{min-width:44px;min-height:44px;display:flex;align-items:center;justify-content:center;gap:9px;padding:10px 14px;border:1px solid var(--line);background:var(--surface);border-radius:6px}.icon-toolbar button[aria-pressed=true]{background:var(--ink);color:var(--surface)}.icon-toolbar svg{width:var(--glyph,20px);height:var(--glyph,20px)}.foundation svg{fill:none;stroke:currentColor;stroke-width:var(--stroke,1.5)}.icon-toolbar span{font-size:12px}.icon-toolbar[data-labels=false] span{display:none}.icon-specimen{display:flex;align-items:center;gap:20px}.icon-specimen strong{font-size:12px;font-weight:550}.icon-specimen p{font-size:11px;color:var(--muted);margin:7px 0 0}.icon-grid{display:grid;place-items:center;width:72px;height:72px;flex-shrink:0;background-image:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);background-size:12px 12px}.icon-grid svg{width:48px;height:48px}@media(max-width:360px){.icon-toolbar button{padding:10px;gap:6px}.icon-toolbar span{font-size:10px}}",
  "setup": function(){$$('.foundation svg').forEach(svg=>svg.setAttribute('aria-hidden','true'));let copies=1;$('#icon-size').onchange=e=>{$('.foundation').style.setProperty('--glyph',e.target.value+'px');$('.icon-specimen p').textContent='Glyph '+e.target.value+' px · target remains 44 px';};$('#icon-stroke').onchange=e=>$('.foundation').style.setProperty('--stroke',e.target.value);$('#icon-labels').onchange=e=>$('.icon-toolbar').dataset.labels=e.target.checked;$$('.icon-toolbar button').forEach(b=>b.onclick=()=>{if(b.dataset.action==='save'){const saved=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',saved);$('#icon-status').textContent=saved?'Document marked as saved in this session.':'Saved state removed.';}else if(b.dataset.action==='duplicate')$('#icon-status').textContent='Document '+(++copies)+' created in this session.';else{const blob=new Blob(['Retouch UI — icon specimen\n24px grid, consistent stroke, visible labels.'],{type:'text/plain'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='retouch-icon-note.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('#icon-status').textContent='Text note downloaded.';}});},
  "usage": "Keep grid, stroke, and optical size coherent. A small glyph can retain a comfortable target. Use visible labels for unfamiliar actions and expose a toggle state with aria-pressed. The download action creates a small local text note.",
  "steps": [
    "Compare 16, 20, and 24 px glyphs.",
    "Change stroke and hide or show labels.",
    "Try Save, Duplicate, and Download."
  ],
  "accessibility": [
    "Decorative SVGs are hidden from assistive technology; buttons retain names.",
    "Targets do not shrink with glyphs.",
    "Save exposes its selected state with aria-pressed."
  ],
  "performance": [
    "Small inline SVG and a local text download; no icon-font requests."
  ],
  "principles": [
    {
      "title": "Consistent marks, clear meaning",
      "body": "A coherent stroke supports recognition while labels establish the action’s meaning."
    }
  ],
  "sources": [
    "https://www.w3.org/WAI/WCAG22/quickref/",
    "https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties"
  ]
},
{
  "id": "theme-system",
  "category": "foundations",
  "title": "Light, dark, system",
  "summary": "Compare intentional light, dark, and system themes with a saved preference.",
  "tags": [
    "dark-mode",
    "preferences",
    "persistence",
    "contrast"
  ],
  "html": "<div class=\"foundation\"><fieldset class=\"controls theme-choices\"><legend>Appearance</legend><label><input type=\"radio\" name=\"appearance\" value=\"light\"> Light</label><label><input type=\"radio\" name=\"appearance\" value=\"dark\"> Dark</label><label><input type=\"radio\" name=\"appearance\" value=\"system\" checked> System</label></fieldset><div class=\"theme-window\"><div class=\"theme-heading\"><strong>Workspace</strong><span>Personal</span></div><div class=\"theme-row\"><span>Reading list</span><span>12</span></div><div class=\"theme-row\"><span>Saved ideas</span><span>08</span></div><div class=\"theme-row\"><span>Recent projects</span><span>03</span></div><div class=\"theme-row theme-footer\"><span class=\"theme-indicator\"></span><small>All changes are saved</small></div></div><p id=\"theme-status\" class=\"note\" role=\"status\"></p></div>",
  "css": ".foundation{max-width:560px;margin:auto;display:grid;gap:24px}.foundation label{font-size:12px}.foundation input[type=range]{width:100%}.foundation .controls{display:flex;flex-wrap:wrap;gap:16px;align-items:center}.foundation .controls label{display:flex;align-items:center;gap:9px}.foundation output,.foundation code{font-size:11px;font-variant-numeric:tabular-nums}.foundation h2{font-size:20px;font-weight:550;letter-spacing:-.4px;margin:0}.foundation .specimen{padding:24px 0;border-block:1px solid var(--line)}.foundation .note{font-size:12px;line-height:1.6;margin:0;color:var(--muted)}.foundation :focus-visible{outline:2px solid var(--ink);outline-offset:4px}.theme-choices{margin:0;padding:0;border:0;gap:24px!important}.theme-choices legend{font-size:11px;color:var(--muted);margin-bottom:14px}.theme-window{background:#fff;color:#202024;border:1px solid #dcdce0;border-radius:8px;padding:24px;--theme-muted:#65656d;--theme-line:#e7e7eb}.theme-window[data-appearance=dark]{background:#202024;color:#f3f3f5;border-color:#424248;--theme-muted:#b4b4bd;--theme-line:#3c3c43}.theme-heading{display:flex;justify-content:space-between;align-items:center;margin-bottom:22px}.theme-heading strong{font-size:15px;font-weight:550}.theme-heading>span{font-size:10px;color:var(--theme-muted)}.theme-row{display:flex;justify-content:space-between;gap:12px;padding:15px 0;border-top:1px solid var(--theme-line);font-size:12px}.theme-row>span:last-child{font-variant-numeric:tabular-nums;color:var(--theme-muted)}.theme-footer{justify-content:flex-start;padding-bottom:0;align-items:center}.theme-footer small{font-size:10px;color:var(--theme-muted)}.theme-indicator{width:6px;height:6px;background:currentColor;border-radius:50%}",
  "setup": function(){const mq=matchMedia('(prefers-color-scheme:dark)');let selected=safeStore.get('appearance','system');if(!['light','dark','system'].includes(selected))selected='system';function update(){const mode=selected==='system'?(mq.matches?'dark':'light'):selected;$('.theme-window').dataset.appearance=mode;$('#theme-status').textContent='Preference: '+selected+' · rendered: '+mode;$$('input[name=appearance]').forEach(x=>x.checked=x.value===selected);}$$('input[name=appearance]').forEach(x=>x.onchange=()=>{selected=x.value;const saved=safeStore.set('appearance',selected);update();if(saved===false)$('#theme-status').textContent+=' · storage unavailable; this session only.';});mq.addEventListener('change',update);update();},
  "usage": "Store the user’s choice of light, dark, or system. System mode follows OS changes while an explicit choice remains stable. The specimen has its own preference so foreground, surface, muted text, and border pairs can be compared independently of the gallery.",
  "steps": [
    "Choose Dark and restart the preview.",
    "Choose System to follow the device preference.",
    "Inspect muted text and row boundaries in both themes."
  ],
  "accessibility": [
    "Native radio controls with a legend and labels.",
    "Themes use explicit pairs rather than a color inversion."
  ],
  "performance": [
    "The preference is read once and updates on relevant media-query events."
  ],
  "principles": [
    {
      "title": "Respect explicit intent",
      "body": "Let people choose a theme and easily return control to the system."
    }
  ],
  "sources": [
    "https://www.w3.org/WAI/WCAG22/quickref/",
    "https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties"
  ]
},
{
  "id": "visual-language-lab",
  "category": "foundations",
  "sourceModule": "foundations",
  "title": "Visual language lab",
  "summary": "Compare 26 stylistic interpretations on the same small settings form.",
  "tags": [
    "visual languages",
    "Swiss",
    "minimalism",
    "glass",
    "brutalism",
    "Material",
    "Fluent",
    "editorial",
    "style"
  ],
  "html": "<div class=\"foundation visual-lab\"><div class=\"visual-controls\"><label for=\"style-direction\">Visual direction</label><select id=\"style-direction\"><option value=\"minimalism\">Minimalism</option><option value=\"swiss\">Swiss</option><option value=\"liquid-glass\">Liquid Glass</option><option value=\"glassmorphism\">Glassmorphism</option><option value=\"neo-brutalism\">Neo-brutalism</option><option value=\"neumorphism\">Neumorphism</option><option value=\"skeuomorphism\">Skeuomorphism</option><option value=\"editorial\">Editorial</option><option value=\"flat\">Flat</option><option value=\"material\">Material</option><option value=\"fluent\">Fluent</option><option value=\"claymorphism\">Claymorphism</option><option value=\"aurora\">Aurora</option><option value=\"bento\">Bento</option><option value=\"industrial\">Industrial</option><option value=\"monochrome\">Monochrome</option><option value=\"retro\">Retro</option><option value=\"y2k\">Y2K</option><option value=\"cyberpunk\">Cyberpunk</option><option value=\"terminal\">Terminal</option><option value=\"pixel-art\">Pixel art</option><option value=\"spatial\">Spatial</option><option value=\"organic\">Organic</option><option value=\"scandinavian\">Scandinavian</option><option value=\"bauhaus\">Bauhaus</option><option value=\"japanese-minimalism\">Japanese minimalism</option></select><output id=\"style-count\">1 / 26</output></div><div class=\"style-stage\" id=\"style-stage\" data-direction=\"minimalism\"><form class=\"style-form\" id=\"style-form\"><div class=\"style-heading\"><strong>Project settings</strong><span>01 / EDIT</span></div><label for=\"style-name\">Project name<input id=\"style-name\" value=\"Studio notes\" maxlength=\"40\" required></label><label for=\"style-access\">Access<select id=\"style-access\"><option>Private</option><option>Workspace team</option></select></label><div class=\"style-actions\"><button type=\"submit\">Save changes</button><button type=\"reset\">Reset</button></div></form></div><p class=\"note\" id=\"style-explanation\">Quiet surfaces, restrained type, and only the necessary boundaries.</p><p class=\"note\" id=\"style-result\" role=\"status\">Illustrative CSS directions, not complete platform design systems.</p></div>",
  "css": ".foundation{max-width:560px;margin:auto;display:grid;gap:24px}.foundation label{font-size:12px}.foundation input[type=range]{width:100%}.foundation .controls{display:flex;flex-wrap:wrap;gap:16px;align-items:center}.foundation .controls label{display:flex;align-items:center;gap:9px}.foundation output,.foundation code{font-size:11px;font-variant-numeric:tabular-nums}.foundation h2{font-size:20px;font-weight:550;letter-spacing:-.4px;margin:0}.foundation .specimen{padding:24px 0;border-block:1px solid var(--line)}.foundation .note{font-size:12px;line-height:1.6;margin:0;color:var(--muted)}.foundation :focus-visible{outline:2px solid var(--ink);outline-offset:4px}.visual-lab{max-width:550px}.visual-controls{display:flex;align-items:center;gap:12px}.visual-controls select{min-width:190px}.style-stage{display:grid;place-items:center;min-height:410px;padding:30px 22px;border-radius:8px;background:#f4f4f5;--s-bg:#fff;--s-ink:#27272a;--s-muted:#66666f;--s-border:#d5d5dc;--s-accent:#27272a;--s-on:#fff;--s-radius:9px;--s-input:#fff;--s-font:inherit;--s-shadow:0 2px 8px #00000005}.style-form{width:min(330px,100%);display:grid;gap:18px;padding:24px;border:1px solid var(--s-border);border-radius:var(--s-radius);background:var(--s-bg);color:var(--s-ink);font-family:var(--s-font);box-shadow:var(--s-shadow)}.style-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:15px;border-bottom:1px solid var(--s-border)}.style-heading strong{font-size:16px;font-weight:600;letter-spacing:-.35px}.style-heading>span{font:9px ui-monospace,monospace;color:var(--s-muted)}.style-form label{display:grid;gap:8px;font-size:11px;color:var(--s-ink)}.style-form input,.style-form select{width:100%;background:var(--s-input);border:1px solid var(--s-border);border-radius:calc(var(--s-radius)*.6);color:var(--s-ink);font-size:12px;font-family:inherit;padding:10px 11px;min-height:38px}.style-actions{display:flex;gap:9px}.style-actions button{border:1px solid var(--s-accent);background:var(--s-accent);color:var(--s-on);border-radius:calc(var(--s-radius)*.6);padding:10px 14px;min-height:38px;font-size:11px;font-family:var(--s-font);cursor:pointer}.style-actions button+button{background:transparent;color:var(--s-ink);border-color:var(--s-border)}.style-form :focus-visible{outline:2px solid var(--s-ink);outline-offset:3px}.style-stage[data-direction=swiss]{--s-radius:0;--s-accent:#c92820;--s-shadow:none;background:#efefef}.style-stage[data-direction=swiss] .style-heading{border-bottom:4px solid var(--s-ink)}.style-stage[data-direction=swiss] .style-heading strong{font-size:24px;letter-spacing:-1.2px;font-weight:750}.style-stage[data-direction=liquid-glass]{background:radial-gradient(ellipse at 20% 30%,#c4cbd7 0,transparent 50%),radial-gradient(ellipse at 85% 80%,#cbc5d0 0,transparent 55%),#eaedf2;--s-bg:#ffffff65;--s-border:#ffffffb5;--s-input:#ffffff70;--s-radius:24px;--s-shadow:inset 0 2px 2px #fff,inset 0 -1px 1px #fff8,0 16px 35px #2222221c}.style-stage[data-direction=liquid-glass] .style-form{backdrop-filter:blur(12px);outline:1px solid #ffffff60;outline-offset:3px}.style-stage[data-direction=glassmorphism]{background:linear-gradient(130deg,#d6dfe6,#d4d0dd 55%,#e2e6e1);--s-bg:#ffffff55;--s-input:#ffffff80;--s-border:#fff9;--s-radius:14px;--s-shadow:0 12px 30px #33333315}.style-stage[data-direction=glassmorphism] .style-form{backdrop-filter:blur(18px)}.style-stage[data-direction=neo-brutalism]{background:#f4efdf;--s-bg:#fffefa;--s-border:#222;--s-accent:#f0d74c;--s-on:#222;--s-radius:0;--s-shadow:7px 7px 0 #222}.style-stage[data-direction=neo-brutalism] .style-form,.style-stage[data-direction=neo-brutalism] input,.style-stage[data-direction=neo-brutalism] select,.style-stage[data-direction=neo-brutalism] button{border-width:2px}.style-stage[data-direction=neumorphism]{background:#e7e9ee;--s-bg:#e7e9ee;--s-input:#e7e9ee;--s-border:#c5cad2;--s-radius:20px;--s-shadow:10px 10px 22px #bfc3cd,-10px -10px 22px #fff}.style-stage[data-direction=neumorphism] input,.style-stage[data-direction=neumorphism] select{box-shadow:inset 3px 3px 7px #bdc2cb,inset -3px -3px 7px #fff}.style-stage[data-direction=skeuomorphism]{background:repeating-linear-gradient(0deg,#d5cec3,#d5cec3 2px,#d1cabf 3px);--s-bg:#f0ece3;--s-input:#fffcf5;--s-border:#a49a8b;--s-accent:#5b625e;--s-radius:7px;--s-shadow:0 2px 0 #8e867b,0 8px 18px #453e3933,inset 0 1px 0 #fff}.style-stage[data-direction=skeuomorphism] button{box-shadow:inset 0 1px 0 #ffffff88,0 2px 0 #393d3a}.style-stage[data-direction=editorial]{background:#f1efea;--s-bg:#fdfbf7;--s-radius:0;--s-font:Georgia,serif;--s-shadow:none}.style-stage[data-direction=editorial] .style-heading strong{font-size:23px;font-weight:400}.style-stage[data-direction=editorial] .style-form{border-width:0 0 1px}.style-stage[data-direction=flat]{background:#e8edee;--s-radius:3px;--s-shadow:none;--s-accent:#316777;--s-border:#c8d2d5}.style-stage[data-direction=flat] .style-form{border:0}.style-stage[data-direction=material]{background:#eff1f6;--s-radius:22px;--s-bg:#fff;--s-input:#f0f2f7;--s-accent:#365e9c;--s-border:#b8c2d5;--s-shadow:0 3px 9px #1b294b17}.style-stage[data-direction=material] input,.style-stage[data-direction=material] select{border-width:0 0 2px;border-radius:5px 5px 0 0}.style-stage[data-direction=material] .style-actions button{border-radius:22px}.style-stage[data-direction=fluent]{background:#e9edf4;--s-radius:9px;--s-bg:#ffffffdc;--s-accent:#275f9a;--s-border:#d1d8e4;--s-shadow:0 10px 22px #29364916}.style-stage[data-direction=fluent] input{border-bottom:2px solid #9199a8}.style-stage[data-direction=claymorphism]{background:#eee8e5;--s-bg:#f8f1ec;--s-input:#fff8f2;--s-accent:#825950;--s-border:#d6bdb5;--s-radius:28px;--s-shadow:inset -5px -5px 10px #d6c6bd,inset 5px 5px 10px #ffffffee,7px 10px 20px #6852471a}.style-stage[data-direction=claymorphism] button{box-shadow:inset 2px 2px 3px #ffffff55,inset -2px -2px 3px #0003}.style-stage[data-direction=aurora]{background:radial-gradient(ellipse at 25% 25%,#cadbe3,transparent 70%),radial-gradient(ellipse at 80% 80%,#e5d4cb,transparent 65%),#f2f2f4;--s-bg:#fffffff0;--s-radius:15px;--s-accent:#3c596e;--s-shadow:0 12px 30px #3331}.style-stage[data-direction=bento]{background:#f0f0f2;--s-bg:transparent;--s-border:transparent;--s-shadow:none;--s-radius:13px}.style-stage[data-direction=bento] .style-form{padding:0;gap:9px}.style-stage[data-direction=bento] .style-heading,.style-stage[data-direction=bento] label{padding:18px;background:#fff;border-radius:12px;border:1px solid #e1e1e6}.style-stage[data-direction=bento] input,.style-stage[data-direction=bento] select{border-color:#d6d6df}.style-stage[data-direction=bento] .style-actions{padding:8px 0}.style-stage[data-direction=industrial]{background:repeating-linear-gradient(135deg,#d6d6d4 0,#d6d6d4 5px,#dededb 5px,#dededb 10px);--s-bg:#f1f1ed;--s-font:ui-monospace,monospace;--s-radius:1px;--s-border:#7b7d76;--s-accent:#dfc23a;--s-on:#222;--s-shadow:3px 3px 0 #85877f}.style-stage[data-direction=industrial] .style-heading{border-bottom:3px solid #222;text-transform:uppercase}.style-stage[data-direction=monochrome]{background:#fff;--s-bg:#171719;--s-input:#171719;--s-ink:#fff;--s-muted:#b8b8c0;--s-border:#686870;--s-accent:#fff;--s-on:#171719;--s-radius:0;--s-shadow:none}.style-stage[data-direction=retro]{background:#e5dbc3;--s-bg:#f5ebd7;--s-input:#fcf4e4;--s-ink:#403830;--s-muted:#706153;--s-border:#9c8c70;--s-accent:#7a493c;--s-radius:10px;--s-font:Georgia,serif;--s-shadow:3px 4px 0 #c4af86}.style-stage[data-direction=y2k]{background:linear-gradient(135deg,#dce0e8,#f3f4f8,#c5cbd7);--s-bg:linear-gradient(#f6f7fb,#d6dae5);--s-input:#fff;--s-ink:#30364b;--s-muted:#586079;--s-border:#9099ad;--s-accent:#4d608a;--s-radius:20px;--s-shadow:inset 0 2px 1px #fff,0 5px 15px #2c34522b}.style-stage[data-direction=y2k] .style-heading strong{font-style:italic;letter-spacing:-.7px}.style-stage[data-direction=y2k] .style-actions button{border-radius:30px;box-shadow:inset 0 2px 1px #ffffff99}.style-stage[data-direction=cyberpunk]{background:#161c24;--s-bg:#202936;--s-input:#161e29;--s-ink:#e6f6fa;--s-muted:#acc6cf;--s-border:#486578;--s-accent:#a5e9ef;--s-on:#16242e;--s-radius:0;--s-font:ui-monospace,monospace;--s-shadow:3px 3px 0 #72c6d844}.style-stage[data-direction=cyberpunk] .style-heading{border-bottom:2px solid #a5e9ef}.style-stage[data-direction=terminal]{background:#151c17;--s-bg:#19251c;--s-input:#19251c;--s-ink:#bce0b9;--s-muted:#9cbd9e;--s-border:#58715c;--s-accent:#bce0b9;--s-on:#19251c;--s-radius:0;--s-font:ui-monospace,monospace;--s-shadow:none}.style-stage[data-direction=terminal] .style-heading strong:before{content:'> '}.style-stage[data-direction=terminal] .style-form{border-style:dashed}.style-stage[data-direction=pixel-art]{background:#dedfea;--s-bg:#f4f4fa;--s-input:#fff;--s-ink:#2d3050;--s-muted:#565a78;--s-border:#555a79;--s-accent:#555a79;--s-radius:0;--s-font:ui-monospace,monospace;--s-shadow:4px 0 #555a79,-4px 0 #555a79,0 4px #555a79,0 -4px #555a79,8px 8px #aeb3cc}.style-stage[data-direction=pixel-art] button{box-shadow:3px 3px 0 #aeb3cc}.style-stage[data-direction=spatial]{background:radial-gradient(ellipse at top,#e8ecf2,#ced5e1);--s-bg:#ffffffe8;--s-radius:22px;--s-border:#ffffffb3;--s-shadow:0 25px 45px #3d4d7028,0 4px 10px #3d4d7010}.style-stage[data-direction=spatial] .style-form{transform:translateY(-4px);outline:1px solid #fff6;outline-offset:5px}.style-stage[data-direction=organic]{background:#e6e9df;--s-bg:#fafbf4;--s-input:#fff;--s-ink:#354533;--s-muted:#65745e;--s-border:#abb8a3;--s-accent:#476344;--s-radius:25px;--s-shadow:0 8px 20px #3e50350d}.style-stage[data-direction=organic] .style-form{border-radius:35px 12px 30px 18px}.style-stage[data-direction=scandinavian]{background:#ebe8e2;--s-bg:#fffefb;--s-input:#faf9f5;--s-ink:#363934;--s-muted:#6c7067;--s-border:#d1d2c8;--s-accent:#596957;--s-radius:7px;--s-shadow:0 5px 16px #3e403b0c}.style-stage[data-direction=scandinavian] .style-form{padding:30px}.style-stage[data-direction=bauhaus]{background:#eae4d6;--s-bg:#f9f5eb;--s-input:#fffdf7;--s-ink:#25292a;--s-muted:#626665;--s-border:#25292a;--s-accent:#b63428;--s-radius:0;--s-shadow:5px 5px 0 #205c8a}.style-stage[data-direction=bauhaus] .style-heading:after{content:'';width:20px;height:20px;background:#e0b32e;border-radius:50%;flex-shrink:0}.style-stage[data-direction=bauhaus] .style-heading>span{display:none}.style-stage[data-direction=bauhaus] .style-heading strong{font-size:20px;font-weight:750}.style-stage[data-direction=japanese-minimalism]{background:#f3f1ec;--s-bg:#fffefb;--s-input:transparent;--s-ink:#353531;--s-muted:#77756b;--s-border:#c7c5bc;--s-accent:#474b42;--s-radius:0;--s-shadow:none}.style-stage[data-direction=japanese-minimalism] .style-form{padding:30px;border:0;border-left:1px solid #aba99e;gap:22px}.style-stage[data-direction=japanese-minimalism] input,.style-stage[data-direction=japanese-minimalism] select{border-width:0 0 1px;padding-left:0}.style-stage[data-direction=japanese-minimalism] .style-heading strong{font-weight:400;letter-spacing:1px;font-size:14px}@media(max-width:360px){.style-stage{padding:24px 12px}.style-form{padding:20px}.visual-controls{align-items:flex-start;flex-direction:column}}",
  "setup": function(){const descriptions=['Quiet surfaces, restrained type, and only the necessary boundaries.','An explicit grid, strong typographic contrast, and a clear accent.','A refractive-looking rim and translucent layered surface, illustrated with CSS.','A frosted translucent panel over a visible background.','Hard edges, strong outlines, and an offset solid shadow.','Soft inset and raised surfaces; production controls still need clear boundaries.','Material-like controls and depth cues that suggest physical objects.','Serif hierarchy, measured rules, and a reading-led composition.','Simple filled shapes with little reliance on depth.','A compact interpretation of filled controls and purposeful elevation.','Subtle layering, rounded controls, and restrained material treatment.','Soft inflated surfaces with broad highlights and inner shading.','A restrained luminous color field behind otherwise clear controls.','Modular blocks with aligned boundaries and consistent internal spacing.','Technical labels, square geometry, and a deliberate utility accent.','A strong black-and-white hierarchy with no hue dependency.','Warm print-like tones and a simple period-inspired type treatment.','Metallic-looking chrome, compact proportions, and a bright digital accent.','A dark technical surface with luminous accents and clipped geometry.','Monospace text, explicit labels, and a command-like visual rhythm.','Stepped edges and hard shadows without smoothing the visual structure.','Floating layered planes and gentle separation from the surrounding field.','Asymmetric curves and softened natural tones.','Light, practical surfaces and a restrained warm-neutral palette.','Geometric composition, strong basic forms, and primary accents.','Sparse composition, fine rules, and deliberate breathing room.'];$('#style-direction').onchange=e=>{$('#style-stage').dataset.direction=e.target.value;$('#style-count').textContent=(e.target.selectedIndex+1)+' / '+e.target.options.length;$('#style-explanation').textContent=descriptions[e.target.selectedIndex];$('#style-result').textContent='The same fields, hierarchy, and action are preserved. Verify the selected direction in your actual product context.';};$('#style-form').onsubmit=e=>{e.preventDefault();$('#style-result').textContent='“'+$('#style-name').value+'” saved for '+$('#style-access').value.toLowerCase()+' in this local specimen.';};$('#style-form').onreset=()=>$('#style-result').textContent='Example form reset. The selected visual direction is preserved.';},
  "usage": "Hold content and behavior constant while comparing surface, typography, color, edge, and elevation choices. These are illustrative interpretations of the handbook’s 26 labels; named platform styles are not official replicas, native material implementations, or complete design systems. The default remains neutral.",
  "steps": [
    "Choose Minimalism, Swiss, Editorial, and one expressive direction.",
    "Edit the project name and save without changing the task.",
    "Inspect focus, input boundaries, and readability in each direction before adapting it."
  ],
  "accessibility": [
    "Native labels, inputs, selects, and buttons remain the same across directions.",
    "Visible focus is preserved.",
    "Stylistic comparison is not a contrast or conformance certification; verify the selected palette and environment."
  ],
  "performance": [
    "Styles change on selection only; glass/blur appears only in the selected specimen.",
    "No background animation or external assets."
  ],
  "principles": [
    {
      "title": "A style is a set of decisions",
      "body": "Compare meaningful differences on the same task instead of confusing a new palette with a complete design system."
    }
  ],
  "related": [
    "surface-hierarchy",
    "type-scale",
    "tool-system-selector"
  ],
  "sources": [
    "https://developer.apple.com/design/human-interface-guidelines/",
    "https://m3.material.io/",
    "https://fluent2.microsoft.design/",
    "https://www.w3.org/WAI/WCAG22/quickref/"
  ]
}
];
