// Self-contained, editable specimens. Setup functions are serialized into standalone previews.
export const accessibilityDemos = [
{
  "id": "keyboard-focus",
  "category": "accessibility",
  "title": "Keyboard & focus",
  "summary": "Complete a short form and dialog flow without using a pointer.",
  "tags": [
    "keyboard",
    "focus",
    "dialog"
  ],
  "html": "<div class=\"focus-lab stack\"><div class=\"row focus-heading\"><span class=\"eyebrow\">EVERY ACTION, WITH A KEY</span><span class=\"tag\">Tab ↹</span></div><div class=\"panel stack\"><label for=\"focus-name\">1. Project name<input id=\"focus-name\" placeholder=\"A thoughtful interface\" autocomplete=\"off\"></label><label for=\"focus-type\">2. Project type<select id=\"focus-type\"><option>Website</option><option>Mobile app</option><option>Design system</option></select></label><button class=\"btn btn-primary\" id=\"focus-review\">3. Review project ↗</button></div><div class=\"focus-readout\"><span class=\"muted\">Currently focused</span><output id=\"focus-output\" aria-live=\"polite\">Focus the preview, then use Tab</output></div><dialog id=\"focus-dialog\" aria-labelledby=\"focus-dialog-title\"><form method=\"dialog\"><h2 id=\"focus-dialog-title\" tabindex=\"-1\">Review your project</h2><p id=\"focus-summary\"></p><div class=\"row\"><button class=\"btn\" value=\"cancel\">Back</button><button class=\"btn btn-primary\" value=\"create\">Create project</button></div></form></dialog><p class=\"muted\" id=\"focus-result\" role=\"status\">DOM order follows the visual order. No positive tabindex is used.</p></div>",
  "css": ".focus-lab{max-width:420px;margin:auto}.focus-heading{justify-content:space-between}.focus-lab label{display:grid;gap:8px}.focus-readout{display:grid;gap:5px;padding:15px 18px;border:1px dashed var(--line);border-radius:10px}.focus-readout output{font-size:12px;color:var(--accent)}.focus-lab dialog{padding:28px;width:370px}.focus-lab dialog h2{font-size:24px}.focus-lab dialog p{font-size:13px}.focus-lab :focus-visible{outline:3px solid var(--accent);outline-offset:5px}.focus-lab #focus-result{margin:0}" + `
.focus-readout { border-inline-start:3px solid var(--ink);padding-inline-start:10px; }
.focus-lab .panel { border-radius:4px; }
.focus-lab :focus-visible { outline-offset:5px; }
`,
  "setup": function(){
    const controller=new AbortController(),options={signal:controller.signal};
    const dialog=$('#focus-dialog'),open=$('#focus-review');
    document.addEventListener('focusin',event=>{
      if(event.target.id==='focus-output')return;
      const label=event.target.labels?.[0]?.childNodes[0]?.textContent||event.target.getAttribute?.('aria-label')||event.target.textContent?.trim().slice(0,45);
      $('#focus-output').textContent=label||event.target.tagName;
    },options);
    open.addEventListener('click',()=>{
      const name=$('#focus-name').value.trim()||'Untitled project';$('#focus-summary').textContent=name+' · '+$('#focus-type').value;
      dialog.returnValue='';dialog.showModal();$('#focus-dialog-title').focus();
    },options);
    dialog.addEventListener('close',()=>{
      $('#focus-result').textContent=dialog.returnValue==='create'?'Project created in the local example. Focus returns to Review.':'Review closed. The form values are preserved.';open.focus();
    },options);
    function destroy(){controller.abort();if(dialog.open)dialog.close();}
    addEventListener('pagehide',destroy,{once:true,signal:controller.signal});return destroy;
  },
  "usage": "Treat focus as part of the task flow rather than only an outline style. Use a sensible initial focus target, preserve a logical DOM order, and return focus to the opener or another appropriate location after dismissal.",
  "steps": [
    "Focus the preview and use Tab to move through the fields.",
    "Open Review with Enter and use Tab/Shift+Tab inside the dialog.",
    "Close with Escape and verify focus returns to Review."
  ],
  "accessibility": [
    "Native inputs and dialog provide baseline keyboard behavior.",
    "A visible focus ring and a named dialog with deliberate initial focus.",
    "No positive tabindex values."
  ],
  "performance": [
    "Focus changes update one small text output."
  ],
  "principles": [
    {
      "title": "Focus tells the story",
      "body": "Focus helps people understand where they are, what opened, and where they can continue."
    }
  ],
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/",
    "https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html"
  ]
},
{
  "id": "contrast-lab",
  "category": "accessibility",
  "title": "Contrast lab",
  "summary": "Calculate the actual relative-luminance contrast of two solid sRGB colors.",
  "tags": [
    "contrast",
    "color",
    "wcag"
  ],
  "featured": true,
  "html": "<div class=\"contrast-lab stack\"><div class=\"row contrast-inputs\"><label for=\"contrast-fg\">Text color<input type=\"color\" id=\"contrast-fg\" value=\"#27272a\"></label><label for=\"contrast-bg\">Background<input type=\"color\" id=\"contrast-bg\" value=\"#ffffff\"></label><button class=\"btn\" id=\"contrast-reset\">Reset</button></div><div class=\"contrast-specimen\"><span>Text on a surface.</span><p>Design for the person on the other side of the screen.</p><small>Normal text · 14 px</small></div><div class=\"contrast-result\"><div><span class=\"eyebrow\">CONTRAST RATIO</span><strong id=\"contrast-ratio\">—</strong></div><div class=\"contrast-checks\"><span id=\"contrast-normal\"></span><span id=\"contrast-large\"></span><span id=\"contrast-aaa\"></span></div></div><p class=\"muted\" id=\"contrast-status\" role=\"status\"></p></div>",
  "css": ".contrast-lab{max-width:450px;margin:auto}.contrast-inputs{justify-content:space-between;align-items:end}.contrast-inputs label{display:grid;gap:8px;font-size:11px}.contrast-inputs input{width:92px;height:44px}.contrast-specimen{padding:30px;border:1px solid #dce2d9;border-radius:var(--radius);background:var(--sample-bg,#fff);color:var(--sample-fg,#27272a)}.contrast-specimen>span{font-size:31px;font-weight:650;letter-spacing:-1px;line-height:1.15;display:block;margin-bottom:20px}.contrast-specimen p{font-size:14px;line-height:1.7}.contrast-specimen small{font-size:11px}.contrast-result{display:flex;justify-content:space-between;gap:20px;align-items:center;border-top:1px solid var(--line);padding-top:18px}.contrast-result strong{display:block;font-size:35px;letter-spacing:-1px;font-variant-numeric:tabular-nums}.contrast-checks{display:grid;gap:6px;font-size:11px}.contrast-checks span[data-pass=\"true\"]{color:var(--accent)}.contrast-checks span[data-pass=\"false\"]{color:var(--danger)}@media(max-width:340px){.contrast-specimen{padding:22px}.contrast-inputs input{width:74px}.contrast-result strong{font-size:28px}}" + `
.contrast-specimen { border-radius:3px; }
.contrast-result { font-variant-numeric:tabular-nums; }
.contrast-checks { border-block-start:1px solid var(--line);padding-block-start:10px; }
`,
  "setup": function(){const luminance=hex=>{const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;};const update=()=>{const fg=$('#contrast-fg').value,bg=$('#contrast-bg').value,a=luminance(fg),b=luminance(bg),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);$('.contrast-specimen').style.setProperty('--sample-fg',fg);$('.contrast-specimen').style.setProperty('--sample-bg',bg);$('#contrast-ratio').textContent=ratio.toFixed(2)+':1';[["normal",4.5,"AA normal"],["large",3,"AA large"],["aaa",7,"AAA normal"]].forEach(([id,minimum,label])=>{const pass=ratio>=minimum,node=$('#contrast-'+id);node.dataset.pass=pass;node.textContent=(pass?'✓ ':'× ')+label;});$('#contrast-status').textContent=(ratio>=4.5?'Meets':'Does not meet')+' the AA threshold for normal text. This result applies only to this solid color pair.';};$('#contrast-fg').oninput=update;$('#contrast-bg').oninput=update;$('#contrast-reset').onclick=()=>{$('#contrast-fg').value='#27272a';$('#contrast-bg').value='#ffffff';update();};update();},
  "usage": "Measure the rendered foreground/background pair rather than evaluating a color alone. This calculator handles two opaque sRGB colors. Gradients, transparency, imagery, and state-dependent backgrounds require inspection of their actual combinations.",
  "steps": [
    "Change the text and background colors.",
    "Inspect the ratio and AA/AAA labels.",
    "Try nearly identical colors, then reset."
  ],
  "accessibility": [
    "Results use text and symbols rather than color alone.",
    "Thresholds shown: normal AA 4.5:1, qualifying large AA 3:1, normal AAA 7:1.",
    "The unrounded ratio determines the result. Low contrast can intentionally be created for comparison."
  ],
  "performance": [
    "A small calculation over three color channels runs only on input."
  ],
  "principles": [
    {
      "title": "Measure the pair",
      "body": "A token value alone cannot prove readability without its background and context."
    }
  ],
  "sources": [
    "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
    "https://www.w3.org/TR/WCAG22/#dfn-relative-luminance"
  ]
},
{
  "id": "target-size-lab",
  "category": "accessibility",
  "title": "Comfortable targets",
  "summary": "Compare the visible glyph with the actual area that accepts a tap or click.",
  "tags": [
    "touch",
    "target-size",
    "motor"
  ],
  "html": "<div class=\"target-lab stack\"><div><label class=\"row\" for=\"target-size\">Target size <output id=\"target-size-value\">44 × 44 px</output></label><input id=\"target-size\" type=\"range\" min=\"20\" max=\"60\" value=\"44\" step=\"2\"></div><label class=\"row\"><input type=\"checkbox\" id=\"target-guides\" checked> Show hit areas</label><div class=\"target-stage\" data-guides=\"true\"><div class=\"target-buttons\"><button aria-label=\"Add to favorites\" data-label=\"Favorite\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"><path d=\"m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z\"/></svg></button><button aria-label=\"Add item\" data-label=\"Add\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"><path d=\"M12 4v16M4 12h16\"/></svg></button><button aria-label=\"Open details\" data-label=\"Open\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"><path d=\"M4 12h16m-6-6 6 6-6 6\"/></svg></button></div><p id=\"target-hit\" class=\"muted\" role=\"status\">Try a tap. The icon stays 20 px.</p></div><div class=\"panel target-note\"><strong id=\"target-verdict\">44 px — comfortable project default</strong><p class=\"muted\">WCAG 2.2 AA: 24×24 CSS px, with exceptions such as sufficient spacing. Retouch uses 44 px as a comfort guideline.</p></div></div>",
  "css": ".target-lab{max-width:440px;margin:auto}.target-lab>div:first-child input{width:100%}.target-lab>div:first-child label{justify-content:space-between}.target-stage{text-align:center;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:35px 20px}.target-buttons{display:flex;justify-content:center;gap:18px;min-height:60px;align-items:center;margin-bottom:20px}.target-buttons button{width:var(--target,44px);height:var(--target,44px);min-height:var(--target,44px);min-width:var(--target,44px);padding:0;display:grid;place-items:center;border:1px solid transparent;border-radius:8px;background:transparent}.target-stage[data-guides=\"true\"] button{border:1px dashed var(--accent);background:var(--accent-soft)}.target-buttons svg{width:20px;height:20px;color:var(--accent)}.target-note{padding:16px}.target-note strong{font-size:12px}.target-note p{font-size:11px;margin:8px 0 0}.target-stage p{margin:0}.target-lab output{font-size:11px;font-weight:400}" + `
.target-stage { background-image:repeating-linear-gradient(90deg,transparent 0 19px,var(--line) 19px 20px); }
.target-note { font-family:ui-monospace,monospace; }
.target-lab .panel { border-radius:4px; }
`,
  "setup": function(){const update=()=>{const size=Number($('#target-size').value);$('.target-buttons').style.setProperty('--target',size+'px');$('#target-size-value').textContent=size+' × '+size+' px';$('#target-verdict').textContent=size>=44?size+' px — comfortable project default':size>=24?size+' px — meets size threshold, check spacing and context':size+' px — below size threshold; evaluate applicable exceptions';};$('#target-size').oninput=update;$('#target-guides').onchange=e=>$('.target-stage').dataset.guides=e.target.checked;let count=0;$$('.target-buttons button').forEach(b=>b.onclick=()=>{$('#target-hit').textContent=b.dataset.label+' activated · '+(++count)+' successful taps';});$$('.target-buttons svg').forEach(s=>s.setAttribute('aria-hidden','true'));update();},
  "usage": "Keep a comfortable target and sufficient spacing even when an icon is visually small. The intentionally small sizes in this comparison are not production defaults. WCAG AA minimum sizing includes exceptions; the project’s 44 px guideline is a separate comfort choice.",
  "steps": [
    "Reduce the target to 20 px and try the three actions.",
    "Return to 44 px without enlarging the glyph.",
    "Hide the hit-area guides and compare appearance with behavior."
  ],
  "accessibility": [
    "Decorative icons and named buttons.",
    "The example does not claim every target under 44 px fails WCAG AA.",
    "Spacing and applicable exceptions need contextual review."
  ],
  "performance": [
    "Sizes update only on input; no polling or timers."
  ],
  "principles": [
    {
      "title": "A generous invisible layer",
      "body": "Whitespace can create a more comfortable interaction area without enlarging the symbol."
    }
  ],
  "sources": [
    "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum",
    "https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html"
  ]
},
{
  "id": "reduced-motion",
  "category": "accessibility",
  "title": "Motion, on your terms",
  "summary": "Reduce visual travel while keeping the task result and feedback clear.",
  "tags": [
    "reduced-motion",
    "preferences",
    "animation"
  ],
  "html": "<div class=\"reduce-lab stack\"><div class=\"row\"><span class=\"eyebrow\">SAME ACTION. LESS TRAVEL.</span><span class=\"tag\" id=\"reduce-os\">System</span></div><label class=\"row\"><input type=\"checkbox\" id=\"reduce-choice\"> Reduce motion for this example</label><div class=\"reduce-stage\"><div class=\"reduce-track\"><div id=\"reduce-object\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"m5 12 4 4L19 6\"/></svg></div></div><h2 id=\"reduce-title\">Ready to complete.</h2><p class=\"muted\" id=\"reduce-description\">Try the same state change with and without motion.</p></div><div class=\"row\"><button class=\"btn btn-primary\" id=\"reduce-run\">Complete task</button><button class=\"btn\" id=\"reduce-reset\">Reset</button></div><p id=\"reduce-status\" class=\"muted\" role=\"status\"></p></div>",
  "css": ".reduce-lab{max-width:430px;margin:auto}.reduce-stage{text-align:center;border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);padding:28px 24px}.reduce-track{height:78px;position:relative;display:flex;align-items:center;margin:0 auto 28px;max-width:220px;border-bottom:1px dashed var(--line)}#reduce-object{width:48px;height:48px;background:var(--accent-soft);border:1px solid var(--line);color:var(--accent);border-radius:14px;display:grid;place-items:center;transform:translateX(0)}#reduce-object svg{width:24px;height:24px;opacity:.35}.reduce-stage h2{font-size:24px;margin-bottom:8px}.reduce-stage p{margin:0}.reduce-lab .row{justify-content:space-between}#reduce-status{margin:0;font-size:11px}" + `
.reduce-stage { border-radius:3px; }
.reduce-track { background-image:radial-gradient(var(--line) 1px,transparent 1px);background-size:10px 10px; }
.reduce-lab>.row { border-block-start:1px solid var(--line);padding-block-start:8px; }
`,
  "setup": function(){
    const controller=new AbortController(),options={signal:controller.signal};
    const os=matchMedia('(prefers-reduced-motion:reduce)'),track=$('.reduce-track'),object=$('#reduce-object');
    let done=false,cancel=null,disposed=false;
    const preferred=()=>$('#reduce-choice').checked||os.matches||!motionAllowed();
    function label(){
      $('#reduce-os').textContent=os.matches?'OS: reduce':'OS: no preference';
      $('#reduce-status').textContent=preferred()?'State changes immediately, without a large translation.':'The transition uses a short, cancellable spring.';
    }
    function render(animate=false){
      if(disposed)return;cancel?.();cancel=null;
      const position=done?Math.max(0,track.clientWidth-48):0;
      object.querySelector('svg').style.opacity=done?'1':'.35';
      $('#reduce-title').textContent=done?'Task complete.':'Ready to complete.';
      $('#reduce-description').textContent=done?'The result stays clear regardless of motion preference.':'Try the same state change with and without motion.';
      $('#reduce-run').textContent=done?'Mark incomplete':'Complete task';
      const write=value=>{object.dataset.position=String(value);object.style.transform='translateX('+value+'px)';};
      if(animate&&!preferred()&&document.documentElement.dataset.paused!=='true')cancel=spring({from:Number(object.dataset.position||0),to:position,stiffness:240,damping:24,onUpdate:write});
      else write(position);
      label();
    }
    function set(value){done=value;render(true);announce(done?'Task complete':'Task reset');}
    $('#reduce-run').addEventListener('click',()=>set(!done),options);$('#reduce-reset').addEventListener('click',()=>set(false),options);
    $('#reduce-choice').addEventListener('change',()=>render(),options);
    const preferenceChange=()=>render();
    if(os.addEventListener)os.addEventListener('change',preferenceChange);else os.addListener?.(preferenceChange);
    addEventListener('message',event=>{if(event.source===parent&&event.data?.type==='retouch-settings')render();},options);
    addEventListener('retouch-visibility',()=>render(),options);
    const observer=typeof ResizeObserver==='function'?new ResizeObserver(()=>render()):null;
    if(observer)observer.observe(track);else addEventListener('resize',preferenceChange,options);
    function destroy(){if(disposed)return;disposed=true;cancel?.();cancel=null;observer?.disconnect();controller.abort();if(os.removeEventListener)os.removeEventListener('change',preferenceChange);else os.removeListener?.(preferenceChange);}
    addEventListener('pagehide',destroy,{once:true,signal:controller.signal});render();return destroy;
  },
  "usage": "Reduced motion should preserve information and function. Change the same state with less travel or an immediate update, retain clear text feedback, and respect the system preference in JavaScript as well as CSS.",
  "steps": [
    "Complete the task to inspect the spring.",
    "Enable Reduce motion and repeat the action.",
    "Enable reduced motion in the gallery toolbar or device settings."
  ],
  "accessibility": [
    "The local checkbox cannot force full motion when the system requests reduction.",
    "Labels and status communicate the result independently of movement."
  ],
  "performance": [
    "The previous spring is cancelled before a new state starts.",
    "No continuous idle loop."
  ],
  "principles": [
    {
      "title": "Preserve the meaning",
      "body": "Reduce translation and scale while retaining the information that an action changed state."
    }
  ],
  "sources": [
    "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion",
    "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html"
  ]
}
];

