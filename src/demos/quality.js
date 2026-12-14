export const qualityDemos = [
  {
    id:'responsive-lab',category:'quality',title:'A layout that listens',summary:'Change the actual container width and watch the component adapt to available space.',tags:['responsive','container queries','resize','layout','quality'],
    html:`<section class="responsive-lab"><header><span class="eyebrow">RESPONSIVE BY CONSTRUCTION</span><h2>Responsive container</h2><p class="muted">Change the real layout width, without scaling down an image.</p></header><div class="responsive-controls"><label for="responsive-width">Requested width</label><input id="responsive-width" type="range" min="240" max="820" step="10" value="640"><output id="responsive-requested">640 px</output></div><div class="responsive-presets" role="group" aria-label="Requested width presets"><button type="button" data-width="320">320</button><button type="button" data-width="480">480</button><button type="button" data-width="640">640</button></div><div class="responsive-measure"><span>Actual width <strong id="responsive-actual">—</strong></span><span>Layout <strong id="responsive-mode">—</strong></span></div><div class="responsive-stage"><div class="responsive-sample" id="responsive-sample"><div class="responsive-inside"><div class="responsive-visual" aria-hidden="true"><span></span><span></span><span></span></div><div class="responsive-copy"><span class="eyebrow">WORKSPACE / 01</span><h3>A responsive<br>component</h3><p>One component in different contexts. Content remains readable as space narrows.</p><button type="button" class="btn btn-primary" id="responsive-action">Save layout</button><output id="responsive-status" aria-live="polite"></output></div></div><div class="responsive-features"><div><strong>Clear hierarchy</strong><small>The heading remains the entry point.</small></div><div><strong>Natural reflow</strong><small>Columns follow the available container space.</small></div><div><strong>Reachable actions</strong><small>Actions remain easy to reach.</small></div></div></div></div><p class="responsive-note" id="responsive-note">Actual width is measured with ResizeObserver. Enlarge the preview to inspect the desktop composition.</p></section>`,
    css:`.responsive-lab{max-width:900px;width:100%;text-align:left}.responsive-lab header{margin-bottom:22px}.responsive-lab h2{font-size:29px;letter-spacing:-1px;margin:10px 0}.responsive-lab header>p{font-size:11px;line-height:1.6}.responsive-controls{display:grid;grid-template-columns:140px minmax(0,1fr) 52px;gap:14px;align-items:center;padding:15px 0;border-top:1px solid var(--line)}.responsive-controls label{font-size:11px}.responsive-controls input{width:100%}.responsive-controls output{font-size:11px;text-align:right;color:var(--muted)}.responsive-measure{display:flex;justify-content:space-between;gap:16px;font-size:11px;color:var(--muted);padding:10px 0 17px}.responsive-measure strong{font-weight:550;color:var(--ink);margin-left:5px}.responsive-stage{padding:16px;background:var(--surface-2);border-radius:13px;display:flex;justify-content:center;min-width:0}.responsive-sample{container-type:inline-size;container-name:quality-sample;width:640px;max-width:100%;min-width:0;border:1px solid var(--line);border-radius:11px;background:var(--surface);overflow:hidden}.responsive-inside{display:grid;grid-template-columns:1fr 1.1fr}.responsive-visual{display:flex;align-items:center;justify-content:center;overflow:hidden;background:var(--accent-soft);padding:30px;min-height:250px}.responsive-visual span{width:70px;height:100px;border:1px solid var(--accent);border-radius:50%;margin:0 -18px;transform:rotate(30deg);flex-shrink:0}.responsive-visual span:nth-child(2){background:var(--accent);opacity:.7}.responsive-copy{padding:29px;min-width:0}.responsive-copy>.eyebrow{font-size:11px}.responsive-copy h3{font-size:30px;letter-spacing:-1px;line-height:1.1;margin:13px 0}.responsive-copy p{font-size:11px;line-height:1.6;color:var(--muted);max-width:35ch}.responsive-copy .btn{font-size:11px;margin-top:7px}.responsive-copy output{display:block;font-size:11px;color:var(--accent);min-height:15px;margin-top:8px}.responsive-features{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:19px;gap:18px;border-top:1px solid var(--line)}.responsive-features>div{display:grid;gap:6px}.responsive-features strong{font-size:11px;font-weight:550}.responsive-features small{font-size:11px;color:var(--muted);line-height:1.5}.responsive-note{font-size:11px;line-height:1.7;color:var(--muted);margin:15px 0 0}@container quality-sample (max-width:479px){.responsive-inside{grid-template-columns:1fr}.responsive-visual{min-height:130px;padding:17px}.responsive-visual span{height:85px}.responsive-copy{padding:22px}.responsive-copy h3{font-size:29px}.responsive-copy h3 br{display:none}.responsive-features{grid-template-columns:1fr;gap:14px}.responsive-features>div{grid-template-columns:110px minmax(0,1fr);align-items:start}.responsive-copy .btn{width:100%}}@container quality-sample (min-width:480px) and (max-width:639px){.responsive-copy{padding:22px}.responsive-copy h3{font-size:25px}.responsive-visual{min-height:245px}.responsive-features{gap:12px;padding:16px}}@supports not (container-type:inline-size){.responsive-inside{grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr))}.responsive-features{grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr))}}@media(max-width:400px){.responsive-lab h2{font-size:25px}.responsive-controls{grid-template-columns:1fr 48px;gap:10px}.responsive-controls label{grid-column:1/-1}.responsive-measure{font-size:11px}.responsive-stage{padding:10px}}` + `
.responsive-stage { border-radius:4px; }
.responsive-presets { display:flex;gap:6px;flex-wrap:wrap; }
.responsive-presets button { min-height:44px;border-radius:4px;font-variant-numeric:tabular-nums; }
.responsive-presets button[aria-pressed=true] { border-color:var(--ink);text-decoration:underline;text-underline-offset:4px; }
.responsive-measure { font-variant-numeric:tabular-nums; }
.responsive-visual { border-radius:2px; }
`,
    setup:function(){
      const controller=new AbortController(),options={signal:controller.signal};
      const sample=$('#responsive-sample'),control=$('#responsive-width');let saved=false,disposed=false;
      const containerQueries=typeof CSS!=='undefined'&&CSS.supports('container-type','inline-size');
      function measure(){
        if(disposed)return;
        const width=Math.round(sample.getBoundingClientRect().width),contentWidth=sample.clientWidth;
        $('#responsive-actual').textContent=width+' px';
        $('#responsive-mode').textContent=containerQueries?(contentWidth<480?'Stacked':contentWidth<640?'Split / compact':'Split / spacious'):'Automatic grid';
        const limited=width+2<Number(control.value);
        $('#responsive-note').textContent=(limited?'Width is limited by the preview. Enlarge the viewport to inspect a desktop layout. ':'Container width follows the slider. ')+'This is an actual layout measurement, not visual scaling.'+(containerQueries?'':' This browser uses the automatic-grid fallback.');
      }
      const presets=$$('.responsive-presets button');
      function resize(){
        sample.style.width=control.value+'px';
        $('#responsive-requested').textContent=control.value+' px';
        presets.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.width===control.value)));
        measure();
      }
      control.addEventListener('input',resize,options);
      presets.forEach(button=>button.addEventListener('click',()=>{control.value=button.dataset.width;resize();},options));
      resize();
      const observer=typeof ResizeObserver==='function'?new ResizeObserver(measure):null;
      if(observer)observer.observe(sample);else addEventListener('resize',measure,options);
      $('#responsive-action').addEventListener('click',()=>{saved=!saved;$('#responsive-action').textContent=saved?'Saved ✓':'Save layout';$('#responsive-status').textContent=saved?'Choice saved for this sample session.':'Saved choice removed.';},options);
      function destroy(){if(disposed)return;disposed=true;observer?.disconnect();controller.abort();}
      addEventListener('pagehide',destroy,{once:true,signal:controller.signal});measure();return destroy;
    },
    usage:'Test responsiveness at the actual component width. A component may live in a narrow sidebar even on a wide viewport, so container queries can govern its internal composition. This example switches between stacked and split layouts and provides an automatic-grid fallback.',
    steps:['Move Requested width and compare it with Actual width.','Enlarge the playground viewport when the requested size exceeds available space.','Inspect columns, feature grouping, and button width.','Use Save layout at mobile and desktop sizes; its behavior stays consistent.'],
    accessibility:['DOM order remains logical when columns stack.','The slider has a label, visible value, and keyboard support.','Content is not visually scaled down; text retains its actual size.'],
    performance:['ResizeObserver updates the measurement without polling.','CSS container queries control layout; JavaScript only adjusts and measures width.','The observer disconnects when the document is left.'],
    principles:[{title:'Content-driven layout',body:'Composition follows the space available to the component.'},{title:'Measure the real thing',body:'Dimensions come from the browser layout rather than a device preset.'}],related:['dashboard-shell','editorial-layout','spacing-grid'],sources:['https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries','https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver','https://www.w3.org/WAI/WCAG22/Understanding/reflow.html']
  },
  {
    id:'performance-lab',category:'quality',title:'Measure the movement',summary:'Observe real requestAnimationFrame intervals in a bounded two-second local experiment.',tags:['performance','measurement','animation','raf','quality'],
    html:`<section class="performance-lab"><span class="eyebrow">LOCAL RAF MEASUREMENT</span><h2>Frame timing</h2><p class="muted">Sample local frame intervals for two seconds. Values appear after measurement; no figures are simulated.</p><div class="performance-track" id="performance-track"><div class="performance-object" id="performance-object"><span>r.</span></div><span class="performance-track-label">TRANSFORM / TRANSLATE X</span></div><div class="performance-controls"><button type="button" class="btn btn-primary" id="performance-start">Start measurement</button><button type="button" class="btn" id="performance-cancel" disabled>Stop</button></div><div class="performance-metrics"><div><span>Recorded intervals</span><strong id="performance-count">—</strong><small>rAF intervals</small></div><div><span>Median interval</span><strong id="performance-median">—</strong><small>milliseconds</small></div><div><span>Longest interval</span><strong id="performance-max">—</strong><small>milliseconds</small></div></div><output class="performance-status" id="performance-status" aria-live="polite">Ready. Measurement starts only after you choose Start.</output><details class="performance-explainer"><summary>What is actually being measured?</summary><p>The difference between requestAnimationFrame callback timestamps in this tab. Screen refresh rate, device load, tabs, and browser scheduling affect the result. These are not confirmed displayed frames, game FPS, Lighthouse scores, or Core Web Vitals.</p><p>With reduced motion, the object remains still while callback intervals are measured. Switching tabs or hiding the preview stops the sample so inactive scheduling is not mixed with visible-preview results.</p></details></section>`,
    css:`.performance-lab{width:100%;max-width:590px;padding:27px;border:1px solid var(--line);border-radius:15px;background:var(--surface);text-align:left}.performance-lab>.eyebrow{font-size:11px}.performance-lab h2{font-size:29px;letter-spacing:-1px;margin:13px 0 10px}.performance-lab>p{font-size:11px;line-height:1.7;max-width:45ch}.performance-track{position:relative;height:125px;margin:24px 0 18px;background:var(--surface-2);border:1px solid var(--line);border-radius:12px;overflow:hidden;padding:18px}.performance-object{width:48px;height:48px;background:var(--accent);color:var(--surface);border-radius:13px;display:grid;place-items:center;position:relative;z-index:1;transform:translateX(0)}.performance-object span{font-size:25px;font-weight:600;letter-spacing:-1px}.performance-track-label{position:absolute;left:18px;bottom:15px;font-size:11px;letter-spacing:1px;color:var(--muted)}.performance-controls{display:flex;gap:10px;flex-wrap:wrap}.performance-controls .btn{font-size:11px}.performance-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;border-top:1px solid var(--line);margin-top:24px;padding-top:20px}.performance-metrics>div{display:grid;gap:7px}.performance-metrics span{font-size:11px;color:var(--muted);line-height:1.5}.performance-metrics strong{font-size:26px;line-height:1.1;letter-spacing:-1px;font-weight:550;font-variant-numeric:tabular-nums}.performance-metrics small{font-size:11px;color:var(--muted)}.performance-status{display:block;font-size:11px;color:var(--muted);line-height:1.7;min-height:34px;margin:21px 0 10px}.performance-explainer{border-top:1px solid var(--line);padding-top:15px}.performance-explainer summary{font-size:11px;cursor:pointer;min-height:34px}.performance-explainer p{font-size:11px;line-height:1.7;color:var(--muted);margin:10px 0}@media(max-width:360px){.performance-lab{padding:19px}.performance-lab h2{font-size:25px}.performance-metrics{gap:10px}.performance-metrics strong{font-size:23px}.performance-metrics span{font-size:11px}.performance-controls .btn{font-size:11px}}` + `
.performance-track { border-radius:3px; }
.performance-track-label { font-family:ui-monospace,monospace; }
.performance-metrics { font-variant-numeric:tabular-nums; }
`,
    setup:function(){
      const controller=new AbortController(),options={signal:controller.signal};
      let frame=0,running=false,startTime=null,previous=null,intervals=[],hadMotion=false,distance=0,disposed=false;
      const object=$('#performance-object'),track=$('#performance-track'),startButton=$('#performance-start'),cancelButton=$('#performance-cancel'),status=$('#performance-status');
      function measure(){distance=Math.max(0,track.clientWidth-84);}
      function outputResults(){
        const sorted=[...intervals].sort((a,b)=>a-b),mid=Math.floor(sorted.length/2);
        const median=sorted.length?(sorted.length%2?sorted[mid]:(sorted[mid-1]+sorted[mid])/2):null;
        $('#performance-count').textContent=String(intervals.length);$('#performance-median').textContent=median===null?'—':median.toFixed(2);
        $('#performance-max').textContent=intervals.length?Math.max(...intervals).toFixed(2):'—';
      }
      function finish(reason){
        if(!running)return;running=false;cancelAnimationFrame(frame);frame=0;
        startButton.disabled=false;cancelButton.disabled=true;object.style.transform='translateX(0)';outputResults();
        status.textContent=reason+' '+intervals.length+' rAF intervals measured. '+(hadMotion?'The object moved using transform.':'The object remained still.');
      }
      function tick(now){
        frame=0;if(!running||disposed)return;
        if(document.hidden||document.documentElement.dataset.paused==='true'){finish('Stopped because the preview is inactive; results are partial.');return;}
        if(startTime===null)startTime=now;if(previous!==null)intervals.push(now-previous);previous=now;
        const elapsed=now-startTime;
        if(motionAllowed()){
          hadMotion=hadMotion||distance>0;const phase=Math.min(elapsed/2000,1);
          object.style.transform='translateX('+(Math.sin(phase*Math.PI)*distance).toFixed(2)+'px)';
        }else object.style.transform='translateX(0)';
        if(elapsed>=2000){finish('The two-second sample is complete.');return;}
        frame=requestAnimationFrame(tick);
      }
      startButton.addEventListener('click',()=>{
        if(running||disposed)return;
        if(document.hidden||document.documentElement.dataset.paused==='true'){status.textContent='Return to the visible preview before starting a measurement.';return;}
        running=true;startTime=null;previous=null;intervals=[];hadMotion=false;measure();
        ['count','median','max'].forEach(id=>$('#performance-'+id).textContent='—');startButton.disabled=true;cancelButton.disabled=false;
        status.textContent=motionAllowed()?'Measuring for two seconds. Keep this tab active.':'Measuring for two seconds with a stationary object because reduced motion is enabled.';
        frame=requestAnimationFrame(tick);
      },options);
      cancelButton.addEventListener('click',()=>finish('Stopped by the user; results are a partial sample.'),options);
      document.addEventListener('visibilitychange',()=>{if(document.hidden)finish('Stopped because the tab is inactive; results are partial.');},options);
      addEventListener('retouch-visibility',event=>{if(event.detail?.paused)finish('Stopped because the preview is inactive; results are partial.');},options);
      const observer=typeof ResizeObserver==='function'?new ResizeObserver(measure):null;
      if(observer)observer.observe(track);else addEventListener('resize',measure,options);
      function destroy(){if(disposed)return;disposed=true;running=false;cancelAnimationFrame(frame);frame=0;observer?.disconnect();controller.abort();}
      addEventListener('pagehide',destroy,{once:true,signal:controller.signal});return destroy;
    },
    usage:'Use measurement alongside visual judgment and state its scope. This lab observes local callback timestamps over two seconds. It illustrates scheduling variation but does not replace DevTools profiling, rendering measurement, Lighthouse, or Core Web Vitals field data.',
    steps:['Start measurement and wait two seconds.','Compare interval count, median, and maximum; all come from the observed sample.','Run it again and stop early to inspect partial results.','Enable reduced motion and repeat; callbacks are measured while the object stays still.'],
    accessibility:['The experiment starts only after an explicit action and includes a stop control.','Reduced motion removes object travel while keeping measurement available.','Results and status use text, not color alone.'],
    performance:['The loop is bounded to two seconds and stops when the preview is paused, the tab is hidden, or the document closes.','One object moves through transform without a permanent interval.','Metrics are written at completion rather than on every frame.','rAF values do not prove a Core Web Vitals pass or real-user performance.'],
    principles:[{title:'Honest evidence',body:'Show only observed values and explain their limits.'},{title:'Bounded work',body:'The experiment has a clear start, end, and cancellation path.'}],related:['spring-lab','reduced-motion','visual-qa'],sources:['https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame','https://web.dev/articles/animations-guide','https://web.dev/articles/vitals']
  },
  {
    id:'visual-qa',category:'quality',title:'A review you can trust',summary:'A persisted manual checklist records honest progress and review notes.',tags:['quality','qa','checklist','review','persistence'],
    html:`<section class="qa-demo"><header><span class="eyebrow">REVIEW CHECKLIST</span><h2>Manual review</h2><p class="muted">A manual checklist. Mark items only after inspecting them.</p></header><div class="qa-progress"><span id="qa-progress-text">0 of 8 reviewed</span><span class="tag">Manual review</span><progress id="qa-progress" max="8" value="0" aria-label="Number of completed manual checks"></progress></div><fieldset class="qa-checklist"><legend class="sr-only">Interface checks</legend><label><input type="checkbox" data-qa="hierarchy"><span><strong>Hierarchy &amp; content</strong><small>Clear priorities, labels, and primary actions.</small></span></label><label><input type="checkbox" data-qa="spacing"><span><strong>Typography &amp; spacing</strong><small>Consistent scale, alignment, and line lengths.</small></span></label><label><input type="checkbox" data-qa="responsive"><span><strong>Responsive layout</strong><small>Inspect mobile, tablet, desktop, and text zoom.</small></span></label><label><input type="checkbox" data-qa="keyboard"><span><strong>Keyboard &amp; focus</strong><small>Tab order, visible focus, Escape, and focus restoration.</small></span></label><label><input type="checkbox" data-qa="states"><span><strong>Complete states</strong><small>Loading, empty, error, success, disabled, and retry.</small></span></label><label><input type="checkbox" data-qa="motion"><span><strong>Motion &amp; interruption</strong><small>Reduced motion and repeated input work correctly.</small></span></label><label><input type="checkbox" data-qa="themes"><span><strong>Color &amp; themes</strong><small>Contrast, non-color status, light and dark themes.</small></span></label><label><input type="checkbox" data-qa="resilience"><span><strong>Resilience &amp; performance</strong><small>Input is preserved, fallbacks work, and loops stop.</small></span></label></fieldset><label class="qa-note-label" for="qa-notes">Review notes</label><textarea id="qa-notes" rows="3" maxlength="2000" placeholder="Example: 390 px · dark theme · dialog focus needs adjustment…"></textarea><div class="qa-actions"><button type="button" class="btn btn-primary" id="qa-export">Download JSON</button><button type="button" class="btn" id="qa-reset">Reset checklist</button></div><output id="qa-status" aria-live="polite">This example has not run any automated checks.</output><p class="qa-disclaimer">Checkmarks record your review. They are not accessibility certification or automated audit results.</p></section>`,
    css:`.qa-demo{max-width:580px;width:100%;padding:27px;border:1px solid var(--line);border-radius:15px;background:var(--surface);text-align:left}.qa-demo>.eyebrow,.qa-demo header .eyebrow{font-size:11px}.qa-demo h2{font-size:29px;letter-spacing:-1px;margin:12px 0 9px}.qa-demo header>p{font-size:11px;line-height:1.6}.qa-progress{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:23px 0 12px}.qa-progress>span:first-child{font-size:11px;font-weight:550}.qa-progress .tag{font-size:11px}.qa-progress progress{width:100%;height:5px;appearance:none;border:0;border-radius:4px;overflow:hidden;background:var(--surface-2);accent-color:var(--accent)}.qa-progress progress::-webkit-progress-bar{background:var(--surface-2)}.qa-progress progress::-webkit-progress-value{background:var(--accent)}.qa-progress progress::-moz-progress-bar{background:var(--accent)}.qa-checklist{border:0!important;padding:0!important;margin:0}.qa-checklist label{display:flex;gap:12px;align-items:flex-start;border-bottom:1px solid var(--line);padding:13px 0;cursor:pointer}.qa-checklist input{margin:1px 0 0;flex-shrink:0}.qa-checklist span{display:grid;gap:5px}.qa-checklist strong{font-size:11px;font-weight:550}.qa-checklist small{font-size:11px;color:var(--muted);line-height:1.5}.qa-checklist label:has(input:checked) strong{color:var(--accent)}.qa-note-label{font-size:11px;display:block;margin:21px 0 8px}.qa-demo textarea{width:100%;font-size:11px;resize:vertical;line-height:1.6;min-height:85px}.qa-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:15px}.qa-actions .btn{font-size:11px}.qa-demo output{display:block;font-size:11px;color:var(--muted);line-height:1.6;min-height:28px;margin-top:16px}.qa-disclaimer{font-size:11px;line-height:1.6;color:var(--muted);padding-top:12px;border-top:1px solid var(--line);margin:8px 0 0}@media(max-width:350px){.qa-demo{padding:19px}.qa-demo h2{font-size:25px}.qa-checklist strong{font-size:11px}.qa-checklist small{font-size:11px}.qa-actions .btn{width:100%}}` + `
.qa-checklist { border-block:1px solid var(--line); }
.qa-checklist label:has(input:checked) { text-decoration:line-through;text-decoration-thickness:1px; }
.qa-progress { font-variant-numeric:tabular-nums; }
`,
    setup:function(){
      const controller=new AbortController(),options={signal:controller.signal},downloads=new Map();
      const key='visual-qa-v1',checks=$$('[data-qa]'),status=$('#qa-status');let disposed=false;
      let saved=safeStore.get(key,{checked:[],notes:''});
      if(!saved||!Array.isArray(saved.checked)||typeof saved.notes!=='string')saved={checked:[],notes:''};
      checks.forEach(input=>input.checked=saved.checked.includes(input.dataset.qa));$('#qa-notes').value=saved.notes.slice(0,2000);
      function update(message){
        const checked=checks.filter(input=>input.checked).map(input=>input.dataset.qa);
        $('#qa-progress').value=checked.length;$('#qa-progress-text').textContent=checked.length+' of '+checks.length+' reviewed';if(message)status.textContent=message;return checked;
      }
      function persist(){
        const checked=update(),ok=safeStore.set(key,{checked,notes:$('#qa-notes').value,updatedAt:new Date().toISOString()});
        status.textContent=ok?'Manual review notes are saved in this browser.':'Storage is unavailable. Use Download JSON to preserve your review.';
      }
      checks.forEach(input=>input.addEventListener('change',persist,options));$('#qa-notes').addEventListener('change',persist,options);
      $('#qa-reset').addEventListener('click',()=>{checks.forEach(input=>input.checked=false);$('#qa-notes').value='';persist();status.textContent+=' Checklist reset.';},options);
      $('#qa-export').addEventListener('click',()=>{
        const checked=update(),report={title:'Retouch UI — Manual review',reviewType:'manual-user-checklist',generatedAt:new Date().toISOString(),automatedAuditPerformed:false,completed:checked.length,total:checks.length,checks:checks.map(input=>({id:input.dataset.qa,label:input.closest('label').querySelector('strong').textContent,checked:input.checked})),notes:$('#qa-notes').value,limitations:'Self-reported manual review; not accessibility certification or automated test results.'};
        const blob=new Blob([JSON.stringify(report,null,2)],{type:'application/json;charset=utf-8'}),url=URL.createObjectURL(blob),link=document.createElement('a');
        link.href=url;link.download='retouch-ui-manual-review.json';document.body.append(link);link.click();link.remove();
        downloads.set(url,setTimeout(()=>{URL.revokeObjectURL(url);downloads.delete(url);},1000));
        status.textContent='Manual-review download requested. Check your browser downloads.';
      },options);
      function destroy(){if(disposed)return;disposed=true;controller.abort();for(const [url,timer] of downloads){clearTimeout(timer);URL.revokeObjectURL(url);}downloads.clear();}
      addEventListener('pagehide',destroy,{once:true,signal:controller.signal});update();
      if(saved.checked.length||saved.notes)status.textContent='Previous manual review notes restored. This example has not run any automated checks.';return destroy;
    },
    usage:'Use this checklist as a traceable record of human review. A checked item means the user has inspected it; the example does not execute tests or certify standards compliance. Record viewport, browser, actions, and findings, then export the notes for discussion.',
    steps:['Inspect an aspect and mark its row; progress follows the checked items.','Record viewport and findings, then leave the notes field to save.','Reload the example to check restored progress.','Download JSON to inspect the timestamp, checklist, notes, and explicit absence of an automated audit.','Reset to start another review.'],
    accessibility:['Labels include their checkboxes and descriptions for a larger hit area.','Progress uses a named native element.','Save and export feedback use a live region.'],
    performance:['Storage is updated only when a checkbox or note changes.','Notes stay local and are not uploaded to a server.','Export object URLs are released after the download request.'],
    principles:[{title:'Evidence over badges',body:'The checklist records human review without inventing an automated pass.'},{title:'Reproducible review',body:'Context notes and exports make findings easier to reproduce.'}],related:['responsive-lab','performance-lab','keyboard-focus'],sources:['https://www.w3.org/WAI/test-evaluate/preliminary/','https://www.w3.org/WAI/test-evaluate/','https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage']
  }
];

