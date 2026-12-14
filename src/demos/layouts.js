// Standalone specimens: setup functions use only the shared demo runtime and browser APIs.
export const layoutDemos = [
  {
    id: "dashboard-shell",
    category: "layouts",
    title: "Dashboard shell",
    summary: "An adaptive sidebar keeps navigation close while protecting the working area.",
    tags: [
      "sidebar",
      "responsive",
      "navigation",
      "dashboard"
    ],
    featured: true,
    html: "<div class=\"dash-shell\"><aside class=\"dash-side\"><div class=\"dash-brand\"><span class=\"dash-mark\">r.</span><strong>Studio</strong></div><button class=\"dash-collapse\" type=\"button\" aria-expanded=\"true\" aria-controls=\"dash-nav\" aria-label=\"Collapse sidebar\">⇤</button><nav id=\"dash-nav\" aria-label=\"Workspace navigation\"><button data-section=\"Overview\" aria-current=\"page\"><span aria-hidden=\"true\">◫</span><span>Overview</span></button><button data-section=\"Projects\"><span aria-hidden=\"true\">▦</span><span>Projects</span></button><button data-section=\"Activity\"><span aria-hidden=\"true\">↗</span><span>Activity</span></button></nav><div class=\"dash-person\"><span>VA</span><small>Vallian<br><span class=\"muted\">Personal workspace</span></small></div></aside><section class=\"dash-main\"><div class=\"dash-top\"><span class=\"eyebrow\">WORKSPACE / <span id=\"dash-crumb\">OVERVIEW</span></span><span class=\"dash-dot\" title=\"Local sample data\"></span></div><h2 id=\"dash-title\">Workspace overview</h2><p class=\"muted\" id=\"dash-description\">Your current projects in one place.</p><div class=\"dash-stats\"><div><small class=\"muted\">Active projects</small><strong>3</strong><span>Local project sample</span></div><div><small class=\"muted\">Completed</small><strong>1</strong><span>Ready for review</span></div></div><div class=\"dash-list\"><div><strong id=\"dash-list-title\">Recent projects</strong><span class=\"tag\" id=\"dash-count\">3 items</span></div><ul id=\"dash-items\"><li><span class=\"dash-project-icon\">M</span><span>Moneta<br><small class=\"muted\">Wallet experience</small></span><span class=\"dash-status\">In progress</span></li><li><span class=\"dash-project-icon\">R</span><span>Retouch UI<br><small class=\"muted\">Design library</small></span><span class=\"dash-status\">In progress</span></li><li><span class=\"dash-project-icon\">A</span><span>Atlas<br><small class=\"muted\">Product exploration</small></span><span class=\"dash-status\">Review</span></li></ul></div><small class=\"muted\">Layout specimen · illustrative data</small></section></div>",
    css: ".dash-shell{display:grid;grid-template-columns:150px minmax(0,1fr);border:1px solid var(--line);border-radius:16px;overflow:hidden;background:var(--surface);width:100%;max-width:820px;text-align:left}.dash-side{background:var(--surface-2);padding:19px 12px;position:relative;border-right:1px solid var(--line)}.dash-brand{display:flex;align-items:center;gap:9px;padding:0 6px 28px}.dash-mark{background:var(--ink);color:var(--surface);border-radius:8px;width:28px;height:28px;display:grid;place-items:center;font-size:20px;font-weight:700}.dash-collapse{border:0!important;background:transparent!important;position:absolute;right:4px;top:54px;min-height:32px!important;width:32px;padding:0!important;color:var(--muted)}.dash-side nav{display:grid;gap:6px;margin-top:12px}.dash-side nav button{display:flex;align-items:center;gap:12px;text-align:left;border:0;background:transparent;color:var(--muted);padding:10px 12px;border-radius:7px;min-height:44px;font-size:12px;white-space:nowrap}.dash-side nav button[aria-current]{background:var(--accent-soft);color:var(--accent);font-weight:600}.dash-side nav button>span:first-child{font-size:18px}.dash-person{display:flex;gap:8px;align-items:center;margin-top:58px}.dash-person>span{font-size:11px;background:var(--surface);border:1px solid var(--line);border-radius:50%;width:30px;height:30px;display:grid;place-items:center;flex-shrink:0}.dash-person small{font-size:10px;line-height:1.6}.dash-main{padding:24px;min-width:0}.dash-top{display:flex;justify-content:space-between;align-items:center}.dash-top .eyebrow{font-size:9px}.dash-dot{width:6px;height:6px;background:#3e8d61;border-radius:50%}.dash-main h2{font-size:clamp(20px,3vw,28px);letter-spacing:-.7px;margin:22px 0 5px}.dash-main>p{font-size:11px;margin:0 0 22px;max-width:320px}.dash-stats{display:grid;grid-template-columns:1fr 1fr;gap:12px}.dash-stats>div{padding:14px;border:1px solid var(--line);border-radius:10px;display:grid;gap:7px}.dash-stats small{font-size:10px}.dash-stats strong{font-size:29px;font-weight:550;letter-spacing:-1px}.dash-stats span{font-size:9px;color:var(--accent)}.dash-list{margin:24px 0 14px}.dash-list>div{display:flex;justify-content:space-between;font-size:11px;align-items:center}.dash-list .tag{font-size:9px}.dash-list ul{list-style:none;padding:0;margin:10px 0}.dash-list li{display:flex;gap:10px;align-items:center;padding:11px 0;border-top:1px solid var(--line);font-size:11px}.dash-project-icon{width:28px;height:28px;border:1px solid var(--line);border-radius:7px;display:grid;place-items:center;background:var(--surface-2);font-size:11px}.dash-list li small{font-size:9px}.dash-status{margin-left:auto;color:var(--muted);font-size:9px}.dash-main>small{font-size:9px}.dash-shell.collapsed{grid-template-columns:58px minmax(0,1fr)}.dash-shell.collapsed .dash-side{padding:19px 7px}.dash-shell.collapsed .dash-brand{padding-left:7px}.dash-shell.collapsed .dash-brand strong,.dash-shell.collapsed nav button>span:last-child,.dash-shell.collapsed .dash-person small{display:none}.dash-shell.collapsed nav button{padding:10px 11px}.dash-shell.collapsed .dash-collapse{right:13px}.dash-shell.collapsed .dash-person{justify-content:center}@media(max-width:420px){.dash-main{padding:16px}.dash-status{display:none}.dash-stats{gap:8px}.dash-stats>div{padding:10px}.dash-main h2{font-size:21px}.dash-main>p{font-size:10px}}\n/* Each layout keeps its working controls in every preview. */\n\n.dash-shell,.editorial,.md-shell,.settings-demo,.product-demo,.mobile-demo{width:100%;min-width:0;border-radius:18px;box-shadow:0 4px 20px #00000004}.dash-shell h2,.settings-demo h2,.md-detail h2,.product-info h2,.mobile-demo h2{font-weight:620;letter-spacing:-.045em;line-height:1.15}.dash-main>p,.settings-demo header>p,.product-copy,.md-detail>p{font-size:14px;line-height:1.75}.dash-shell .eyebrow,.editorial .eyebrow,.settings-demo .eyebrow,.product-demo .eyebrow,.mobile-demo .eyebrow{font-size:10px;letter-spacing:.08em}.settings-demo .btn,.product-demo .btn,.mobile-demo .btn{min-height:44px;font-size:13px}.dash-shell,.md-shell,.settings-demo,.product-demo,.mobile-demo{color:var(--ink);background:var(--surface)}\n\n@media(max-width:900px),(pointer:coarse){input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]),select,textarea{font-size:16px!important}button:not(.ws-node):not(.te-key),summary{min-height:44px}input[type=range]{min-height:36px}}\n@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}\n.dash-shell{max-width:900px;grid-template-columns:168px minmax(0,1fr)}.dash-side{padding:22px 14px}.dash-brand{font-size:14px}.dash-mark{width:32px;height:32px;border-radius:10px;font-size:19px}.dash-collapse{min-width:36px;min-height:36px;font-size:17px}.dash-side nav button{min-height:44px;padding:11px 10px;font-size:13px;border-radius:9px;gap:10px}.dash-side nav button[aria-current]{background:var(--surface);box-shadow:0 1px 3px #00000005}.dash-person small{font-size:11px;line-height:1.6}.dash-main{padding:28px;min-width:0}.dash-top{font-size:10px}.dash-main h2{font-size:29px;margin:24px 0 10px}.dash-main>p{margin:0}.dash-stats{margin:26px 0;gap:14px}.dash-stats>div{border:1px solid var(--line);border-radius:12px;padding:18px}.dash-stats small{font-size:12px}.dash-stats strong{font-size:32px;letter-spacing:-.045em;font-weight:550}.dash-stats>div>span{font-size:11px}.dash-list>div>strong{font-size:13px;font-weight:600}.dash-list li{gap:12px;padding:16px 0;min-width:0;font-size:13px}.dash-project-icon{width:34px;height:34px;border-radius:10px;flex-shrink:0}.dash-project-copy{flex:1;min-width:0}.dash-project-copy strong{display:block;font-size:13px;font-weight:550;line-height:1.5;overflow-wrap:anywhere}.dash-project-copy small{display:block;font-size:11px;line-height:1.6;margin-top:3px}.dash-status{font-size:10px;padding:5px 8px;border-radius:999px;flex-shrink:0}.dash-main>small{display:block;margin-top:24px;font-size:11px}.dash-shell.collapsed{grid-template-columns:64px minmax(0,1fr)}@media(max-width:560px){.dash-shell,.dash-shell.collapsed{display:block}.dash-side{padding:14px 16px;background:var(--surface-2);border-right:0;border-bottom:1px solid var(--line);display:block}.dash-brand{display:flex;gap:9px;margin:0 0 12px}.dash-shell.collapsed .dash-brand strong{display:block}.dash-collapse,.dash-person{display:none}.dash-side nav{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:0}.dash-side nav button{justify-content:center;gap:6px;padding:10px 6px;font-size:12px}.dash-shell.collapsed .dash-side nav button span:last-child{display:inline}.dash-side nav button>span:first-child{font-size:16px}.dash-main{padding:22px 18px}.dash-main h2{font-size:27px;margin-top:18px}.dash-stats{margin:22px 0;gap:10px}.dash-stats>div{padding:14px}.dash-stats strong{font-size:28px}.dash-list li{gap:10px}.dash-status{font-size:9px;padding:5px 6px}.dash-project-copy strong{font-size:12px}}\n\n@media(max-width:900px),(pointer:coarse){input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]),select,textarea{font-size:16px!important}button:not(.ws-node):not(.te-key),summary{min-height:44px}input[type=range]{min-height:36px}}\n@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}\n" + `
.dash-shell { border-radius:6px; }
.dash-stats { font-variant-numeric:tabular-nums; }
.dash-top h2 { font-size:clamp(22px,4vw,38px);letter-spacing:-.06em; }
`,
    setup: function(){
  const shell=$('.dash-shell'),toggle=$('.dash-collapse');
  function collapse(value){shell.classList.toggle('collapsed',value);toggle.setAttribute('aria-expanded',String(!value));toggle.setAttribute('aria-label',value?'Expand sidebar':'Collapse sidebar');toggle.textContent=value?'→':'←';}
  toggle.addEventListener('click',()=>collapse(!shell.classList.contains('collapsed')));
  const projects=[['M','Moneta','Wallet experience','In progress'],['R','Retouch UI','Design library','In progress'],['A','Atlas','Product exploration','Review']],activity=[['R','Keyboard review completed','Retouch UI · 12 min ago','Reviewed'],['M','Wallet layout updated','Moneta · 35 min ago','Updated'],['A','Prototype ready','Atlas · 1 hour ago','Ready']];
  const pages={Overview:{title:'Workspace overview',description:'A clear view of what is moving and what needs attention.',list:'Continue working',items:projects.slice(0,2)},Projects:{title:'All projects',description:'Three local projects, with their current stage kept in view.',list:'Project index',items:projects},Activity:{title:'Recent activity',description:'A small local activity feed. No team events are sent.',list:'Latest updates',items:activity}};
  function show(section){const page=pages[section];$$('#dash-nav button').forEach(button=>{if(button.dataset.section===section)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');});$('#dash-title').textContent=page.title;$('#dash-description').textContent=page.description;$('#dash-list-title').textContent=page.list;$('#dash-crumb').textContent=section.toUpperCase();$('#dash-count').textContent=page.items.length+' items';const list=$('#dash-items');list.replaceChildren();page.items.forEach(([initial,title,description,state])=>{const row=document.createElement('li'),mark=document.createElement('span'),copy=document.createElement('span'),name=document.createElement('strong'),detail=document.createElement('small'),status=document.createElement('span');mark.className='dash-project-icon';mark.textContent=initial;name.textContent=title;detail.className='muted';detail.textContent=description;copy.className='dash-project-copy';copy.append(name,detail);status.className='dash-status';status.textContent=state;row.append(mark,copy,status);list.append(row);});}
  $$('#dash-nav button').forEach(button=>{button.setAttribute('aria-label',button.dataset.section);button.addEventListener('click',()=>{show(button.dataset.section);announce(button.dataset.section+' section opened.');});});show('Overview');
},
    usage: "Use this shell for applications with several primary destinations and sustained work. The sidebar preserves location, while the content area prioritizes the current task. Collapse it when horizontal space is limited.",
    steps: [
      "Select Overview, Projects, or Activity to change context.",
      "Collapse and expand the sidebar with its arrow control.",
      "Reduce preview width to inspect content space and navigation labels.",
      "Compare Projects and Activity; the selected destination shows a different local dataset."
    ],
    accessibility: [
      "The navigation landmark is named and uses aria-current for the active destination.",
      "Icon controls retain accessible names when visual labels are hidden.",
      "Primary content remains understandable without status colors."
    ],
    performance: [
      "CSS grid controls the sidebar without dependencies.",
      "All sample data is local; there is no polling or network request."
    ],
    principles: [
      {
        "title": "Persistent context",
        "body": "The active destination and workspace identity remain visible."
      },
      {
        "title": "Information hierarchy",
        "body": "The title, summary, and activity list establish a clear reading order."
      }
    ],
    related: [
      "master-detail",
      "mobile-navigation"
    ],
    sources: [
      "https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/"
    ],
    cardHeight: 520,
    previewHeight: 740
  },
  {
    id: "editorial-layout",
    category: "layouts",
    title: "Editorial rhythm",
    summary: "Adjust typography and spacing density while preserving a readable editorial rhythm.",
    tags: [
      "typography",
      "swiss",
      "editorial",
      "density"
    ],
    html: "<div class=\"editorial\"><div class=\"editorial-tools\"><span class=\"eyebrow\">THE STUDIO JOURNAL</span><label>Density <select id=\"article-density\"><option value=\"relaxed\">Relaxed</option><option value=\"compact\">Compact</option></select></label><button type=\"button\" id=\"article-reading\" aria-pressed=\"false\">Reading view</button></div><article><div class=\"editorial-kicker\"><span>DESIGN NOTES / 001</span><span>4 MIN READ</span></div><h2>Layout &amp;<br>typography</h2><p class=\"editorial-lede\">A specimen for reading rhythm and density.</p><div class=\"editorial-art\" aria-hidden=\"true\"><span></span><span></span><span></span></div><div class=\"editorial-body\"><aside>01 — INTENTION<br><span>Vallian Tito<br>Design &amp; development</span></aside><div><p>Whitespace helps readers understand relationships. It separates ideas, clarifies priority, and creates a pause after dense information.</p><h3>Start with the words.</h3><p>Define the main message, then choose a supporting type size, weight, and spacing. Give each section space according to its importance.</p></div></div></article></div>",
    css: ".editorial{max-width:720px;width:100%;text-align:left;background:var(--surface);padding:26px;border:1px solid var(--line);border-radius:12px;--article-gap:26px}.editorial-tools{display:flex;justify-content:space-between;align-items:center;gap:12px;border-bottom:1px solid var(--ink);padding-bottom:16px}.editorial-tools .eyebrow{font-size:9px;letter-spacing:1px}.editorial-tools label{font-size:10px;color:var(--muted);display:flex;align-items:center;gap:6px}.editorial-tools select{font-size:10px;min-height:34px!important;padding:4px 7px;max-width:90px}.editorial-kicker{display:flex;justify-content:space-between;color:var(--muted);font-size:8px;letter-spacing:.7px;margin:var(--article-gap) 0 17px}.editorial h2{font-size:clamp(35px,7vw,60px);letter-spacing:-2.6px;line-height:1.02;font-weight:550;margin:0 0 15px;max-width:500px}.editorial-lede{font-size:clamp(12px,2vw,16px);color:var(--muted);max-width:300px;line-height:1.5}.editorial-art{height:100px;background:var(--accent-soft);display:flex;justify-content:center;align-items:center;gap:0;overflow:hidden;margin:var(--article-gap) 0}.editorial-art span{height:90px;width:90px;border-radius:50%;border:1px solid var(--accent);margin:0 -15px;background:transparent}.editorial-art span:nth-child(2){background:var(--accent);opacity:.7}.editorial-art span:nth-child(3){background:var(--surface);opacity:.8}.editorial-body{display:grid;grid-template-columns:130px 1fr;gap:28px}.editorial-body aside{font-size:8px;letter-spacing:.6px;line-height:1.5}.editorial-body aside span{display:block;color:var(--muted);margin-top:12px;letter-spacing:0;line-height:1.7}.editorial-body p{font-size:12px;line-height:1.7;margin:0 0 18px;max-width:55ch}.editorial-body h3{font-size:16px;letter-spacing:-.3px;margin:var(--article-gap) 0 8px}.editorial[data-density=compact]{--article-gap:15px}.editorial[data-density=compact] .editorial-body p{font-size:11px;line-height:1.55}.editorial[data-density=compact] .editorial-art{height:70px}@media(max-width:420px){.editorial{padding:18px}.editorial-body{grid-template-columns:1fr;gap:14px}.editorial-body aside span{display:none}.editorial h2{font-size:41px}.editorial-tools .eyebrow{font-size:8px}}\n/* Each layout keeps its working controls in every preview. */\n\n.dash-shell,.editorial,.md-shell,.settings-demo,.product-demo,.mobile-demo{width:100%;min-width:0;border-radius:18px;box-shadow:0 4px 20px #00000004}.dash-shell h2,.settings-demo h2,.md-detail h2,.product-info h2,.mobile-demo h2{font-weight:620;letter-spacing:-.045em;line-height:1.15}.dash-main>p,.settings-demo header>p,.product-copy,.md-detail>p{font-size:14px;line-height:1.75}.dash-shell .eyebrow,.editorial .eyebrow,.settings-demo .eyebrow,.product-demo .eyebrow,.mobile-demo .eyebrow{font-size:10px;letter-spacing:.08em}.settings-demo .btn,.product-demo .btn,.mobile-demo .btn{min-height:44px;font-size:13px}.dash-shell,.md-shell,.settings-demo,.product-demo,.mobile-demo{color:var(--ink);background:var(--surface)}\n\n@media(max-width:900px),(pointer:coarse){input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]),select,textarea{font-size:16px!important}button:not(.ws-node):not(.te-key),summary{min-height:44px}input[type=range]{min-height:36px}}\n@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}\n.editorial{max-width:760px;padding:30px;background:var(--surface)}.editorial-tools{gap:14px;flex-wrap:wrap;font-size:12px}.editorial-tools label{font-size:12px}.editorial-tools select{min-height:44px;font-size:13px}.editorial-kicker{font-size:10px;letter-spacing:.1em;margin-top:30px}.editorial h2{font-size:clamp(32px,6vw,52px);font-weight:550;letter-spacing:-.055em;line-height:1.06;max-width:12ch;margin:18px 0}.editorial-lede{font-size:16px;line-height:1.75;max-width:46ch}.editorial-art{height:140px;margin:28px 0;border-radius:12px;background:var(--surface-2)}.editorial-body{grid-template-columns:110px minmax(0,1fr);gap:28px}.editorial-body aside{font-size:12px;line-height:1.7}.editorial-body p{font-size:15px;line-height:1.85}.editorial-body h3{font-size:19px;letter-spacing:-.035em;font-weight:600}.editorial[data-density=compact] .editorial-body p{line-height:1.6}.editorial[data-density=compact] .editorial-art{margin:20px 0;height:96px}@media(max-width:480px){.editorial{padding:22px}.editorial-body{display:block}.editorial-body aside{padding-bottom:18px;margin-bottom:18px;border-bottom:1px solid var(--line)}.editorial-art{height:110px}.editorial h2{font-size:38px}}\n\n@media(max-width:900px),(pointer:coarse){input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]),select,textarea{font-size:16px!important}button:not(.ws-node):not(.te-key),summary{min-height:44px}input[type=range]{min-height:36px}}\n@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}\n" + `
.editorial-kicker { font-family:Georgia,serif;font-style:italic;text-transform:none; }
.editorial-art { border-radius:0;outline:1px solid var(--line);outline-offset:5px; }
.editorial-lede { text-wrap:balance; }
.editorial-tools{flex-wrap:wrap}
.editorial[data-reading=true]{max-width:580px}
.editorial[data-reading=true] .editorial-art{display:none}
.editorial[data-reading=true] .editorial-body{margin-inline:auto;max-width:54ch}
#article-reading[aria-pressed=true]{border-color:var(--ink);text-decoration:underline;text-underline-offset:4px}

`,
    setup: function(){ const article=$('.editorial'),reading=$('#article-reading');reading.addEventListener('click',()=>{const enabled=reading.getAttribute('aria-pressed')!=='true';reading.setAttribute('aria-pressed',String(enabled));article.dataset.reading=String(enabled);announce(enabled?'Reading view enabled.':'Illustration restored.');}); $('#article-density').addEventListener('change', e => { $('.editorial').dataset.density=e.target.value; announce('Article density: ' + e.target.options[e.target.selectedIndex].text);}); },
    usage: "Use an editorial structure for documentation, articles, case studies, and narrative pages. Heading scale and line length establish hierarchy; whitespace separates ideas without requiring a container around every section.",
    steps: [
      "Change Density from Relaxed to Compact.",
      "Compare section spacing and illustration height.",
      "Turn on Reading view for a narrower text column, then turn it off to restore the illustration."
    ],
    accessibility: [
      "Headings follow a logical h2-to-h3 sequence.",
      "Decorative artwork is hidden from assistive technology.",
      "The density control has a visible label."
    ],
    performance: [
      "The illustration uses CSS and requires no image download.",
      "Fluid sizes and grid respond directly to iframe width."
    ],
    principles: [
      {
        "title": "Typographic hierarchy",
        "body": "Size and weight establish hierarchy without extra decoration."
      },
      {
        "title": "Reading rhythm",
        "body": "Line length and paragraph spacing support a steady reading rhythm."
      }
    ],
    related: [
      "type-scale",
      "spacing-grid"
    ],
    sources: [
      "https://www.w3.org/WAI/tutorials/page-structure/headings/"
    ],
    cardHeight: 520,
    previewHeight: 860
  },
  {
    id: "master-detail",
    category: "layouts",
    title: "Master & detail",
    summary: "Select an item while preserving list context, with a single-panel flow on small screens.",
    tags: [
      "split view",
      "navigation",
      "responsive",
      "list"
    ],
    html: "<div class=\"md-shell\"><section class=\"md-list\" aria-label=\"Note list\"><div class=\"md-list-heading\"><strong>Notes</strong><span class=\"tag\">3</span></div><button data-note=\"0\" aria-pressed=\"true\"><span class=\"md-note-category\">DESIGN SYSTEM</span><strong>The small details</strong><small>Spacing, rhythm, and restraint.</small></button><button data-note=\"1\" aria-pressed=\"false\"><span class=\"md-note-category\">MOTION</span><strong>Movement with purpose</strong><small>A transition should explain.</small></button><button data-note=\"2\" aria-pressed=\"false\"><span class=\"md-note-category\">ACCESSIBILITY</span><strong>Make room for everyone</strong><small>Start with a keyboard.</small></button></section><article class=\"md-detail\"><button class=\"btn btn-small md-back\" type=\"button\">← All notes</button><span class=\"eyebrow\" id=\"md-category\">DESIGN SYSTEM</span><h2 id=\"md-title\" tabindex=\"-1\">The small details</h2><p id=\"md-text\">Consistency comes from deliberate, repeated decisions. Use a spacing scale, semantic colors, and components with focused responsibilities.</p><blockquote id=\"md-quote\">Good design makes the next step feel obvious.</blockquote><span class=\"md-divider\"></span><p class=\"muted md-meta\">Sample note · retained for this session</p></article></div>",
    css: ".md-shell{display:grid;grid-template-columns:210px minmax(0,1fr);width:100%;max-width:760px;min-height:340px;border:1px solid var(--line);border-radius:14px;overflow:hidden;background:var(--surface);text-align:left}.md-list{border-right:1px solid var(--line);padding:18px 10px;background:var(--surface-2)}.md-list-heading{padding:0 9px 20px;display:flex;justify-content:space-between;align-items:center;font-size:15px}.md-list button{background:transparent;border:0;text-align:left;width:100%;padding:14px 11px;display:grid;gap:7px;border-radius:9px;min-height:90px}.md-list button[aria-pressed=true]{background:var(--surface);box-shadow:0 2px 8px #00000005}.md-note-category{font-size:8px;letter-spacing:.8px;color:var(--muted)}.md-list button strong{font-size:12px;font-weight:550;letter-spacing:-.2px}.md-list button small{font-size:10px;color:var(--muted)}.md-detail{padding:36px 30px;min-width:0}.md-detail>.eyebrow{font-size:9px}.md-detail h2{font-size:clamp(23px,4vw,35px);letter-spacing:-1px;line-height:1.1;margin:25px 0 18px}.md-detail>p{font-size:13px;line-height:1.7;color:var(--muted)}.md-detail blockquote{border-left:2px solid var(--accent);padding-left:16px;margin:26px 0;font-size:15px;line-height:1.5;letter-spacing:-.2px}.md-divider{display:block;width:30px;height:1px;background:var(--ink);margin-top:30px}.md-detail .md-meta{font-size:9px;margin-top:12px}.md-back{display:none!important}@media(max-width:520px){.md-shell{grid-template-columns:1fr;min-height:330px}.md-list{border:0}.md-detail{display:none;padding:20px}.md-shell[data-open=true] .md-list{display:none}.md-shell[data-open=true] .md-detail{display:block}.md-back{display:block!important;margin-bottom:20px}.md-detail>.eyebrow{display:block}.md-detail h2{font-size:29px;margin-top:16px}}\n/* Each layout keeps its working controls in every preview. */\n\n.dash-shell,.editorial,.md-shell,.settings-demo,.product-demo,.mobile-demo{width:100%;min-width:0;border-radius:18px;box-shadow:0 4px 20px #00000004}.dash-shell h2,.settings-demo h2,.md-detail h2,.product-info h2,.mobile-demo h2{font-weight:620;letter-spacing:-.045em;line-height:1.15}.dash-main>p,.settings-demo header>p,.product-copy,.md-detail>p{font-size:14px;line-height:1.75}.dash-shell .eyebrow,.editorial .eyebrow,.settings-demo .eyebrow,.product-demo .eyebrow,.mobile-demo .eyebrow{font-size:10px;letter-spacing:.08em}.settings-demo .btn,.product-demo .btn,.mobile-demo .btn{min-height:44px;font-size:13px}.dash-shell,.md-shell,.settings-demo,.product-demo,.mobile-demo{color:var(--ink);background:var(--surface)}\n\n@media(max-width:900px),(pointer:coarse){input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]),select,textarea{font-size:16px!important}button:not(.ws-node):not(.te-key),summary{min-height:44px}input[type=range]{min-height:36px}}\n@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}\n.md-shell{max-width:860px;grid-template-columns:230px minmax(0,1fr);min-height:400px}.md-list{padding:20px 12px}.md-list-heading{font-size:12px;padding:0 10px 18px}.md-list button{padding:16px 12px;min-height:86px;border-radius:10px}.md-list button strong{font-size:14px;letter-spacing:-.02em}.md-list button small,.md-note-category{font-size:11px;line-height:1.7}.md-detail{padding:30px}.md-detail h2{font-size:30px;margin:18px 0}.md-detail blockquote{font-size:16px;line-height:1.75;padding:16px 20px;border-left:2px solid var(--ink);background:var(--surface-2);border-radius:0 10px 10px 0}.md-back{font-size:13px;min-height:44px}.md-detail .eyebrow{font-size:10px}.md-detail>small{font-size:11px}@media(max-width:520px){.md-shell{display:block;min-height:360px}.md-list{padding:18px 14px}.md-detail{padding:24px}.md-detail h2{font-size:28px}}\n\n@media(max-width:900px),(pointer:coarse){input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]),select,textarea{font-size:16px!important}button:not(.ws-node):not(.te-key),summary{min-height:44px}input[type=range]{min-height:36px}}\n@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}\n" + `
.md-list { border-radius:4px; }
.md-detail { border-radius:4px;border-block-start:3px solid var(--ink); }
.md-meta { font-variant-numeric:tabular-nums; }
`,
    setup: function(){ const notes=[['DESIGN SYSTEM','The small details','Consistency comes from deliberate, repeated decisions. Use a spacing scale, semantic colors, and components with focused responsibilities.','Good design makes the next step feel obvious.'],['MOTION','Movement with purpose','Motion reveals the relationship between states. Preserve object identity, avoid unnecessary waiting, and respect reduced-motion preferences.','Motion should reveal a relationship.'],['ACCESSIBILITY','Make room for everyone','Start with semantic HTML. Make focus visible, keep labels clear, and provide essential actions without requiring dragging or hover.','Accessibility belongs in the first draft.']]; let selected=0; $$('[data-note]').forEach(b=>b.addEventListener('click',()=>{selected=Number(b.dataset.note);const n=notes[selected]; $('#md-category').textContent=n[0];$('#md-title').textContent=n[1];$('#md-text').textContent=n[2];$('#md-quote').textContent=n[3]; $$('[data-note]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('.md-shell').dataset.open='true';if(window.innerWidth<=520)$('#md-title').focus();announce('Note '+n[1]+' opened.');}));$('.md-back').addEventListener('click',()=>{$('.md-shell').dataset.open='false';$('[data-note="'+selected+'"]').focus();});},
    usage: "Use master-detail for inboxes, documents, catalogs, or task lists. Keep the selection visible on wide screens. On narrow screens, separate the list and detail into steps, with an explicit back action that restores focus.",
    steps: [
      "Select one of the three notes.",
      "Switch to mobile width and open a note.",
      "Use All notes to return to the previously selected item."
    ],
    accessibility: [
      "List buttons expose their selected state with aria-pressed.",
      "On mobile, focus moves to the detail heading and returns to its trigger.",
      "A visible back button provides an alternative to gestures."
    ],
    performance: [
      "One detail panel is updated without duplicating hidden content.",
      "No external data is loaded."
    ],
    principles: [
      {
        "title": "Context preservation",
        "body": "The list remains visible whenever space allows."
      },
      {
        "title": "Responsive behavior",
        "body": "Responsive changes include appropriate focus management."
      }
    ],
    related: [
      "dashboard-shell",
      "search-detail-flow"
    ],
    sources: [
      "https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html"
    ],
    cardHeight: 480,
    previewHeight: 660
  },
  {
    id: "settings-layout",
    category: "layouts",
    title: "Progressive settings",
    summary: "Reveal advanced settings only when the preceding choice makes them relevant.",
    tags: [
      "settings",
      "progressive disclosure",
      "forms"
    ],
    html: "<form class=\"settings-demo\" id=\"settings-form\"><header><span class=\"eyebrow\">PREFERENCES</span><h2>Notifications</h2><p class=\"muted\">Choose when you want to receive updates.</p></header><fieldset><legend>Notification preferences</legend><label class=\"settings-toggle\"><span><strong>Email digest</strong><small>A periodic activity summary.</small></span><input type=\"checkbox\" id=\"settings-digest\" checked aria-controls=\"settings-options\"></label><div id=\"settings-options\" class=\"settings-options\"><label for=\"settings-frequency\">Frequency</label><select id=\"settings-frequency\"><option value=\"weekly\">Every week</option><option value=\"daily\">Every day</option></select><label for=\"settings-time\">Delivery time</label><input id=\"settings-time\" type=\"time\" value=\"09:00\"><p class=\"muted\">Local preferences only; no email is sent.</p></div><label class=\"settings-toggle\"><span><strong>Product updates</strong><small>Updates about relevant new features.</small></span><input type=\"checkbox\" id=\"settings-product\"></label></fieldset><footer><output id=\"settings-status\" aria-live=\"polite\">Changes are not saved yet.</output><div class=\"settings-actions\"><button class=\"btn\" id=\"settings-revert\" type=\"button\">Revert</button><button class=\"btn btn-primary\" type=\"submit\">Save preferences</button></div></footer></form>",
    css: ".settings-demo{width:100%;max-width:610px;text-align:left;padding:28px;border:1px solid var(--line);border-radius:15px;background:var(--surface)}.settings-demo h2{font-size:27px;letter-spacing:-.9px;margin:9px 0}.settings-demo header>p{font-size:12px;margin:0 0 26px}.settings-demo fieldset{border:0;padding:0;margin:0}.settings-demo legend{font-size:12px;font-weight:600;padding:0 0 13px;width:100%;border-bottom:1px solid var(--line)}.settings-toggle{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:20px 0}.settings-toggle>span{display:grid;gap:5px}.settings-toggle strong{font-size:12px;font-weight:550}.settings-toggle small{font-size:10px;color:var(--muted);line-height:1.5}.settings-toggle input{width:19px;height:19px;min-height:19px!important;accent-color:var(--accent);flex-shrink:0}.settings-options{background:var(--surface-2);border:1px solid var(--line);border-radius:10px;padding:16px;display:grid;grid-template-columns:1fr 1.2fr;gap:12px;align-items:center}.settings-options[hidden]{display:none}.settings-options label{font-size:11px}.settings-options select,.settings-options input{font-size:11px;min-width:0;width:100%}.settings-options p{grid-column:1/-1;font-size:9px;margin:0}.settings-demo footer{border-top:1px solid var(--line);padding-top:18px;display:flex;gap:16px;justify-content:space-between;align-items:center}.settings-demo output{font-size:10px;color:var(--muted);max-width:200px}.settings-demo .btn{font-size:11px}@media(max-width:420px){.settings-demo{padding:19px}.settings-demo h2{font-size:23px}.settings-demo footer{flex-direction:column;align-items:stretch}.settings-demo output{max-width:none}.settings-options{grid-template-columns:1fr}.settings-options p{grid-column:auto}}\n/* Each layout keeps its working controls in every preview. */\n\n.dash-shell,.editorial,.md-shell,.settings-demo,.product-demo,.mobile-demo{width:100%;min-width:0;border-radius:18px;box-shadow:0 4px 20px #00000004}.dash-shell h2,.settings-demo h2,.md-detail h2,.product-info h2,.mobile-demo h2{font-weight:620;letter-spacing:-.045em;line-height:1.15}.dash-main>p,.settings-demo header>p,.product-copy,.md-detail>p{font-size:14px;line-height:1.75}.dash-shell .eyebrow,.editorial .eyebrow,.settings-demo .eyebrow,.product-demo .eyebrow,.mobile-demo .eyebrow{font-size:10px;letter-spacing:.08em}.settings-demo .btn,.product-demo .btn,.mobile-demo .btn{min-height:44px;font-size:13px}.dash-shell,.md-shell,.settings-demo,.product-demo,.mobile-demo{color:var(--ink);background:var(--surface)}\n\n@media(max-width:900px),(pointer:coarse){input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]),select,textarea{font-size:16px!important}button:not(.ws-node):not(.te-key),summary{min-height:44px}input[type=range]{min-height:36px}}\n@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}\n.settings-demo{max-width:600px;padding:30px}.settings-demo h2{font-size:30px;margin:12px 0}.settings-demo header>p{margin:0}.settings-toggle{padding:22px 0;gap:16px}.settings-toggle strong{font-size:15px;font-weight:550;letter-spacing:-.02em}.settings-toggle small{font-size:12px;line-height:1.6;margin-top:6px}.settings-toggle input{width:20px;height:20px;flex-shrink:0;accent-color:var(--ink)}.settings-options{padding:20px;border-radius:12px;background:var(--surface-2);gap:12px 18px}.settings-options label{font-size:13px}.settings-options select,.settings-options input{width:100%;min-width:0;min-height:44px;font-size:14px}.settings-options p{font-size:11px;line-height:1.7}.settings-demo footer{display:flex;flex-wrap:wrap;gap:16px;align-items:center;padding-top:22px}.settings-demo footer output{font-size:12px;line-height:1.65;flex-basis:100%;color:var(--muted)}.settings-actions{display:flex;gap:10px;flex-wrap:wrap;width:100%;justify-content:flex-end}@media(max-width:380px){.settings-demo{padding:22px}.settings-options{padding:16px;grid-template-columns:1fr;gap:8px}.settings-options p{grid-column:auto}.settings-actions .btn{flex:1}.settings-demo h2{font-size:28px}}\n\n@media(max-width:900px),(pointer:coarse){input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]),select,textarea{font-size:16px!important}button:not(.ws-node):not(.te-key),summary{min-height:44px}input[type=range]{min-height:36px}}\n@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}\n" + `
.settings-demo { border-radius:4px; }
.settings-options { border-inline-start:2px solid var(--line);padding-inline-start:14px;margin-inline-start:2px; }
.settings-actions { border-block-start:1px solid var(--line);padding-block-start:12px; }
`,
    setup: function(){
  const digest=$('#settings-digest'),options=$('#settings-options'),form=$('#settings-form'),status=$('#settings-status');
  function current(){return{digest:digest.checked,frequency:$('#settings-frequency').value,time:$('#settings-time').value,product:$('#settings-product').checked};}
  let saved=current();function show(){options.hidden=!digest.checked;$('#settings-frequency').disabled=!digest.checked;$('#settings-time').disabled=!digest.checked;digest.setAttribute('aria-expanded',String(digest.checked));}
  digest.addEventListener('change',show);form.addEventListener('input',()=>status.textContent='You have unsaved changes.');form.addEventListener('submit',e=>{e.preventDefault();saved=current();status.textContent='Preferences saved for this session.';announce('Preferences saved. No email was sent.');});$('#settings-revert').addEventListener('click',()=>{digest.checked=saved.digest;$('#settings-frequency').value=saved.frequency;$('#settings-time').value=saved.time;$('#settings-product').checked=saved.product;show();status.textContent='Last saved preferences restored. Your delivery details are retained.';});show();
},
    usage: "Use progressive disclosure when a setting becomes relevant only after its parent feature is enabled. Keep the main preference easy to find. Retain advanced values while hidden so users can return without entering them again.",
    steps: [
      "Turn Email digest off to hide its frequency and time controls.",
      "Enable it again and change the frequency.",
      "Save preferences and read the resulting status.",
      "Save a preference, change it, then Revert to restore the last saved values."
    ],
    accessibility: [
      "Related controls use fieldset and legend.",
      "Hidden controls are also disabled, excluding them from tab navigation and submission.",
      "A live region announces save feedback."
    ],
    performance: [
      "Controls remain in the DOM so their values are retained.",
      "No network request or real email service is involved."
    ],
    principles: [
      {
        "title": "Progressive disclosure",
        "body": "Complexity appears when it has a useful context."
      },
      {
        "title": "User control",
        "body": "An explicit save action confirms the resulting state."
      }
    ],
    related: [
      "selection-controls",
      "validation-recovery"
    ],
    sources: [
      "https://www.w3.org/WAI/tutorials/forms/grouping/"
    ],
    cardHeight: 520,
    previewHeight: 760
  },
  {
    id: "product-layout",
    category: "layouts",
    title: "Product, with focus",
    summary: "Present one product, comparable options, and a clearly prioritized action.",
    tags: [
      "product",
      "commerce",
      "hierarchy",
      "selection"
    ],
    html: "<div class=\"product-demo\"><div class=\"product-art\"><span class=\"product-edition\">OBJECTS / 01</span><svg viewBox=\"0 0 280 300\" role=\"img\" aria-label=\"Illustration of the Arc desk lamp\"><ellipse cx=\"140\" cy=\"266\" rx=\"77\" ry=\"10\" fill=\"#000\" opacity=\".06\"/><path d=\"M140 247V139Q140 95 173 95\" fill=\"none\" stroke=\"var(--lamp-color,#76756d)\" stroke-width=\"10\"/><path d=\"M98 248h84l12 10H86z\" fill=\"var(--lamp-color,#76756d)\"/><path d=\"M166 69Q216 70 217 121H124Q125 70 166 69\" fill=\"var(--lamp-color,#76756d)\"/><ellipse cx=\"171\" cy=\"121\" rx=\"46\" ry=\"8\" fill=\"#ece4cb\"/><path d=\"M130 132L93 233H242L209 132\" fill=\"#f4dca0\" opacity=\".10\"/></svg><span class=\"product-caption\">Arc · adjustable desk lamp</span></div><section class=\"product-info\"><span class=\"eyebrow\">STUDIO OBJECTS · SAMPLE</span><h2>Arc lamp</h2><p class=\"product-price\">IDR 499,000 <span>per unit</span></p><p class=\"muted product-copy\">An adjustable desk lamp with a warm light. This product specimen does not create a real transaction.</p><fieldset class=\"product-colors\"><legend>Finish — <span id=\"product-finish\">Stone</span></legend><div><button type=\"button\" data-color=\"#76756d\" data-finish=\"Stone\" style=\"--swatch:#76756d\" aria-label=\"Stone finish\" aria-pressed=\"true\"></button><button type=\"button\" data-color=\"#263e36\" data-finish=\"Forest\" style=\"--swatch:#263e36\" aria-label=\"Forest finish\" aria-pressed=\"false\"></button><button type=\"button\" data-color=\"#ac7159\" data-finish=\"Clay\" style=\"--swatch:#ac7159\" aria-label=\"Clay finish\" aria-pressed=\"false\"></button></div></fieldset><label class=\"product-qty\">Quantity <select id=\"product-quantity\"><option>1</option><option>2</option><option>3</option></select></label><button type=\"button\" class=\"btn btn-primary\" id=\"product-add\">Add to collection</button><output id=\"product-cart\" aria-live=\"polite\">Your sample collection is empty.</output></section></div>",
    css: ".product-demo{width:100%;max-width:760px;display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--line);border-radius:15px;overflow:hidden;background:var(--surface);text-align:left}.product-art{background:var(--surface-2);padding:24px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;min-height:360px}.product-edition{font-size:8px;letter-spacing:1px;align-self:flex-start;color:var(--muted)}.product-art svg{width:100%;max-width:260px;overflow:visible}.product-caption{font-size:9px;color:var(--muted)}.product-info{padding:32px 26px;min-width:0}.product-info>.eyebrow{font-size:8px}.product-info h2{font-size:31px;letter-spacing:-1px;line-height:1.05;margin:20px 0 12px}.product-price{font-size:15px;font-variant-numeric:tabular-nums}.product-price span{font-size:9px;color:var(--muted);margin-left:6px}.product-copy{font-size:11px;line-height:1.7;margin:20px 0}.product-colors{border:0;margin:0 0 15px;padding:0}.product-colors legend{font-size:10px;margin-bottom:8px}.product-colors>div{display:flex;gap:9px}.product-colors button{width:44px;height:44px;min-height:44px!important;border-radius:50%;padding:7px;border:1px solid transparent;background:transparent;position:relative}.product-colors button:before{content:'';position:absolute;inset:7px;background:var(--swatch);border-radius:50%;border:1px solid #ffffff30}.product-colors button[aria-pressed=true]{border-color:var(--ink)}.product-qty{display:flex;gap:20px;justify-content:space-between;align-items:center;font-size:11px;margin-bottom:16px}.product-qty select{max-width:80px;min-width:65px;font-size:12px}.product-info>.btn{width:100%;font-size:11px}.product-info output{display:block;min-height:30px;font-size:10px;color:var(--muted);line-height:1.5;margin-top:10px}@media(max-width:520px){.product-demo{grid-template-columns:1fr}.product-art{min-height:0;padding:16px;height:190px}.product-art svg{height:140px;max-width:180px}.product-info{padding:22px}.product-info h2{margin-top:10px;font-size:29px}.product-copy{margin:12px 0}.product-caption{font-size:8px}}\n/* Each layout keeps its working controls in every preview. */\n\n.dash-shell,.editorial,.md-shell,.settings-demo,.product-demo,.mobile-demo{width:100%;min-width:0;border-radius:18px;box-shadow:0 4px 20px #00000004}.dash-shell h2,.settings-demo h2,.md-detail h2,.product-info h2,.mobile-demo h2{font-weight:620;letter-spacing:-.045em;line-height:1.15}.dash-main>p,.settings-demo header>p,.product-copy,.md-detail>p{font-size:14px;line-height:1.75}.dash-shell .eyebrow,.editorial .eyebrow,.settings-demo .eyebrow,.product-demo .eyebrow,.mobile-demo .eyebrow{font-size:10px;letter-spacing:.08em}.settings-demo .btn,.product-demo .btn,.mobile-demo .btn{min-height:44px;font-size:13px}.dash-shell,.md-shell,.settings-demo,.product-demo,.mobile-demo{color:var(--ink);background:var(--surface)}\n\n@media(max-width:900px),(pointer:coarse){input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]),select,textarea{font-size:16px!important}button:not(.ws-node):not(.te-key),summary{min-height:44px}input[type=range]{min-height:36px}}\n@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}\n.product-demo{max-width:820px;grid-template-columns:1fr 1fr;align-items:stretch}.product-art{min-height:420px;padding:32px;background:var(--surface-2);position:relative}.product-art svg{width:100%;max-width:270px;max-height:340px}.product-info{padding:30px;min-width:0}.product-info h2{font-size:34px;margin:18px 0 12px}.product-copy{line-height:1.75}.product-price{font-size:20px;font-variant-numeric:tabular-nums}.product-colors{margin:24px 0}.product-colors button{width:44px;height:44px;min-height:44px}.product-colors>span,.product-qty label{font-size:12px}.product-qty{gap:12px;flex-wrap:wrap}.product-qty select{min-height:44px;font-size:14px}.product-info>output{font-size:12px;line-height:1.6;display:block;margin-top:16px}.product-caption,.product-edition{font-size:11px}@media(max-width:560px){.product-demo{grid-template-columns:1fr}.product-art{min-height:0;height:220px;padding:22px}.product-art svg{height:200px;max-height:200px}.product-info{padding:26px}.product-info h2{font-size:32px;margin-top:12px}}\n\n@media(max-width:900px),(pointer:coarse){input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]),select,textarea{font-size:16px!important}button:not(.ws-node):not(.te-key),summary{min-height:44px}input[type=range]{min-height:36px}}\n@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}\n" + `
.product-art { border-radius:2px; }
.product-edition { letter-spacing:.14em; }
.product-price { font-variant-numeric:tabular-nums;letter-spacing:-.045em; }
`,
    setup: function(){let finish='Stone';$$('[data-finish]').forEach(b=>b.addEventListener('click',()=>{finish=b.dataset.finish;$('.product-art').style.setProperty('--lamp-color',b.dataset.color);$('#product-finish').textContent=finish;$$('[data-finish]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));}));$('#product-add').addEventListener('click',()=>{const quantity=Number($('#product-quantity').value);$('#product-cart').textContent=quantity+' Arc lamp · '+finish+' · '+new Intl.NumberFormat('en-US',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(quantity*499000)+' added to the sample collection.';announce('Product added to the sample collection.');});},
    usage: "Use this layout when a user needs to understand a single object before deciding. Image, name, price, variants, and the primary action form a consistent sequence. Changing a variant immediately updates the product representation.",
    steps: [
      "Select Forest or Clay to update the lamp color.",
      "Change the product quantity.",
      "Add it to the collection to inspect the local summary and total."
    ],
    accessibility: [
      "Color choices have text names and aria-pressed states.",
      "Price and options remain understandable without the illustration.",
      "Swatch hit areas are 44 by 44 CSS pixels."
    ],
    performance: [
      "The local SVG lamp requires no external image asset.",
      "Changing a variant updates one CSS variable."
    ],
    principles: [
      {
        "title": "Single primary action",
        "body": "One primary button keeps the decision focused."
      },
      {
        "title": "Immediate feedback",
        "body": "Variant choices are immediately reflected in the illustration."
      }
    ],
    related: [
      "checkout-flow",
      "selection-controls"
    ],
    sources: [
      "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html"
    ],
    cardHeight: 520,
    previewHeight: 850
  },
  {
    id: "mobile-navigation",
    category: "layouts",
    title: "Thumb-friendly navigation",
    summary: "Bottom navigation preserves inputs and selections across primary destinations.",
    tags: [
      "mobile",
      "bottom navigation",
      "state",
      "touch"
    ],
    html: "<div class=\"mobile-demo\"><div class=\"mobile-status\" aria-hidden=\"true\"><strong>9:41</strong><span>◔ ▰</span></div><header><span class=\"eyebrow\">YOUR EVERYDAY SPACE</span><h2 id=\"mobile-title\">Collections</h2></header><main class=\"mobile-content\"><section data-screen=\"home\"><div class=\"mobile-feature\"><span class=\"eyebrow\">THIS WEEK</span><strong>Design<br>collection</strong><span class=\"mobile-circles\" aria-hidden=\"true\"><i></i><i></i><i></i></span></div><h3>Recent collection</h3><div class=\"mobile-note\"><span>01</span><div><strong>A lighter workspace</strong><small>Design notes · 3 items</small></div></div><div class=\"mobile-note\"><span>02</span><div><strong>Useful little details</strong><small>Interactions · 6 items</small></div></div></section><section data-screen=\"search\" hidden><label for=\"mobile-search\">Search notes</label><input type=\"search\" id=\"mobile-search\" placeholder=\"Try motion or design\"><div id=\"mobile-results\" class=\"mobile-results\" aria-live=\"polite\">Type to search three local notes.</div></section><section data-screen=\"saved\" hidden><h3>Your saved notes</h3><p class=\"muted\">Keep notes close for later.</p><label class=\"mobile-save\"><input type=\"checkbox\" id=\"mobile-saved-check\" checked> A lighter workspace</label><output id=\"mobile-saved-count\" aria-live=\"polite\">1 saved note.</output></section><section data-screen=\"profile\" hidden><div class=\"mobile-avatar\">VA</div><h3>Vallian Tito</h3><p class=\"muted\">Personal workspace</p><label for=\"mobile-display\">Display name</label><input id=\"mobile-display\" aria-describedby=\"mobile-profile-status\" maxlength=\"60\" value=\"Vallian Tito\"><button class=\"btn\" id=\"mobile-profile-save\" type=\"button\">Update name</button><output id=\"mobile-profile-status\" aria-live=\"polite\"></output></section></main><nav class=\"mobile-bottom\" aria-label=\"Sample application navigation\"><button data-destination=\"home\" aria-current=\"page\"><svg width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z\"/></svg>Home</button><button data-destination=\"search\"><svg width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m16 16 4.5 4.5\"/></svg>Search</button><button data-destination=\"saved\"><svg width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 4h12v17l-6-4-6 4Z\"/></svg>Saved</button><button data-destination=\"profile\"><svg width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21v-2a8 8 0 0 1 16 0v2\"/></svg>You</button></nav></div>",
    css: ".mobile-demo{width:100%;max-width:325px;border:1px solid var(--line);border-radius:24px;overflow:hidden;background:var(--surface);text-align:left;box-shadow:0 12px 30px #00000005}.mobile-status{display:flex;justify-content:space-between;padding:16px 24px 10px;font-size:10px}.mobile-demo header{padding:18px 24px 10px}.mobile-demo header .eyebrow{font-size:8px;letter-spacing:1px}.mobile-demo h2{font-size:28px;font-weight:550;letter-spacing:-1px;line-height:1.1;margin:10px 0}.mobile-content{padding:14px 24px 22px;min-height:280px}.mobile-feature{background:var(--accent-soft);padding:22px;border-radius:13px;overflow:hidden;position:relative;height:148px}.mobile-feature .eyebrow{font-size:8px;color:var(--accent)}.mobile-feature>strong{font-size:25px;line-height:1.1;letter-spacing:-.8px;display:block;margin-top:12px;position:relative;z-index:1;color:var(--accent)}.mobile-circles{position:absolute;right:-12px;bottom:-22px;display:flex;flex-direction:column}.mobile-circles i{width:75px;height:75px;border:1px solid var(--accent);border-radius:50%;margin-top:-43px;opacity:.4}.mobile-demo h3{font-size:12px;font-weight:550;margin:20px 0 8px}.mobile-note{display:flex;gap:12px;padding:11px 0;border-bottom:1px solid var(--line);align-items:center}.mobile-note>span{font-size:10px;color:var(--muted)}.mobile-note>div{display:grid;gap:4px}.mobile-note strong{font-size:10px;font-weight:550}.mobile-note small{font-size:9px;color:var(--muted)}.mobile-bottom{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--line);padding:8px 10px 12px}.mobile-bottom button{background:transparent;border:0;display:grid;place-items:center;gap:4px;font-size:8px;color:var(--muted);min-height:46px;padding:4px}.mobile-bottom button span{font-size:21px;line-height:1}.mobile-bottom button[aria-current]{color:var(--accent);font-weight:700}.mobile-content section[hidden]{display:none}.mobile-content label{display:block;font-size:11px;margin:8px 0}.mobile-content input:not([type=checkbox]){width:100%;font-size:11px}.mobile-content p{font-size:11px;line-height:1.6}.mobile-results{margin-top:14px;font-size:11px;line-height:1.8}.mobile-results p{padding:10px 0;border-bottom:1px solid var(--line)}.mobile-save{display:flex!important;gap:8px;align-items:center}.mobile-save input{min-height:18px!important;width:18px;height:18px;accent-color:var(--accent)}.mobile-content output{display:block;font-size:10px;color:var(--muted);margin-top:14px;line-height:1.6}.mobile-avatar{width:48px;height:48px;border-radius:50%;background:var(--accent-soft);color:var(--accent);display:grid;place-items:center;font-size:14px}.mobile-content .btn{margin-top:12px;width:100%;font-size:11px}\n/* Each layout keeps its working controls in every preview. */\n\n.dash-shell,.editorial,.md-shell,.settings-demo,.product-demo,.mobile-demo{width:100%;min-width:0;border-radius:18px;box-shadow:0 4px 20px #00000004}.dash-shell h2,.settings-demo h2,.md-detail h2,.product-info h2,.mobile-demo h2{font-weight:620;letter-spacing:-.045em;line-height:1.15}.dash-main>p,.settings-demo header>p,.product-copy,.md-detail>p{font-size:14px;line-height:1.75}.dash-shell .eyebrow,.editorial .eyebrow,.settings-demo .eyebrow,.product-demo .eyebrow,.mobile-demo .eyebrow{font-size:10px;letter-spacing:.08em}.settings-demo .btn,.product-demo .btn,.mobile-demo .btn{min-height:44px;font-size:13px}.dash-shell,.md-shell,.settings-demo,.product-demo,.mobile-demo{color:var(--ink);background:var(--surface)}\n\n@media(max-width:900px),(pointer:coarse){input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]),select,textarea{font-size:16px!important}button:not(.ws-node):not(.te-key),summary{min-height:44px}input[type=range]{min-height:36px}}\n@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}\n.mobile-demo{max-width:390px;border-radius:26px}.mobile-status{font-size:11px;padding:16px 24px 0}.mobile-demo header{padding:24px 24px 18px}.mobile-demo h2{font-size:29px;margin:10px 0 0}.mobile-content{padding:0 24px 24px;min-height:320px}.mobile-feature{border-radius:16px;padding:24px;min-height:160px;background:var(--surface-2)}.mobile-feature>strong{font-size:30px;letter-spacing:-.05em;font-weight:550;line-height:1.1}.mobile-demo h3{font-size:14px;letter-spacing:-.02em;margin:24px 0 14px}.mobile-note{padding:14px 0;gap:12px}.mobile-note>span{font-size:11px}.mobile-note strong{font-size:13px;line-height:1.5}.mobile-note small{font-size:11px;line-height:1.6}.mobile-content label{font-size:13px;line-height:1.6;min-height:44px}.mobile-content input:not([type=checkbox]){width:100%;min-height:44px;font-size:16px}.mobile-results,.mobile-content output,.mobile-content p{font-size:13px;line-height:1.7}.mobile-bottom{padding:10px 14px max(10px,env(safe-area-inset-bottom));gap:6px}.mobile-bottom button{display:flex;flex-direction:column;gap:6px;align-items:center;justify-content:center;font-size:11px;min-height:58px;padding:8px 4px;border-radius:12px}.mobile-bottom button[aria-current]{background:var(--surface-2);color:var(--ink)}.mobile-save{display:flex;gap:10px;align-items:center}.mobile-save input{width:18px;height:18px;flex-shrink:0}.mobile-content output{display:block;margin-top:14px}.mobile-profile-save{margin-top:16px}@media(max-width:360px){.mobile-demo header{padding:22px 20px 18px}.mobile-content{padding:0 20px 22px}.mobile-feature{padding:22px}.mobile-bottom{padding-inline:10px}}\n\n@media(max-width:900px),(pointer:coarse){input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]),select,textarea{font-size:16px!important}button:not(.ws-node):not(.te-key),summary{min-height:44px}input[type=range]{min-height:36px}}\n@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}\n" + `
.mobile-feature { border-radius:3px; }
.mobile-status { border-block-end:1px solid var(--line); }
.mobile-bottom [aria-current],.mobile-bottom [aria-selected=true] { text-decoration:underline;text-underline-offset:5px; }
`,
    setup: function(){const titles={home:'Collections',search:'Search notes',saved:'Saved notes',profile:'Your profile'};$$('[data-destination]').forEach(b=>b.addEventListener('click',()=>{$$('[data-destination]').forEach(x=>x.removeAttribute('aria-current'));b.setAttribute('aria-current','page');$$('[data-screen]').forEach(s=>s.hidden=s.dataset.screen!==b.dataset.destination);$('#mobile-title').textContent=titles[b.dataset.destination];announce('Page '+b.textContent.trim());}));$('#mobile-search').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase(),items=['A lighter workspace — design','Useful little details — motion','Make room for everyone — accessibility'];const result=$('#mobile-results');result.replaceChildren();if(!q){result.textContent='Type to search three local notes.';return;}const found=items.filter(x=>x.toLowerCase().includes(q));if(!found.length){result.textContent='No results yet. Try design or motion.';return;}found.forEach(item=>{const p=document.createElement('p');p.textContent=item;result.append(p);});});$('#mobile-saved-check').addEventListener('change',e=>$('#mobile-saved-count').textContent=e.target.checked?'1 saved note.':'No saved notes yet.');$('#mobile-profile-save').addEventListener('click',()=>{const name=$('#mobile-display').value.trim();if(!name){$('#mobile-display').setAttribute('aria-invalid','true');$('#mobile-profile-status').textContent='Enter a display name first.';$('#mobile-display').focus();return;}$('#mobile-display').removeAttribute('aria-invalid');$('[data-screen="profile"] h3').textContent=name;$('#mobile-profile-status').textContent='Display name updated for this session.';});},
    usage: "Bottom navigation suits three to five primary destinations with similar importance. Keep labels visible and touch targets comfortable. Preserve the contents of each destination when users switch between them.",
    steps: [
      "Open Search and enter motion.",
      "Visit Saved, then return to Search; the query remains.",
      "Open You, edit the display name, and save it."
    ],
    accessibility: [
      "Each icon has a visible text label.",
      "aria-current identifies the active destination.",
      "Hidden panels are excluded from the focus order."
    ],
    performance: [
      "Local panels are retained without reloading or network requests.",
      "Pointer listeners do not block ordinary scrolling."
    ],
    principles: [
      {
        "title": "Reachable navigation",
        "body": "Primary destinations sit in an easy-to-reach bottom area."
      },
      {
        "title": "State continuity",
        "body": "Inputs and choices survive navigation between destinations."
      }
    ],
    related: [
      "dashboard-shell",
      "search-states"
    ],
    sources: [
      "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html"
    ],
    cardHeight: 520,
    previewHeight: 740
  }
];