const accessibilityHeights={'keyboard-focus':[540,700],'contrast-lab':[500,660],'target-size-lab':[480,640],'reduced-motion':[520,680]};
for (const demo of accessibilityDemos) {
  [demo.cardHeight,demo.previewHeight]=accessibilityHeights[demo.id];
  demo.css += `
    .focus-lab,.contrast-lab,.target-lab,.reduce-lab{width:100%;overflow-wrap:anywhere}
    .focus-lab label,.contrast-inputs label,.target-lab label,.reduce-lab label{font-size:12px;line-height:1.55}
    .focus-lab .btn,.contrast-lab .btn,.reduce-lab .btn{font-size:12px;min-height:44px}
    .focus-lab input,.focus-lab select{font-size:16px;min-height:44px}
    .focus-lab .panel{border-radius:22px;padding:22px}.focus-lab .focus-readout{border-style:solid;border-radius:16px;background:var(--surface-2)}
    .focus-lab dialog{padding:24px;border-radius:24px;max-height:calc(100dvh - 32px);overflow:auto}.focus-lab dialog .row{gap:10px}.focus-lab #focus-result{font-size:12px;line-height:1.65}
    .contrast-inputs{gap:12px;flex-wrap:wrap}.contrast-inputs input{width:82px}.contrast-specimen{padding:28px;border-radius:24px}.contrast-specimen>span{font-size:28px;letter-spacing:-.7px;line-height:1.2}.contrast-specimen small{font-size:11px}
    .contrast-result{flex-wrap:wrap;gap:16px}.contrast-result strong{font-size:34px}.contrast-checks{font-size:12px;line-height:1.5}.contrast-lab #contrast-status{font-size:12px;line-height:1.65;margin:0}
    .target-stage,.reduce-stage{border-radius:24px}.target-stage{padding:28px 16px}.target-note{border-radius:18px;padding:18px}.target-note strong{font-size:12px}.target-note p{font-size:12px;line-height:1.65}.target-lab output{font-size:12px}.target-lab>label,.reduce-lab>label{min-height:44px}
    .target-lab input[type=range]{min-height:44px}.target-buttons{gap:18px}.target-stage p{font-size:12px;line-height:1.65}
    .reduce-stage h2{font-size:24px;letter-spacing:-.6px}.reduce-stage p,#reduce-status{font-size:12px;line-height:1.65}.reduce-lab .eyebrow,.reduce-lab .tag{font-size:11px;line-height:1.5}
    @media(max-width:360px){.focus-lab .panel{padding:18px}.contrast-specimen{padding:22px}.contrast-inputs{gap:10px}.contrast-inputs input{width:68px}.contrast-specimen>span{font-size:25px}.contrast-result strong{font-size:29px}.reduce-stage{padding:24px 18px}.reduce-lab .row>.btn{flex:1}.target-buttons{gap:14px}}
  `;
}