const qualityHeights={'responsive-lab':[580,760],'performance-lab':[580,740],'visual-qa':[580,760]};
for (const demo of qualityDemos) {
  [demo.cardHeight,demo.previewHeight]=qualityHeights[demo.id];
  demo.css += `
    .responsive-lab,.performance-lab,.qa-demo{overflow-wrap:anywhere}
    .performance-lab,.qa-demo{padding:24px;border-radius:24px;box-shadow:0 8px 28px #00000004}
    .responsive-lab h2,.performance-lab h2,.qa-demo h2{font-size:26px;letter-spacing:-.75px;line-height:1.2}
    .responsive-lab header>p,.performance-lab>p,.qa-demo header>p{font-size:12px;line-height:1.65}
    .responsive-lab .eyebrow,.performance-lab>.eyebrow,.qa-demo header .eyebrow,.qa-progress .tag{font-size:11px;line-height:1.5}
    .responsive-controls label,.responsive-controls output,.responsive-measure{font-size:12px;line-height:1.5}.responsive-controls{grid-template-columns:minmax(90px,1fr) minmax(80px,1.5fr) 54px;gap:12px}.responsive-controls input{min-height:44px}.responsive-measure{flex-wrap:wrap;gap:8px 16px}
    .responsive-stage{border-radius:22px;padding:14px}.responsive-sample{border-radius:18px}.responsive-copy{padding:24px}.responsive-copy>.eyebrow{font-size:11px}.responsive-copy h3{font-size:26px;line-height:1.16;letter-spacing:-.6px}.responsive-copy p{font-size:12px;line-height:1.65}.responsive-copy .btn{font-size:12px;min-height:44px}.responsive-copy output{font-size:12px;line-height:1.5;min-height:18px}
    .responsive-features strong{font-size:12px;line-height:1.5}.responsive-features small{font-size:11px;line-height:1.55}.responsive-note{font-size:11px;line-height:1.65}
    .performance-controls .btn,.qa-actions .btn{font-size:12px;min-height:44px}.performance-track-label{font-size:11px;letter-spacing:.025em}.performance-track{height:125px;border-radius:18px}
    .performance-metrics span,.performance-metrics small{font-size:11px;line-height:1.5}.performance-metrics strong{font-size:28px;letter-spacing:-.5px}.performance-status{font-size:12px;line-height:1.65}.performance-explainer summary{font-size:12px;min-height:44px;line-height:1.5}.performance-explainer p{font-size:12px;line-height:1.65}
    .qa-progress>span:first-child{font-size:12px}.qa-checklist label{min-height:54px;padding:12px 0}.qa-checklist strong{font-size:12px;line-height:1.5}.qa-checklist small{font-size:11px;line-height:1.6}.qa-checklist input{margin-top:3px}.qa-note-label{font-size:12px}.qa-demo textarea{font-size:16px;min-height:90px}.qa-demo output{font-size:12px;line-height:1.65}.qa-disclaimer{font-size:11px;line-height:1.65}
    [data-compact="true"] .performance-lab,[data-compact="true"] .qa-demo{padding:20px}
    [data-compact="true"] .responsive-lab header{margin-bottom:12px}[data-compact="true"] .responsive-lab h2,[data-compact="true"] .performance-lab h2,[data-compact="true"] .qa-demo h2{font-size:23px}
    [data-compact="true"] .responsive-stage{padding:10px}[data-compact="true"] .responsive-visual{min-height:80px;padding:10px}[data-compact="true"] .responsive-visual span{height:60px;width:56px;margin:0 -12px}[data-compact="true"] .responsive-copy{padding:18px}
    [data-compact="true"] .responsive-copy h3{font-size:23px;margin:10px 0}[data-compact="true"] .responsive-features{padding:16px;gap:12px}
    [data-compact="true"] .performance-track{margin:18px 0;height:116px}[data-compact="true"] .performance-metrics{margin-top:18px;padding-top:16px}
    @media(min-width:560px){.qa-checklist{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 20px}}
    @media(max-width:420px){.responsive-controls{grid-template-columns:1fr 54px;gap:4px 12px}.responsive-controls label{grid-column:1/-1}.responsive-features>div{grid-template-columns:1fr;gap:4px}.responsive-stage{padding:10px}.responsive-copy{padding:18px}.performance-metrics{gap:10px}.performance-metrics strong{font-size:24px}.qa-demo,.performance-lab{padding:18px}.qa-actions{display:grid;grid-template-columns:1fr;width:100%}.qa-actions .btn{width:100%}}
  `;
}
