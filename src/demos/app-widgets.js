/** Composed app widgets: three live, state-preserving versions per task. */
const sharedCSS="\n.aw-widget,:where(.aw-widget) *{box-sizing:border-box}\n.aw-widget{--aw-bg:#fff;--aw-ink:#23252a;--aw-muted:#74767f;--aw-line:#ececf0;--aw-soft:#f5f5f7;--aw-accent:#2767ed;--aw-on-accent:#fff;--aw-lime:#d6f65b;position:relative;isolation:isolate;display:flex;flex-direction:column;gap:12px;width:100%;height:100%;min-width:0;padding:18px;overflow:hidden;border:1px solid var(--aw-line);border-radius:27px;background:var(--aw-bg);color:var(--aw-ink);font-family:Geist,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;font-size:12px;line-height:1.35;font-weight:400;container-type:inline-size;box-shadow:0 2px 4px #15151d03}\n:where(.aw-widget) .aw-body{position:relative;display:flex;flex:1;flex-direction:column;min-width:0;min-height:0;gap:10px}\n:where(.aw-widget) h2,:where(.aw-widget) h3,:where(.aw-widget) p{margin:0;font:inherit}:where(.aw-widget) strong{font-weight:550}:where(.aw-widget) button,:where(.aw-widget) input,:where(.aw-widget) select,:where(.aw-widget) textarea{font:inherit;letter-spacing:inherit;touch-action:manipulation}:where(.aw-widget) button{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:0;min-height:0;padding:0;border:0;border-radius:0;background:none;color:inherit;box-shadow:none;cursor:pointer}:where(.aw-widget) button:hover{background:var(--aw-soft)}:where(.aw-widget) button:disabled{opacity:.45;cursor:not-allowed}:where(.aw-widget) button:focus-visible,:where(.aw-widget) input:focus-visible,:where(.aw-widget) select:focus-visible,:where(.aw-widget) textarea:focus-visible{outline:2px solid var(--aw-accent);outline-offset:3px}:where(.aw-widget) button:active:not(:disabled){transform:scale(.97)}:where(.aw-widget) input,:where(.aw-widget) select,:where(.aw-widget) textarea{min-width:0;max-width:100%;margin:0;color:inherit}:where(.aw-widget) [hidden]{display:none!important}:where(.aw-widget) .aw-icon{display:block;width:20px;height:20px;flex-shrink:0;max-width:none}:where(.aw-widget) .aw-row{display:flex;align-items:center;justify-content:space-between;gap:10px;min-width:0}:where(.aw-widget) .aw-muted{color:var(--aw-muted)}:where(.aw-widget) .aw-small{font-size:10px;line-height:1.4}:where(.aw-widget) .aw-title{font-size:14px;font-weight:550;letter-spacing:-.3px}:where(.aw-widget) .aw-label{font-size:10px;color:var(--aw-muted);line-height:1.35}:where(.aw-widget) .aw-number{font-size:42px;font-weight:500;letter-spacing:-1.8px;line-height:1.04;font-variant-numeric:tabular-nums}:where(.aw-widget) .aw-number small{font-size:14px;letter-spacing:-.2px;margin-left:3px}:where(.aw-widget) .aw-round{flex-shrink:0;display:inline-flex;width:34px;height:34px;border-radius:50%;background:var(--aw-soft)}:where(.aw-widget) .aw-round .aw-icon{width:17px;height:17px}:where(.aw-widget) .aw-pill{min-height:32px;padding:6px 12px;border-radius:30px;background:var(--aw-soft);font-size:11px;white-space:nowrap}:where(.aw-widget) .aw-switch{position:relative;width:44px;height:28px;flex-shrink:0;border-radius:30px;background:var(--aw-line);transition:background .2s}:where(.aw-widget) .aw-switch:after{content:'';position:absolute;left:3px;top:3px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 3px #0002;transition:transform .24s cubic-bezier(.2,.8,.2,1)}:where(.aw-widget) .aw-switch[aria-checked=\"true\"]{background:var(--aw-accent)}:where(.aw-widget) .aw-switch[aria-checked=\"true\"]:after{transform:translateX(16px)}:where(.aw-widget) .aw-live{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}:where(.aw-widget) .aw-avatar{display:block;object-fit:contain;border-radius:50%;flex-shrink:0;background:#e9e2f9}:where(.aw-widget) .aw-variant-bar{display:flex;align-items:center;justify-content:space-between;gap:3px;flex-shrink:0;margin-top:auto;padding-top:9px;border-top:1px solid var(--aw-line)}:where(.aw-widget) .aw-variant-bar button{flex:1;min-height:26px;padding:4px 6px;border-radius:8px;color:var(--aw-muted);font-size:10px;line-height:1.1;white-space:nowrap;transition:background .18s,color .18s}:where(.aw-widget) .aw-variant-bar button[aria-pressed=\"true\"]{background:var(--aw-soft);color:var(--aw-ink);font-weight:550}:where(.aw-widget) .aw-kicker{font-size:9px;color:var(--aw-muted);letter-spacing:.06em;text-transform:uppercase}:where(.aw-widget) .aw-micro{font-size:9px;color:var(--aw-muted)}:where(.aw-widget) .aw-inset{background:var(--aw-soft);border-radius:16px}:where(.aw-widget) .aw-action{min-height:32px;padding:6px 13px;border-radius:18px;background:var(--aw-ink);color:var(--aw-bg);font-size:11px}:where(.aw-widget) .aw-action:hover{background:var(--aw-accent);color:var(--aw-on-accent)}:where(.aw-widget) .aw-action .aw-icon{width:15px;height:15px}\n.aw-widget.aw-ink{--aw-bg:#1d1e22;--aw-ink:#f8f8fa;--aw-muted:#aaabb4;--aw-line:#ffffff12;--aw-soft:#ffffff0b;--aw-accent:#c8ddff;--aw-on-accent:#18263f}\n[data-theme=\"dark\"] .aw-widget{--aw-bg:#24252a;--aw-ink:#f5f5f8;--aw-muted:#b1b3bd;--aw-line:#ffffff12;--aw-soft:#ffffff09;--aw-accent:#a6c5ff;--aw-on-accent:#152645}\n[data-theme=\"dark\"] .aw-widget.aw-ink{--aw-bg:#17181c;--aw-soft:#ffffff0b}\n:where(.aw-widget) .aw-body,:where(.aw-widget) .aw-body>*{min-width:0}\n#demo-root:has(>.aw-widget){max-width:600px;padding:24px}#demo-root>.aw-square{width:min(100%,310px);height:280px;margin:auto}#demo-root>.aw-wide{height:280px}#demo-root>.aw-large{height:390px;max-width:410px;margin:auto}[data-compact=\"true\"] #demo-root:has(>.aw-widget){padding:12px}[data-compact=\"true\"] #demo-root>.aw-widget{width:100%;max-width:none;height:calc(100vh - 24px);min-height:230px}[data-compact=\"true\"] #demo-root>.aw-large{min-height:340px}\n@container(max-width:260px){:where(.aw-widget) .aw-number{font-size:36px}:where(.aw-widget) .aw-title{font-size:13px}:where(.aw-widget) .aw-variant-bar button{font-size:9px;padding-inline:3px}}\n@media(max-width:400px){.aw-widget{padding:16px;gap:10px}:where(.aw-widget) .aw-note-input{font-size:16px}}\n@media(pointer:coarse){:where(.aw-widget) .aw-variant-bar button{min-height:36px}.aw-widget.aw-focus .aw-focus-duration{font-size:16px;min-height:32px;max-width:92px}}\n@media(prefers-reduced-motion:reduce){:where(.aw-widget) *,:where(.aw-widget) *:before,:where(.aw-widget) *:after{animation:none!important;transition:none!important}}[data-motion=\"reduce\"] :where(.aw-widget) *,[data-motion=\"reduce\"] :where(.aw-widget) *:before,[data-motion=\"reduce\"] :where(.aw-widget) *:after{animation:none!important;transition:none!important}\n";

export const appWidgetDemos = [
{
  "category": "apps",
  "sourceModule": "app-widgets",
  "previewHeight": 470,
  "id": "app-connectivity",
  "title": "Wi-Fi control",
  "size": "square",
  "rowSpan": 1,
  "columnSpan": 1,
  "summary": "A compact connectivity switch with a working sample-network disclosure. Three compositions preserve the same working state.",
  "tags": [
    "app",
    "connectivity",
    "switch",
    "disclosure",
    "bento"
  ],
  "related": [
    "app-charging",
    "app-weather",
    "settings-layout"
  ],
  "usage": "Use a small connectivity widget for one visible state and a direct control. The switch and network choices here update local interface state only; they do not read or change the device network. The network disclosure stays inside the same component and returns focus when it closes.",
  "steps": [
    "Compare Signal, Radar, Panel using the version controls.",
    "Turn on the Wi-Fi switch.",
    "Open the arrow button and choose Studio or Guest.",
    "Close the network list, then turn Wi-Fi off."
  ],
  "accessibility": [
    "The native button exposes role=\"switch\" and an accurate aria-checked value.",
    "The network disclosure has a named group, an expanded state, keyboard-operable choices, and focus return.",
    "Visible status distinguishes the local sample from operating-system network control.",
    "Version buttons expose their selected state; arrow keys, Home, and End move between versions without resetting the task."
  ],
  "performance": [
    "No network request, polling, or device permission is used.",
    "The switch uses a short transform transition and honors reduced motion.",
    "All listeners are scoped to the widget and released by its cleanup function.",
    "Versions rearrange the same nodes. A short opacity/transform transition is cancellable and respects reduced motion."
  ],
  "principles": [
    {
      "title": "One state, one control",
      "body": "The switch, icon, and connection text reflect the same enabled value."
    },
    {
      "title": "Reveal choices in context",
      "body": "Network selection is secondary, so it appears only when the disclosure is requested."
    }
  ],
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/switch/",
    "https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/",
    "https://phosphoricons.com/"
  ],
  "html": "<section class=\"aw-widget aw-square aw-connectivity\" data-app-widget=\"app-connectivity\" data-aw-variant=\"signal\" aria-label=\"Wi-Fi control\"><div class=\"aw-body\"><div class=\"aw-wifi-main\"><div class=\"aw-row aw-wifi-top\"><span class=\"aw-kicker\">Connection</span><button type=\"button\" class=\"aw-round aw-wifi-open\" data-tour=\"wifi-networks\" aria-label=\"Choose a sample Wi-Fi network\" aria-expanded=\"false\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-arrow-up-right\"/></svg></button></div><div class=\"aw-wifi-signal\" aria-hidden=\"true\"><span class=\"aw-wifi-ring\"></span><span class=\"aw-wifi-ring\"></span><span class=\"aw-wifi-orb\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-wifi-high\"/></svg></span><span class=\"aw-wifi-dot\"></span><span class=\"aw-wifi-dot\"></span></div><div class=\"aw-wifi-bottom\"><div><h2 class=\"aw-title\">Wi-Fi</h2><p class=\"aw-small aw-muted aw-wifi-status\">Off · local demo</p></div><button type=\"button\" class=\"aw-switch\" role=\"switch\" aria-checked=\"false\" aria-label=\"Wi-Fi\" data-tour=\"wifi-toggle\"></button></div></div><div class=\"aw-wifi-networks\" role=\"group\" aria-label=\"Sample Wi-Fi networks\" hidden><div class=\"aw-row\"><h2 class=\"aw-title\">Choose a network</h2><button type=\"button\" class=\"aw-round aw-wifi-close\" aria-label=\"Close network choices\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-x\"/></svg></button></div><button type=\"button\" class=\"aw-network\" data-network=\"Studio\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-wifi-high\"/></svg><span>Studio<small>Workspace</small></span><span class=\"aw-network-check\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-check\"/></svg></span></button><button type=\"button\" class=\"aw-network\" data-network=\"Guest\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-wifi-high\"/></svg><span>Guest<small>Visitors</small></span><span class=\"aw-network-check\" hidden><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-check\"/></svg></span></button><span class=\"aw-micro\">Sample networks · local only</span></div></div><div class=\"aw-variant-bar\" role=\"group\" aria-label=\"Wi-Fi control version\"><button type=\"button\" data-aw-variant-choice=\"signal\" aria-pressed=\"true\" title=\"A large connection symbol and direct power control.\">Signal</button><button type=\"button\" data-aw-variant-choice=\"radar\" aria-pressed=\"false\" title=\"Concentric signal rings make the connection the focal point.\">Radar</button><button type=\"button\" data-aw-variant-choice=\"panel\" aria-pressed=\"false\" title=\"A split control-panel composition keeps status beside the switch.\">Panel</button></div><span class=\"aw-live\" data-aw-live role=\"status\" aria-live=\"polite\"></span></section>",
  "variants": [
    {
      "id": "signal",
      "label": "Signal",
      "description": "A large connection symbol and direct power control."
    },
    {
      "id": "radar",
      "label": "Radar",
      "description": "Concentric signal rings make the connection the focal point."
    },
    {
      "id": "panel",
      "label": "Panel",
      "description": "A split control-panel composition keeps status beside the switch."
    }
  ],
  css:sharedCSS+".aw-connectivity{--aw-accent:#276aeb}.aw-wifi-main{display:flex;flex-direction:column;justify-content:space-between;gap:8px;height:100%}.aw-wifi-top{z-index:2}.aw-wifi-signal{display:flex;position:relative;align-items:center;justify-content:center;align-self:flex-start;flex:1;min-height:45px;width:100%}.aw-widget .aw-wifi-orb{display:grid;place-items:center;width:66px;height:66px;border-radius:20px;background:var(--aw-soft);color:var(--aw-muted);transition:background .25s,color .25s,box-shadow .25s}.aw-widget .aw-wifi-orb .aw-icon{width:35px;height:35px}.aw-connectivity[data-enabled=\"true\"] .aw-wifi-orb{color:#fff;background:#276aeb;box-shadow:0 8px 22px #276aeb24}.aw-wifi-bottom{display:flex;align-items:center;justify-content:space-between;gap:10px}.aw-widget .aw-wifi-bottom .aw-title{font-size:21px;letter-spacing:-.7px;margin-bottom:3px}.aw-wifi-ring,.aw-wifi-dot{display:none}.aw-wifi-networks{display:flex;flex-direction:column;gap:8px;height:100%}.aw-widget .aw-network{width:100%;min-height:45px;padding:7px 10px;border-radius:11px;justify-content:flex-start;background:var(--aw-soft);gap:10px}.aw-network>span:not(.aw-network-check){display:flex;flex-direction:column;align-items:flex-start;font-size:12px}.aw-network small{font-size:9px;color:var(--aw-muted)}.aw-network-check{margin-left:auto;color:var(--aw-accent)}.aw-wifi-networks>.aw-micro{margin-top:auto}.aw-connectivity[data-aw-variant=\"radar\"] .aw-wifi-signal{position:absolute;inset:25px 0 35px;width:auto;overflow:hidden}.aw-connectivity[data-aw-variant=\"radar\"] .aw-wifi-orb{width:52px;height:52px;border-radius:50%;z-index:1}.aw-connectivity[data-aw-variant=\"radar\"] .aw-wifi-ring{position:absolute;display:block;width:94px;height:94px;border:1px solid var(--aw-line);border-radius:50%}.aw-connectivity[data-aw-variant=\"radar\"] .aw-wifi-ring:nth-child(2){width:142px;height:142px}.aw-connectivity[data-aw-variant=\"radar\"] .aw-wifi-dot{display:block;position:absolute;width:7px;height:7px;border-radius:50%;background:var(--aw-line);transform:translate(62px,-26px)}.aw-connectivity[data-aw-variant=\"radar\"] .aw-wifi-dot:last-child{transform:translate(-41px,15px)}.aw-connectivity[data-aw-variant=\"radar\"][data-enabled=\"true\"] .aw-wifi-dot{background:#276aeb}.aw-connectivity[data-aw-variant=\"radar\"] .aw-wifi-bottom{z-index:2}.aw-connectivity[data-aw-variant=\"panel\"] .aw-wifi-main{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:32px 1fr;gap:16px}.aw-connectivity[data-aw-variant=\"panel\"] .aw-wifi-top{grid-column:1/-1}.aw-connectivity[data-aw-variant=\"panel\"] .aw-wifi-signal{border-radius:18px;background:var(--aw-soft);height:100%}.aw-connectivity[data-aw-variant=\"panel\"] .aw-wifi-orb{background:transparent!important;box-shadow:none;color:var(--aw-muted)}.aw-connectivity[data-aw-variant=\"panel\"][data-enabled=\"true\"] .aw-wifi-orb{color:#276aeb}.aw-connectivity[data-aw-variant=\"panel\"] .aw-wifi-bottom{flex-direction:column;align-items:flex-start;justify-content:center;gap:16px}" + `
.aw-connectivity .aw-wifi-signal { outline:1px dashed var(--aw-line);outline-offset:5px; }
.aw-connectivity .aw-network[aria-selected=true] { border-inline-start:2px solid currentColor; }
.aw-connectivity .aw-title { letter-spacing:-.05em; }
`,
  setup:function(context={}){
      const root=context.root||document.querySelector('#demo-root');if(!root)return()=>{};
      const $=selector=>root.querySelector(selector),$$=selector=>[...root.querySelectorAll(selector)];
      const controller=new AbortController(),signal=controller.signal;
      context.signal?.addEventListener('abort',()=>controller.abort(),{once:true,signal});if(context.signal?.aborted)controller.abort();
      const say=text=>context.announce?context.announce(text):($('[data-aw-live]').textContent=text);
      const emit=(action,detail={})=>root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:'app-connectivity',action,...detail}}));
      let enabled=false,network='Studio';const card=$('[data-app-widget]')||root,opener=$('.aw-wifi-open'),panel=$('.aw-wifi-networks');
      const panelId='aw-networks-'+Math.random().toString(36).slice(2);panel.id=panelId;opener.setAttribute('aria-controls',panelId);
      function render(){card.dataset.enabled=String(enabled);$('[role="switch"]').setAttribute('aria-checked',String(enabled));$('.aw-wifi-status').textContent=enabled?'On · '+network:'Off · local demo';$$('[data-network]').forEach(button=>{button.setAttribute('aria-pressed',String(network===button.dataset.network));button.querySelector('.aw-network-check').hidden=network!==button.dataset.network;});}
      function disclosure(open){$('.aw-wifi-main').hidden=open;panel.hidden=!open;opener.setAttribute('aria-expanded',String(open));(open?$('.aw-wifi-close'):opener).focus();}
      $('[role="switch"]').addEventListener('click',()=>{enabled=!enabled;render();say(enabled?'Wi-Fi is on in this local sample.':'Wi-Fi is off in this local sample.');emit('wifi-toggle',{enabled});},{signal});
      opener.addEventListener('click',()=>{disclosure(true);emit('network-open');},{signal});$('.aw-wifi-close').addEventListener('click',()=>disclosure(false),{signal});
      $$('[data-network]').forEach(button=>button.addEventListener('click',()=>{network=button.dataset.network;const wasOff=!enabled;enabled=true;render();disclosure(false);say(network+' selected in the local sample.');if(wasOff)emit('wifi-toggle',{enabled});emit('network-select',{network});},{signal}));
      panel.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();disclosure(false);}},{signal});
      render();
      // Versions rearrange the existing live content; they never remount it.
      const variantCard=$('[data-app-widget]')||root;
      const variantButtons=$$('[data-aw-variant-choice]');
      let variantAnimation=null;
      const variantMotion=window.matchMedia?.('(prefers-reduced-motion:reduce)');
      function chooseVariant(value,notify=true){
        const choice=variantButtons.find(button=>button.dataset.awVariantChoice===value);
        if(!choice||signal.aborted)return;
        const changed=variantCard.dataset.awVariant!==value;
        variantCard.dataset.awVariant=value;
        variantButtons.forEach(button=>button.setAttribute('aria-pressed',String(button===choice)));
        variantAnimation?.cancel();variantAnimation=null;
        if(changed&&notify){
          if(!variantMotion?.matches&&document.documentElement.dataset.motion!=='reduce')variantAnimation=$('.aw-body')?.animate?.([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});
          variantAnimation?.finished?.catch(()=>{});
          say(choice.textContent.trim()+' version. Your current state is preserved.');
          root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:variantCard.dataset.appWidget,action:'variant-change',variant:value}}));
        }
      }
      variantButtons.forEach((button,index)=>{
        button.addEventListener('click',()=>chooseVariant(button.dataset.awVariantChoice),{signal});
        button.addEventListener('keydown',event=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
          event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?variantButtons.length-1:(index+(event.key==='ArrowRight'?1:-1)+variantButtons.length)%variantButtons.length;
          variantButtons[next].focus();chooseVariant(variantButtons[next].dataset.awVariantChoice);
        },{signal});
      });
      const variantPreferenceChanged=()=>{if(variantMotion?.matches){variantAnimation?.cancel();variantAnimation=null;}};
      variantMotion?.addEventListener?.('change',variantPreferenceChanged);
      signal.addEventListener('abort',()=>{variantAnimation?.cancel();variantMotion?.removeEventListener?.('change',variantPreferenceChanged);},{once:true});
      chooseVariant(variantCard.dataset.awVariant||variantButtons[0]?.dataset.awVariantChoice,false);
return()=>controller.abort();
    }
},

{
  "category": "apps",
  "sourceModule": "app-widgets",
  "previewHeight": 470,
  "id": "app-flight",
  "title": "Flight status",
  "size": "square",
  "rowSpan": 1,
  "columnSpan": 1,
  "summary": "A dark flight card that connects boarding state, timing, and progress. Three compositions preserve the same working state.",
  "tags": [
    "app",
    "travel",
    "status",
    "progress",
    "dark"
  ],
  "related": [
    "app-connectivity",
    "app-weather",
    "async-states"
  ],
  "usage": "A compact travel card should identify the route and explain the next useful state. Boarding here changes the local sample between a gate view and an in-flight view. Times and progress are illustrative flight data, with no booking or aviation service connection.",
  "steps": [
    "Compare Boarding, Journey, Gate using the version controls.",
    "Read the departure and destination codes.",
    "Choose Board to enter the sample in-flight state.",
    "Choose On board to return to the gate state."
  ],
  "accessibility": [
    "The boarding button exposes its selected state and updates its accessible label.",
    "The progress indicator has a named progressbar role and a numeric value.",
    "Airport labels and timing remain textual; the airplane icon is decorative.",
    "Version buttons expose their selected state; arrow keys, Home, and End move between versions without resetting the task."
  ],
  "performance": [
    "The card has no automatic timer, requests, or background work.",
    "Progress changes use a bounded CSS transition, disabled under reduced motion.",
    "Cleanup removes the widget action listeners.",
    "Versions rearrange the same nodes. A short opacity/transform transition is cancellable and respects reduced motion."
  ],
  "principles": [
    {
      "title": "Status tells a story",
      "body": "The heading, timing, and progress advance together when the boarding state changes."
    },
    {
      "title": "Keep sample data explicit",
      "body": "The sample-flight label prevents a functional prototype from implying real flight tracking."
    }
  ],
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/button/",
    "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/progressbar_role",
    "https://phosphoricons.com/"
  ],
  "html": "<section class=\"aw-widget aw-square aw-flight aw-ink\" data-app-widget=\"app-flight\" data-aw-variant=\"boarding\" aria-label=\"Flight status\"><div class=\"aw-body\"><div class=\"aw-flight-header\"><span class=\"aw-kicker\">Northbound · sample flight</span><span class=\"aw-flight-badge\">NT 204</span></div><div class=\"aw-flight-summary\"><div class=\"aw-flight-heading\"><p class=\"aw-label aw-flight-label\">Departure in</p><div class=\"aw-number\"><span class=\"aw-flight-time\">26</span><small>min</small></div></div><div class=\"aw-flight-gate\"><span>Gate</span><strong>B18</strong></div></div><div class=\"aw-flight-route\"><div><span class=\"aw-flight-clock\">14:30</span><strong>LHR</strong><span>London</span></div><span class=\"aw-flight-path\"><i></i><span class=\"aw-flight-plane\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-airplane-tilt\"/></svg></span><i></i></span><div><span class=\"aw-flight-clock\">16:30</span><strong>IST</strong><span>Istanbul</span></div></div><div class=\"aw-row aw-flight-bottom\"><span class=\"aw-micro\">Terminal 2 · sample</span><button type=\"button\" class=\"aw-flight-board\" aria-pressed=\"false\" aria-label=\"Board the sample flight\" data-tour=\"flight-board\">Board <svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-arrow-up-right\"/></svg></button></div><div class=\"aw-flight-track\" role=\"progressbar\" aria-label=\"Sample flight progress\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"7\"><span></span></div></div><div class=\"aw-variant-bar\" role=\"group\" aria-label=\"Flight status version\"><button type=\"button\" data-aw-variant-choice=\"boarding\" aria-pressed=\"true\" title=\"A compact boarding pass with a perforated route divider.\">Boarding</button><button type=\"button\" data-aw-variant-choice=\"journey\" aria-pressed=\"false\" title=\"A route-first view connects departure, destination, and progress.\">Journey</button><button type=\"button\" data-aw-variant-choice=\"gate\" aria-pressed=\"false\" title=\"An oversized gate marker makes the next step unmistakable.\">Gate</button></div><span class=\"aw-live\" data-aw-live role=\"status\" aria-live=\"polite\"></span></section>",
  "variants": [
    {
      "id": "boarding",
      "label": "Boarding",
      "description": "A compact boarding pass with a perforated route divider."
    },
    {
      "id": "journey",
      "label": "Journey",
      "description": "A route-first view connects departure, destination, and progress."
    },
    {
      "id": "gate",
      "label": "Gate",
      "description": "An oversized gate marker makes the next step unmistakable."
    }
  ],
  css:sharedCSS+".aw-flight{--aw-accent:#ff805d}.aw-flight-header{display:flex;align-items:center;justify-content:space-between;gap:8px}.aw-flight-badge{font-size:9px;padding:3px 6px;border:1px solid var(--aw-line);border-radius:6px}.aw-flight-summary{display:flex;align-items:center;justify-content:space-between}.aw-widget .aw-flight-heading .aw-number{font-size:37px;margin-top:4px}.aw-flight-gate{display:none}.aw-flight-route{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-top:10px;border-top:1px dashed var(--aw-line);margin-top:auto}.aw-flight-route>div{display:flex;flex-direction:column;gap:1px}.aw-flight-route>div:last-child{text-align:right}.aw-flight-route strong{font-size:22px;font-weight:500;letter-spacing:.04em}.aw-flight-route span{font-size:9px;color:var(--aw-muted)}.aw-flight-path{display:flex;align-items:center;gap:7px;flex:1}.aw-flight-path i{height:1px;border-top:1px dashed var(--aw-line);flex:1}.aw-widget .aw-flight-plane .aw-icon{width:23px;height:23px;color:#ff805d;transform:rotate(45deg)}.aw-flight-bottom{margin-top:auto}.aw-widget .aw-flight-board{font-size:11px;min-height:30px;padding:4px 10px;border-radius:18px;background:#ff805d;color:#211d1a}.aw-widget .aw-flight-board .aw-icon{width:14px;height:14px}.aw-flight-track{height:3px;border-radius:3px;background:var(--aw-line);overflow:hidden}.aw-flight-track>span{display:block;width:7%;height:100%;background:#ff805d;transition:width .36s cubic-bezier(.2,.8,.2,1)}.aw-flight .aw-body{gap:5px}.aw-widget .aw-flight-heading .aw-number{font-size:32px}.aw-flight-route strong{font-size:20px;line-height:1.1}.aw-flight-route{padding-top:8px}.aw-flight[data-aw-variant=\"journey\"] .aw-flight-route{order:1;border:0;padding:14px 0 10px;margin:0}.aw-flight[data-aw-variant=\"journey\"] .aw-flight-summary{order:2}.aw-flight[data-aw-variant=\"journey\"] .aw-flight-route strong{font-size:32px}.aw-flight[data-aw-variant=\"journey\"] .aw-flight-heading{display:flex;align-items:baseline;gap:10px}.aw-flight[data-aw-variant=\"journey\"] .aw-flight-heading .aw-number{font-size:24px}.aw-flight[data-aw-variant=\"journey\"] .aw-flight-bottom{order:4}.aw-flight[data-aw-variant=\"journey\"] .aw-flight-track{order:3;height:5px}.aw-flight[data-aw-variant=\"gate\"] .aw-flight-gate{display:flex;flex-direction:column;align-items:flex-end}.aw-flight[data-aw-variant=\"gate\"] .aw-flight-gate>span{font-size:9px;color:var(--aw-muted)}.aw-flight[data-aw-variant=\"gate\"] .aw-flight-gate strong{font-size:52px;line-height:1;letter-spacing:-2px;color:#ff805d}.aw-flight[data-aw-variant=\"gate\"] .aw-flight-summary{flex:1}.aw-flight[data-aw-variant=\"gate\"] .aw-flight-heading .aw-number{font-size:29px}.aw-flight[data-aw-variant=\"gate\"] .aw-flight-route{border:0;padding:0}.aw-flight[data-aw-variant=\"gate\"] .aw-flight-route>div{flex-direction:row;gap:5px;align-items:baseline}.aw-flight[data-aw-variant=\"gate\"] .aw-flight-route strong{font-size:16px}.aw-flight[data-aw-variant=\"gate\"] .aw-flight-clock{display:none}" + `
.aw-flight .aw-flight-summary { border-block-end:1px solid var(--aw-line);padding-block-end:6px; }
.aw-flight .aw-flight-gate { font-family:ui-monospace,monospace; }
.aw-flight .aw-flight-time { font-variant-numeric:tabular-nums; }
`,
  setup:function(context={}){
      const root=context.root||document.querySelector('#demo-root');if(!root)return()=>{};
      const $=selector=>root.querySelector(selector),$$=selector=>[...root.querySelectorAll(selector)];
      const controller=new AbortController(),signal=controller.signal;context.signal?.addEventListener('abort',()=>controller.abort(),{once:true,signal});if(context.signal?.aborted)controller.abort();
      const say=text=>context.announce?context.announce(text):($('[data-aw-live]').textContent=text);let boarded=false;
      const button=$('.aw-flight-board'),icon=button.querySelector('svg').outerHTML;
      button.addEventListener('click',()=>{boarded=!boarded;$('.aw-flight-label').textContent=boarded?'Arrival in':'Departure in';$('.aw-flight-time').textContent=boarded?'53':'26';button.innerHTML=(boarded?'On board ':'Board ')+icon;button.setAttribute('aria-pressed',String(boarded));button.setAttribute('aria-label',boarded?'Return the sample flight to the gate':'Board the sample flight');const progress=boarded?54:7;$('.aw-flight-track').setAttribute('aria-valuenow',String(progress));$('.aw-flight-track>span').style.width=progress+'%';say(boarded?'Sample flight boarded. Arrival in 53 minutes.':'Sample flight returned to the gate.');root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:'app-flight',action:'boarding-toggle',boarded,progress}}));},{signal});

      // Versions rearrange the existing live content; they never remount it.
      const variantCard=$('[data-app-widget]')||root;
      const variantButtons=$$('[data-aw-variant-choice]');
      let variantAnimation=null;
      const variantMotion=window.matchMedia?.('(prefers-reduced-motion:reduce)');
      function chooseVariant(value,notify=true){
        const choice=variantButtons.find(button=>button.dataset.awVariantChoice===value);
        if(!choice||signal.aborted)return;
        const changed=variantCard.dataset.awVariant!==value;
        variantCard.dataset.awVariant=value;
        variantButtons.forEach(button=>button.setAttribute('aria-pressed',String(button===choice)));
        variantAnimation?.cancel();variantAnimation=null;
        if(changed&&notify){
          if(!variantMotion?.matches&&document.documentElement.dataset.motion!=='reduce')variantAnimation=$('.aw-body')?.animate?.([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});
          variantAnimation?.finished?.catch(()=>{});
          say(choice.textContent.trim()+' version. Your current state is preserved.');
          root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:variantCard.dataset.appWidget,action:'variant-change',variant:value}}));
        }
      }
      variantButtons.forEach((button,index)=>{
        button.addEventListener('click',()=>chooseVariant(button.dataset.awVariantChoice),{signal});
        button.addEventListener('keydown',event=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
          event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?variantButtons.length-1:(index+(event.key==='ArrowRight'?1:-1)+variantButtons.length)%variantButtons.length;
          variantButtons[next].focus();chooseVariant(variantButtons[next].dataset.awVariantChoice);
        },{signal});
      });
      const variantPreferenceChanged=()=>{if(variantMotion?.matches){variantAnimation?.cancel();variantAnimation=null;}};
      variantMotion?.addEventListener?.('change',variantPreferenceChanged);
      signal.addEventListener('abort',()=>{variantAnimation?.cancel();variantMotion?.removeEventListener?.('change',variantPreferenceChanged);},{once:true});
      chooseVariant(variantCard.dataset.awVariant||variantButtons[0]?.dataset.awVariantChoice,false);
      return()=>controller.abort();
    }
},

{
  "category": "apps",
  "sourceModule": "app-widgets",
  "previewHeight": 470,
  "id": "app-activity",
  "title": "Walking activity",
  "size": "wide",
  "rowSpan": 1,
  "columnSpan": 2,
  "summary": "Walking statistics with an actual elapsed timer and an explicit sample route. Three compositions preserve the same working state.",
  "tags": [
    "app",
    "activity",
    "timer",
    "metrics",
    "wide"
  ],
  "related": [
    "app-calendar",
    "app-focus",
    "accessible-charts"
  ],
  "usage": "Use an activity summary to make one primary measurement readable at a glance, then support it with time and pace. This example runs a real elapsed timer over an illustrative walking route. Distance and steps are calculated sample values; the widget does not read GPS, fitness, or health data.",
  "steps": [
    "Compare Route, Metrics, Trail using the version controls.",
    "Start the walk using the play control.",
    "Wait a few seconds and watch elapsed time and sample steps update.",
    "Pause the walk; start again to resume from the same point."
  ],
  "accessibility": [
    "The start/pause button names its current action and exposes an active state.",
    "Changing time is not announced every second, avoiding repetitive screen-reader output.",
    "Measurement labels, units, and the sample-route label remain visible.",
    "Version buttons expose their selected state; arrow keys, Home, and End move between versions without resetting the task."
  ],
  "performance": [
    "A one-second interval runs only while the walk is active.",
    "Elapsed time uses a timestamp rather than assuming timer callbacks arrive exactly on schedule.",
    "The timer stops after a bounded one-hour sample session and is cleared on cleanup.",
    "Versions rearrange the same nodes. A short opacity/transform transition is cancellable and respects reduced motion."
  ],
  "principles": [
    {
      "title": "Measurements need units",
      "body": "Distance, time, pace, and steps are labeled rather than relying on position or icon recognition."
    },
    {
      "title": "Separate measurement from simulation",
      "body": "Elapsed time is real; route distance and step count remain clearly identified sample data."
    }
  ],
  "sources": [
    "https://developer.mozilla.org/en-US/docs/Web/API/Performance/now",
    "https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval",
    "https://phosphoricons.com/"
  ],
  "html": "<section class=\"aw-widget aw-wide aw-activity\" data-app-widget=\"app-activity\" data-aw-variant=\"route\" aria-label=\"Walking activity\"><div class=\"aw-body\"><div class=\"aw-activity-map\" role=\"img\" aria-label=\"Illustrative walking route\"><svg viewBox=\"0 0 200 150\" aria-hidden=\"true\"><path class=\"aw-map-street\" d=\"M0 26H200M0 64H200M0 106H200M42 0V150M95 0V150M150 0V150\"/><path class=\"aw-map-park\" d=\"M0 0H65L30 52H0Z M146 110H200V150H125Z\"/><path class=\"aw-map-route\" d=\"M30 115H95V65H150V28\"/><circle class=\"aw-map-start\" cx=\"30\" cy=\"115\" r=\"5\"/><circle class=\"aw-map-end\" cx=\"150\" cy=\"28\" r=\"7\"/></svg><span class=\"aw-map-label\">Sample route</span></div><div class=\"aw-activity-overview\"><div class=\"aw-row\"><div><p class=\"aw-label\">Afternoon walk</p><h2 class=\"aw-number aw-distance\">2.80<small>km</small></h2></div><button type=\"button\" class=\"aw-walk-start\" aria-label=\"Start the sample walk\" aria-pressed=\"false\" data-tour=\"walk-start\"><span class=\"aw-walk-icon\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-play\"/></svg></span><span class=\"aw-walk-button-text\">Start</span></button></div><div class=\"aw-activity-metrics\"><div><span class=\"aw-label\">Time</span><strong class=\"aw-walk-time\">32:00</strong></div><div><span class=\"aw-label\">Pace / km</span><strong>11′26″</strong></div><div><span class=\"aw-label\">Steps</span><strong class=\"aw-walk-steps\">3,624</strong></div></div></div><span class=\"aw-activity-sample\">Illustrative route · local timer</span></div><div class=\"aw-variant-bar\" role=\"group\" aria-label=\"Walking activity version\"><button type=\"button\" data-aw-variant-choice=\"route\" aria-pressed=\"true\" title=\"A schematic route and live sample walking controls.\">Route</button><button type=\"button\" data-aw-variant-choice=\"metrics\" aria-pressed=\"false\" title=\"Distance and supporting metrics lead a clean performance layout.\">Metrics</button><button type=\"button\" data-aw-variant-choice=\"trail\" aria-pressed=\"false\" title=\"A trail-card composition pairs the route with a dark data panel.\">Trail</button></div><span class=\"aw-live\" data-aw-live role=\"status\" aria-live=\"polite\"></span></section>",
  "variants": [
    {
      "id": "route",
      "label": "Route",
      "description": "A schematic route and live sample walking controls."
    },
    {
      "id": "metrics",
      "label": "Metrics",
      "description": "Distance and supporting metrics lead a clean performance layout."
    },
    {
      "id": "trail",
      "label": "Trail",
      "description": "A trail-card composition pairs the route with a dark data panel."
    }
  ],
  css:sharedCSS+".aw-activity{--aw-accent:#ed6036}.aw-activity .aw-body{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1.4fr);grid-template-rows:1fr auto;gap:12px}.aw-activity-map{position:relative;overflow:hidden;min-width:0;background:#f2f4ef;border:1px solid #e7eae2;border-radius:17px}.aw-activity-map svg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.aw-map-street{stroke:#fff;stroke-width:8;fill:none}.aw-map-park{fill:#e1ead4}.aw-map-route{fill:none;stroke:#ee6a3c;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}.aw-map-start{fill:white;stroke:#ee6a3c;stroke-width:3}.aw-map-end{fill:#ee6a3c;stroke:#fff;stroke-width:3}.aw-map-label{position:absolute;left:10px;top:10px;font-size:8px;color:#5d6756;background:#ffffffd9;border-radius:6px;padding:4px 6px}.aw-activity-overview{display:flex;flex-direction:column;justify-content:center;gap:22px;min-width:0}.aw-activity .aw-distance{font-size:40px;margin-top:4px}.aw-widget .aw-walk-start{display:flex;flex-direction:column;gap:5px;font-size:9px;color:var(--aw-muted);min-width:36px}.aw-walk-icon{display:grid;place-items:center;width:36px;height:36px;background:var(--aw-soft);border-radius:50%;color:var(--aw-ink)}.aw-widget .aw-walk-icon .aw-icon{width:16px;height:16px}.aw-walk-start[aria-pressed=\"true\"] .aw-walk-icon{background:#e7efcf;color:#4f641d}.aw-activity-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding-top:13px;border-top:1px solid var(--aw-line)}.aw-activity-metrics>div{display:flex;flex-direction:column;gap:4px}.aw-activity-metrics strong{font-size:13px;font-weight:500;font-variant-numeric:tabular-nums}.aw-activity-sample{grid-column:1/-1;font-size:9px;color:var(--aw-muted)}.aw-activity[data-aw-variant=\"metrics\"] .aw-body{display:flex}.aw-activity[data-aw-variant=\"metrics\"] .aw-activity-map{position:absolute;right:49px;top:9px;width:60px;height:60px;border-radius:50%;opacity:.7}.aw-activity[data-aw-variant=\"metrics\"] .aw-map-label{display:none}.aw-activity[data-aw-variant=\"metrics\"] .aw-activity-overview{flex:1;gap:20px}.aw-activity[data-aw-variant=\"metrics\"] .aw-distance{font-size:56px}.aw-activity[data-aw-variant=\"metrics\"] .aw-activity-metrics strong{font-size:17px}.aw-activity[data-aw-variant=\"trail\"] .aw-body{gap:0;grid-template-columns:1fr 1.2fr}.aw-activity[data-aw-variant=\"trail\"] .aw-activity-map{border-radius:17px 0 0 17px;border:0}.aw-activity[data-aw-variant=\"trail\"] .aw-activity-overview{padding:14px;border-radius:0 17px 17px 0;background:#252826;color:#f8faf6;--aw-muted:#b5bbb0;--aw-line:#ffffff15;--aw-soft:#ffffff15}.aw-activity[data-aw-variant=\"trail\"] .aw-distance{font-size:34px}.aw-activity[data-aw-variant=\"trail\"] .aw-activity-sample{padding-top:9px}.aw-activity[data-aw-variant=\"trail\"] .aw-walk-icon{color:#fff}.aw-activity[data-aw-variant=\"trail\"] .aw-activity-metrics{gap:6px}.aw-activity[data-aw-variant=\"trail\"] .aw-activity-metrics strong{font-size:11px}@container(max-width:350px){.aw-activity .aw-body{grid-template-columns:85px 1fr;gap:9px}.aw-activity .aw-distance{font-size:30px}.aw-activity .aw-activity-overview{gap:15px}.aw-activity .aw-activity-metrics{grid-template-columns:1fr 1fr;gap:7px}.aw-activity .aw-activity-metrics>div:last-child{grid-column:1/-1;flex-direction:row;justify-content:space-between}.aw-activity .aw-activity-metrics .aw-label{font-size:9px}.aw-activity[data-aw-variant=\"metrics\"] .aw-activity-metrics{grid-template-columns:repeat(3,1fr)}.aw-activity[data-aw-variant=\"metrics\"] .aw-activity-metrics>div:last-child{grid-column:auto;flex-direction:column}.aw-activity[data-aw-variant=\"metrics\"] .aw-distance{font-size:46px}.aw-activity[data-aw-variant=\"trail\"] .aw-body{grid-template-columns:80px 1fr}.aw-activity[data-aw-variant=\"trail\"] .aw-activity-overview{padding:11px}.aw-activity[data-aw-variant=\"trail\"] .aw-distance{font-size:29px}}[data-theme=\"dark\"] .aw-activity-map{background:#343c36;border-color:#414941}[data-theme=\"dark\"] .aw-map-street{stroke:#464e47}[data-theme=\"dark\"] .aw-map-park{fill:#45533b}[data-theme=\"dark\"] .aw-map-label{background:#202a24d9;color:#d6decf}" + `
.aw-activity .aw-activity-map { border-radius:8px; }
.aw-activity .aw-distance { font-variant-numeric:tabular-nums; }
.aw-activity .aw-activity-metrics { border-block-start:1px solid var(--aw-line);padding-block-start:5px; }
`,
  setup:function(context={}){
      const root=context.root||document.querySelector('#demo-root');if(!root)return()=>{};
      const $=selector=>root.querySelector(selector),$$=selector=>[...root.querySelectorAll(selector)];
      const controller=new AbortController(),signal=controller.signal;context.signal?.addEventListener('abort',()=>controller.abort(),{once:true,signal});if(context.signal?.aborted)controller.abort();
      const say=text=>context.announce?context.announce(text):($('[data-aw-live]').textContent=text),button=$('.aw-walk-start');
      const use=button.querySelector('use'),sprite=use.getAttribute('href').split('#')[0];let running=false,accumulated=0,started=0,timer=null;
      const elapsed=()=>Math.min(3600,accumulated+(running?(performance.now()-started)/1000:0));
      function paint(){const seconds=Math.floor(elapsed()),total=1920+seconds;$('.aw-walk-time').textContent=String(Math.floor(total/60)).padStart(2,'0')+':'+String(total%60).padStart(2,'0');$('.aw-distance').innerHTML=(2.8+seconds*0.001458).toFixed(2)+'<small>km</small>';$('.aw-walk-steps').textContent=(3624+Math.floor(seconds*1.9)).toLocaleString('en-US');button.setAttribute('aria-pressed',String(running));button.setAttribute('aria-label',running?'Pause the sample walk':'Start the sample walk');$('.aw-walk-button-text').textContent=running?'Pause':'Start';use.setAttribute('href',sprite+'#ph-'+(running?'pause':'play'));if(seconds>=3600&&running){accumulated=3600;running=false;clearInterval(timer);timer=null;paint();say('The one-hour sample walk is complete.');}}
      button.addEventListener('click',()=>{if(running){accumulated=elapsed();running=false;clearInterval(timer);timer=null;}else{if(accumulated>=3600)accumulated=0;running=true;started=performance.now();timer=setInterval(paint,1000);}paint();say(running?'Sample walk started.':'Sample walk paused.');root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:'app-activity',action:running?'walk-start':'walk-pause',elapsed:Math.floor(elapsed())}}));},{signal});
      signal.addEventListener('abort',()=>clearInterval(timer),{once:true});window.addEventListener('pagehide',()=>controller.abort(),{signal});paint();
      // Versions rearrange the existing live content; they never remount it.
      const variantCard=$('[data-app-widget]')||root;
      const variantButtons=$$('[data-aw-variant-choice]');
      let variantAnimation=null;
      const variantMotion=window.matchMedia?.('(prefers-reduced-motion:reduce)');
      function chooseVariant(value,notify=true){
        const choice=variantButtons.find(button=>button.dataset.awVariantChoice===value);
        if(!choice||signal.aborted)return;
        const changed=variantCard.dataset.awVariant!==value;
        variantCard.dataset.awVariant=value;
        variantButtons.forEach(button=>button.setAttribute('aria-pressed',String(button===choice)));
        variantAnimation?.cancel();variantAnimation=null;
        if(changed&&notify){
          if(!variantMotion?.matches&&document.documentElement.dataset.motion!=='reduce')variantAnimation=$('.aw-body')?.animate?.([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});
          variantAnimation?.finished?.catch(()=>{});
          say(choice.textContent.trim()+' version. Your current state is preserved.');
          root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:variantCard.dataset.appWidget,action:'variant-change',variant:value}}));
        }
      }
      variantButtons.forEach((button,index)=>{
        button.addEventListener('click',()=>chooseVariant(button.dataset.awVariantChoice),{signal});
        button.addEventListener('keydown',event=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
          event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?variantButtons.length-1:(index+(event.key==='ArrowRight'?1:-1)+variantButtons.length)%variantButtons.length;
          variantButtons[next].focus();chooseVariant(variantButtons[next].dataset.awVariantChoice);
        },{signal});
      });
      const variantPreferenceChanged=()=>{if(variantMotion?.matches){variantAnimation?.cancel();variantAnimation=null;}};
      variantMotion?.addEventListener?.('change',variantPreferenceChanged);
      signal.addEventListener('abort',()=>{variantAnimation?.cancel();variantMotion?.removeEventListener?.('change',variantPreferenceChanged);},{once:true});
      chooseVariant(variantCard.dataset.awVariant||variantButtons[0]?.dataset.awVariantChoice,false);
return()=>controller.abort();
    }
},

{
  "category": "apps",
  "sourceModule": "app-widgets",
  "previewHeight": 470,
  "id": "app-focus",
  "title": "Focus timer",
  "size": "square",
  "rowSpan": 1,
  "columnSpan": 1,
  "summary": "A real countdown with pause, resume, duration selection, and reset. Three compositions preserve the same working state.",
  "tags": [
    "app",
    "focus",
    "timer",
    "progress",
    "dark"
  ],
  "related": [
    "app-tasks",
    "app-notes",
    "app-activity"
  ],
  "usage": "A focus timer needs stable timekeeping and an unmistakable start, pause, and reset contract. This countdown uses an end timestamp, so a delayed callback does not make the clock drift. It stays active when its DOM is moved into the inspector and stops when the widget is disposed.",
  "steps": [
    "Compare Dial, Digits, Session using the version controls.",
    "Start the default 25-minute session.",
    "Pause it, then resume without losing the remaining time.",
    "Reset the timer, or choose a one-minute session to try completion."
  ],
  "accessibility": [
    "Start/pause and reset are labeled native buttons.",
    "The timer is readable text with role=\"timer\"; only meaningful state changes are announced.",
    "Duration changes are disabled during an active session, and reduced motion removes the progress transition.",
    "Version buttons expose their selected state; arrow keys, Home, and End move between versions without resetting the task."
  ],
  "performance": [
    "A 250 ms interval is active only while the countdown runs; the displayed number changes once per second.",
    "The timer calculates remaining time from Date.now and stops at zero.",
    "Cleanup and pagehide cancel the interval and release listeners.",
    "Versions rearrange the same nodes. A short opacity/transform transition is cancellable and respects reduced motion."
  ],
  "principles": [
    {
      "title": "Respect elapsed time",
      "body": "A timestamp-based countdown remains accurate after a background tab or a delayed event loop."
    },
    {
      "title": "Make interruption safe",
      "body": "Pause keeps the remaining time; reset deliberately returns to the selected duration."
    }
  ],
  "sources": [
    "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/timer_role",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/now",
    "https://phosphoricons.com/"
  ],
  "html": "<section class=\"aw-widget aw-square aw-focus aw-ink\" data-app-widget=\"app-focus\" data-aw-variant=\"dial\" aria-label=\"Focus timer\"><div class=\"aw-body\"><div class=\"aw-row\"><h2 class=\"aw-title\">Deep focus</h2><label class=\"aw-focus-duration-label\"><span class=\"aw-live\">Focus duration</span><select class=\"aw-focus-duration\" aria-label=\"Focus duration\"><option value=\"1\">1 min</option><option value=\"5\">5 min</option><option value=\"25\" selected>25 min</option><option value=\"50\">50 min</option></select></label></div><div class=\"aw-focus-center\"><svg class=\"aw-focus-dial\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><circle cx=\"60\" cy=\"60\" r=\"53\"/><circle class=\"aw-focus-arc\" cx=\"60\" cy=\"60\" r=\"53\" pathLength=\"100\"/></svg><div class=\"aw-focus-time aw-number\" role=\"timer\" aria-live=\"off\">25:00</div><span class=\"aw-focus-caption\">Make space for one thing.</span></div><div class=\"aw-focus-segments\" aria-hidden=\"true\"><i style=\"--i:0;--h:24%\"></i><i style=\"--i:1;--h:48%\"></i><i style=\"--i:2;--h:36%\"></i><i style=\"--i:3;--h:72%\"></i><i style=\"--i:4;--h:54%\"></i><i style=\"--i:5;--h:90%\"></i><i style=\"--i:6;--h:68%\"></i><i style=\"--i:7;--h:100%\"></i><i style=\"--i:8;--h:78%\"></i><i style=\"--i:9;--h:52%\"></i><i style=\"--i:10;--h:88%\"></i><i style=\"--i:11;--h:62%\"></i><i style=\"--i:12;--h:38%\"></i><i style=\"--i:13;--h:74%\"></i><i style=\"--i:14;--h:46%\"></i><i style=\"--i:15;--h:26%\"></i><i style=\"--i:16;--h:24%\"></i><i style=\"--i:17;--h:48%\"></i><i style=\"--i:18;--h:36%\"></i><i style=\"--i:19;--h:72%\"></i></div><div class=\"aw-row aw-focus-bottom\"><div><span class=\"aw-focus-status\">Ready</span><button type=\"button\" class=\"aw-focus-reset\" aria-label=\"Reset focus timer\" data-tour=\"focus-reset\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-arrow-counter-clockwise\"/></svg></button></div><button type=\"button\" class=\"aw-focus-play\" aria-label=\"Start focus timer\" aria-pressed=\"false\" data-tour=\"focus-start\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-play\"/></svg></button></div><div class=\"aw-focus-progress\" aria-hidden=\"true\"><span></span></div></div><div class=\"aw-variant-bar\" role=\"group\" aria-label=\"Focus timer version\"><button type=\"button\" data-aw-variant-choice=\"dial\" aria-pressed=\"true\" title=\"A circular countdown puts remaining time at the center.\">Dial</button><button type=\"button\" data-aw-variant-choice=\"digits\" aria-pressed=\"false\" title=\"Large numerals lead a stripped-back timer.\">Digits</button><button type=\"button\" data-aw-variant-choice=\"session\" aria-pressed=\"false\" title=\"A segmented session strip makes elapsed time tangible.\">Session</button></div><span class=\"aw-live\" data-aw-live role=\"status\" aria-live=\"polite\"></span></section>",
  "variants": [
    {
      "id": "dial",
      "label": "Dial",
      "description": "A circular countdown puts remaining time at the center."
    },
    {
      "id": "digits",
      "label": "Digits",
      "description": "Large numerals lead a stripped-back timer."
    },
    {
      "id": "session",
      "label": "Session",
      "description": "A segmented session strip makes elapsed time tangible."
    }
  ],
  css:sharedCSS+".aw-focus{--aw-accent:#ff805c;--aw-focus-value:100}.aw-widget .aw-focus-duration{min-height:28px;padding:4px 5px;border:1px solid var(--aw-line);border-radius:8px;background:var(--aw-soft);color:var(--aw-ink);font-size:10px}.aw-focus-duration option{background:var(--aw-bg);color:var(--aw-ink)}.aw-focus-center{position:relative;display:flex;flex:1;min-height:0;align-items:center;justify-content:center;flex-direction:column}.aw-focus-dial{height:100%;width:auto;max-width:118px;position:absolute;overflow:visible}.aw-focus-dial circle{fill:none;stroke:var(--aw-line);stroke-width:3}.aw-focus-dial .aw-focus-arc{stroke:#ff805c;stroke-linecap:round;stroke-dasharray:var(--aw-focus-value) 100;transform:rotate(-90deg);transform-origin:center;transition:stroke-dasharray .25s linear}.aw-widget .aw-focus-time{position:relative;font-size:31px;letter-spacing:-1.1px}.aw-focus-caption{display:none}.aw-focus-bottom>div{display:flex;align-items:center;gap:8px}.aw-focus-status{font-size:11px;color:var(--aw-muted)}.aw-widget .aw-focus-reset{width:30px;height:30px;border-radius:50%;color:var(--aw-muted)}.aw-widget .aw-focus-reset .aw-icon{width:15px;height:15px}.aw-widget .aw-focus-play{width:38px;height:38px;border-radius:50%;background:#ff805c;color:#29201c}.aw-widget .aw-focus-play .aw-icon{width:18px;height:18px}.aw-focus-progress{display:none}.aw-focus-progress>span{display:block;height:100%;background:#ff805c;transition:width .25s linear}.aw-focus-segments{display:none}.aw-focus[data-aw-variant=\"digits\"] .aw-focus-dial{display:none}.aw-focus[data-aw-variant=\"digits\"] .aw-focus-center{align-items:flex-start}.aw-focus[data-aw-variant=\"digits\"] .aw-focus-time{font-size:58px;font-weight:550;letter-spacing:-2px}.aw-focus[data-aw-variant=\"digits\"] .aw-focus-caption{display:block;font-size:10px;color:var(--aw-muted);margin-top:6px}.aw-focus[data-aw-variant=\"digits\"] .aw-focus-progress{display:block;height:4px;background:var(--aw-line);border-radius:4px;overflow:hidden}.aw-focus[data-aw-variant=\"session\"] .aw-focus-dial{display:none}.aw-focus[data-aw-variant=\"session\"] .aw-focus-center{align-items:flex-start;flex:1}.aw-focus[data-aw-variant=\"session\"] .aw-focus-time{font-size:48px}.aw-focus[data-aw-variant=\"session\"] .aw-focus-segments{display:flex;height:24px;gap:4px}.aw-focus-segments i{flex:1;background:var(--aw-line);border-radius:3px}.aw-focus-segments i[data-elapsed=\"true\"]{background:#ff805c}.aw-focus[data-aw-variant=\"session\"] .aw-focus-caption{display:block;font-size:10px;color:var(--aw-muted);margin-top:5px}" + `
.aw-focus .aw-focus-dial { outline:1px dashed var(--aw-line);outline-offset:5px; }
.aw-focus .aw-focus-time { font-variant-numeric:tabular-nums;letter-spacing:-.075em; }
.aw-focus .aw-focus-caption { letter-spacing:.08em; }
`,
  setup:function(context={}){
      const root=context.root||document.querySelector('#demo-root');if(!root)return()=>{};
      const $=selector=>root.querySelector(selector),$$=selector=>[...root.querySelectorAll(selector)];
      const controller=new AbortController(),signal=controller.signal;context.signal?.addEventListener('abort',()=>controller.abort(),{once:true,signal});if(context.signal?.aborted)controller.abort();
      const say=text=>context.announce?context.announce(text):($('[data-aw-live]').textContent=text),button=$('.aw-focus-play'),select=$('.aw-focus-duration'),use=button.querySelector('use'),sprite=use.getAttribute('href').split('#')[0];
      let duration=1500,remaining=1500,running=false,deadline=0,timer=null;
      const emit=action=>root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:'app-focus',action,remaining}}));
      function paint(){if(running)remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));if(running&&remaining===0){running=false;clearInterval(timer);timer=null;say('Focus session complete.');emit('focus-complete');}$('.aw-focus-time').textContent=String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(remaining%60).padStart(2,'0');$('.aw-focus-status').textContent=running?'Focusing':remaining===0?'Complete':remaining===duration?'Ready':'Paused';select.disabled=running;button.setAttribute('aria-pressed',String(running));button.setAttribute('aria-label',running?'Pause focus timer':remaining===0?'Start another focus session':'Start focus timer');use.setAttribute('href',sprite+'#ph-'+(running?'pause':'play'));$('.aw-focus-progress>span').style.width=((1-remaining/duration)*100)+'%';($('[data-app-widget]')||root).style.setProperty('--aw-focus-value',String(remaining/duration*100));$$('.aw-focus-segments i').forEach((segment,index)=>segment.dataset.elapsed=String(index<Math.floor((1-remaining/duration)*20)));}
      button.addEventListener('click',()=>{if(running){remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));running=false;clearInterval(timer);timer=null;}else{if(remaining===0)remaining=duration;deadline=Date.now()+remaining*1000;running=true;timer=setInterval(paint,250);}paint();say(running?'Focus timer started.':'Focus timer paused.');emit(running?'focus-start':'focus-pause');},{signal});
      $('.aw-focus-reset').addEventListener('click',()=>{clearInterval(timer);timer=null;running=false;remaining=duration;paint();say('Focus timer reset.');emit('focus-reset');},{signal});
      select.addEventListener('change',()=>{duration=Number(select.value)*60;remaining=duration;paint();emit('duration-change');},{signal});
      document.addEventListener('visibilitychange',paint,{signal});signal.addEventListener('abort',()=>clearInterval(timer),{once:true});window.addEventListener('pagehide',()=>controller.abort(),{signal});paint();
      // Versions rearrange the existing live content; they never remount it.
      const variantCard=$('[data-app-widget]')||root;
      const variantButtons=$$('[data-aw-variant-choice]');
      let variantAnimation=null;
      const variantMotion=window.matchMedia?.('(prefers-reduced-motion:reduce)');
      function chooseVariant(value,notify=true){
        const choice=variantButtons.find(button=>button.dataset.awVariantChoice===value);
        if(!choice||signal.aborted)return;
        const changed=variantCard.dataset.awVariant!==value;
        variantCard.dataset.awVariant=value;
        variantButtons.forEach(button=>button.setAttribute('aria-pressed',String(button===choice)));
        variantAnimation?.cancel();variantAnimation=null;
        if(changed&&notify){
          if(!variantMotion?.matches&&document.documentElement.dataset.motion!=='reduce')variantAnimation=$('.aw-body')?.animate?.([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});
          variantAnimation?.finished?.catch(()=>{});
          say(choice.textContent.trim()+' version. Your current state is preserved.');
          root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:variantCard.dataset.appWidget,action:'variant-change',variant:value}}));
        }
      }
      variantButtons.forEach((button,index)=>{
        button.addEventListener('click',()=>chooseVariant(button.dataset.awVariantChoice),{signal});
        button.addEventListener('keydown',event=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
          event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?variantButtons.length-1:(index+(event.key==='ArrowRight'?1:-1)+variantButtons.length)%variantButtons.length;
          variantButtons[next].focus();chooseVariant(variantButtons[next].dataset.awVariantChoice);
        },{signal});
      });
      const variantPreferenceChanged=()=>{if(variantMotion?.matches){variantAnimation?.cancel();variantAnimation=null;}};
      variantMotion?.addEventListener?.('change',variantPreferenceChanged);
      signal.addEventListener('abort',()=>{variantAnimation?.cancel();variantMotion?.removeEventListener?.('change',variantPreferenceChanged);},{once:true});
      chooseVariant(variantCard.dataset.awVariant||variantButtons[0]?.dataset.awVariantChoice,false);
return()=>controller.abort();
    }
},

{
  "category": "apps",
  "sourceModule": "app-widgets",
  "previewHeight": 470,
  "id": "app-tasks",
  "title": "Today’s tasks",
  "size": "square",
  "rowSpan": 1,
  "columnSpan": 1,
  "summary": "A compact checklist with a real completion count and progress indicator. Three compositions preserve the same working state.",
  "tags": [
    "app",
    "tasks",
    "checkbox",
    "progress",
    "bento"
  ],
  "related": [
    "app-notes",
    "app-calendar",
    "kanban-board"
  ],
  "usage": "Use a compact checklist when a small, known set of tasks should remain visible. Each row is a labeled native checkbox; its completed style, count, and progress derive from the same checked values. The sample starts with one completed task and keeps changes in this mounted widget.",
  "steps": [
    "Compare Checklist, Board, Progress using the version controls.",
    "Complete Review wireframes.",
    "Toggle any completed item back to pending.",
    "Complete all three items and observe the count and progress."
  ],
  "accessibility": [
    "Each checkbox has a visible text label and its full accessible name.",
    "Checkboxes retain native Space-key operation and checked semantics.",
    "A labeled progress element exposes the completed count without relying on color.",
    "Version buttons expose their selected state; arrow keys, Home, and End move between versions without resetting the task."
  ],
  "performance": [
    "Only three rows are queried when a checkbox changes.",
    "No polling, asynchronous work, or storage write occurs.",
    "The progress transition honors reduced motion and listeners are disposed on cleanup.",
    "Versions rearrange the same nodes. A short opacity/transform transition is cancellable and respects reduced motion."
  ],
  "principles": [
    {
      "title": "Derive secondary information",
      "body": "The count and bar come from the actual checkbox states, so they cannot drift apart."
    },
    {
      "title": "Make the whole row usable",
      "body": "A wrapping label enlarges the activation area without replacing native input behavior."
    }
  ],
  "sources": [
    "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/checkbox",
    "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/progress",
    "https://phosphoricons.com/"
  ],
  "html": "<section class=\"aw-widget aw-square aw-tasks\" data-app-widget=\"app-tasks\" data-aw-variant=\"list\" aria-label=\"Today’s tasks\"><div class=\"aw-body\"><div class=\"aw-row aw-task-heading\"><div><span class=\"aw-kicker\">Workspace</span><h2 class=\"aw-title\">Today’s priorities</h2></div><span class=\"aw-task-count\">1 / 3</span></div><div class=\"aw-task-summary\" aria-hidden=\"true\"><div class=\"aw-task-ring\"><strong class=\"aw-task-percent\">33<span>%</span></strong></div><span>Small steps.<br>Real progress.</span></div><div class=\"aw-task-list\"><label><input type=\"checkbox\" data-task=\"wireframes\" data-tour=\"task-toggle\"><span>Review wireframes<small>Design · 15 min</small></span><i>01</i></label><label><input type=\"checkbox\" data-task=\"feedback\"><span>Send feedback<small>Team · 5 min</small></span><i>02</i></label><label><input type=\"checkbox\" data-task=\"desk\" checked><span>Book a desk<small>Personal · 2 min</small></span><i>03</i></label></div><progress class=\"aw-task-progress\" max=\"3\" value=\"1\" aria-label=\"Completed tasks\">1 of 3</progress></div><div class=\"aw-variant-bar\" role=\"group\" aria-label=\"Today’s tasks version\"><button type=\"button\" data-aw-variant-choice=\"list\" aria-pressed=\"true\" title=\"A familiar checklist keeps every action within reach.\">Checklist</button><button type=\"button\" data-aw-variant-choice=\"board\" aria-pressed=\"false\" title=\"Three individual task tiles form a miniature task board.\">Board</button><button type=\"button\" data-aw-variant-choice=\"progress\" aria-pressed=\"false\" title=\"A completion dial pairs an overall result with editable tasks.\">Progress</button></div><span class=\"aw-live\" data-aw-live role=\"status\" aria-live=\"polite\"></span></section>",
  "variants": [
    {
      "id": "list",
      "label": "Checklist",
      "description": "A familiar checklist keeps every action within reach."
    },
    {
      "id": "board",
      "label": "Board",
      "description": "Three individual task tiles form a miniature task board."
    },
    {
      "id": "progress",
      "label": "Progress",
      "description": "A completion dial pairs an overall result with editable tasks."
    }
  ],
  css:sharedCSS+".aw-tasks{--aw-accent:#5e7715;--aw-task-angle:120deg}.aw-task-heading .aw-title{margin-top:3px}.aw-task-count{font-size:18px;font-weight:500;letter-spacing:-.7px;font-variant-numeric:tabular-nums}.aw-task-list{display:flex;flex-direction:column;gap:5px;flex:1;justify-content:center}.aw-widget .aw-task-list label{display:flex;align-items:center;gap:10px;min-height:34px;cursor:pointer}.aw-widget .aw-task-list input{appearance:auto;accent-color:#718b21;width:18px;height:18px;flex-shrink:0;padding:0;min-height:0}.aw-task-list label>span{font-size:12px;line-height:1.3;flex:1}.aw-task-list small{display:block;font-size:9px;color:var(--aw-muted);margin-top:2px}.aw-task-list label>i{font-style:normal;font-size:9px;color:var(--aw-muted)}.aw-task-list input:checked+span{color:var(--aw-muted);text-decoration:line-through}.aw-task-progress{appearance:none;width:100%;height:4px;border:0;border-radius:6px;overflow:hidden;background:var(--aw-line)}.aw-task-progress::-webkit-progress-bar{background:var(--aw-line);border-radius:6px}.aw-task-progress::-webkit-progress-value{background:#a8cb3a;border-radius:6px;transition:width .2s}.aw-task-progress::-moz-progress-bar{background:#a8cb3a;border-radius:6px}.aw-task-summary{display:none}.aw-tasks[data-aw-variant=\"board\"] .aw-task-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}.aw-tasks[data-aw-variant=\"board\"] .aw-task-list label{position:relative;align-items:flex-start;flex-direction:column;gap:11px;background:var(--aw-soft);padding:11px 9px;border-radius:13px}.aw-tasks[data-aw-variant=\"board\"] .aw-task-list label:has(input:checked){background:#e4efcb;color:#2d3c10}.aw-tasks[data-aw-variant=\"board\"] .aw-task-list label>i{position:absolute;right:8px;top:12px}.aw-tasks[data-aw-variant=\"board\"] .aw-task-list label>span{font-size:11px}.aw-tasks[data-aw-variant=\"board\"] .aw-task-list small{font-size:8px;margin-top:7px}.aw-tasks[data-aw-variant=\"progress\"] .aw-task-summary{display:flex;align-items:center;gap:13px;position:absolute;inset:43px 0 0 auto;width:92px;flex-direction:column;justify-content:center;text-align:center}.aw-task-ring{display:grid;place-items:center;width:76px;height:76px;border-radius:50%;background:conic-gradient(#a8cb3a var(--aw-task-angle),var(--aw-line) 0);position:relative}.aw-task-ring:before{content:'';position:absolute;inset:5px;border-radius:50%;background:var(--aw-bg)}.aw-task-percent{position:relative;font-size:24px;letter-spacing:-1px}.aw-task-percent span{font-size:10px}.aw-task-summary>span{font-size:9px;color:var(--aw-muted)}.aw-tasks[data-aw-variant=\"progress\"] .aw-task-list{margin-right:99px}.aw-tasks[data-aw-variant=\"progress\"] .aw-task-list label{gap:7px}.aw-tasks[data-aw-variant=\"progress\"] .aw-task-list small,.aw-tasks[data-aw-variant=\"progress\"] .aw-task-list label>i{display:none}.aw-tasks[data-aw-variant=\"progress\"] .aw-task-progress{display:none}[data-theme=\"dark\"] .aw-tasks[data-aw-variant=\"board\"] .aw-task-list label:has(input:checked){background:#3d4929;color:#e2efc8}" + `
.aw-tasks .aw-task-heading { border-block-end:1px solid var(--aw-line);padding-block-end:5px; }
.aw-tasks .aw-task-percent { font-variant-numeric:tabular-nums; }
.aw-tasks .aw-task-list label:has(input:checked) { text-decoration:line-through; }
`,
  setup:function(context={}){
      const root=context.root||document.querySelector('#demo-root');if(!root)return()=>{};
      const $=selector=>root.querySelector(selector),$$=selector=>[...root.querySelectorAll(selector)];
      const controller=new AbortController(),signal=controller.signal;context.signal?.addEventListener('abort',()=>controller.abort(),{once:true,signal});if(context.signal?.aborted)controller.abort();
      const say=text=>context.announce?context.announce(text):($('[data-aw-live]').textContent=text);
      function render(){const completed=$$('[data-task]:checked').length;$('.aw-task-count').textContent=completed+' / 3';$('.aw-task-progress').value=completed;$('.aw-task-progress').textContent=completed+' of 3';$('.aw-task-percent').innerHTML=Math.round(completed/3*100)+'<span>%</span>';($('[data-app-widget]')||root).style.setProperty('--aw-task-angle',(completed/3*360)+'deg');return completed;}
      $$('[data-task]').forEach(input=>input.addEventListener('change',()=>{const count=render();say(count+' of 3 tasks complete.');root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:'app-tasks',action:'task-toggle',taskId:input.dataset.task,completed:input.checked,completedCount:count,total:3}}));},{signal}));render();
      // Versions rearrange the existing live content; they never remount it.
      const variantCard=$('[data-app-widget]')||root;
      const variantButtons=$$('[data-aw-variant-choice]');
      let variantAnimation=null;
      const variantMotion=window.matchMedia?.('(prefers-reduced-motion:reduce)');
      function chooseVariant(value,notify=true){
        const choice=variantButtons.find(button=>button.dataset.awVariantChoice===value);
        if(!choice||signal.aborted)return;
        const changed=variantCard.dataset.awVariant!==value;
        variantCard.dataset.awVariant=value;
        variantButtons.forEach(button=>button.setAttribute('aria-pressed',String(button===choice)));
        variantAnimation?.cancel();variantAnimation=null;
        if(changed&&notify){
          if(!variantMotion?.matches&&document.documentElement.dataset.motion!=='reduce')variantAnimation=$('.aw-body')?.animate?.([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});
          variantAnimation?.finished?.catch(()=>{});
          say(choice.textContent.trim()+' version. Your current state is preserved.');
          root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:variantCard.dataset.appWidget,action:'variant-change',variant:value}}));
        }
      }
      variantButtons.forEach((button,index)=>{
        button.addEventListener('click',()=>chooseVariant(button.dataset.awVariantChoice),{signal});
        button.addEventListener('keydown',event=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
          event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?variantButtons.length-1:(index+(event.key==='ArrowRight'?1:-1)+variantButtons.length)%variantButtons.length;
          variantButtons[next].focus();chooseVariant(variantButtons[next].dataset.awVariantChoice);
        },{signal});
      });
      const variantPreferenceChanged=()=>{if(variantMotion?.matches){variantAnimation?.cancel();variantAnimation=null;}};
      variantMotion?.addEventListener?.('change',variantPreferenceChanged);
      signal.addEventListener('abort',()=>{variantAnimation?.cancel();variantMotion?.removeEventListener?.('change',variantPreferenceChanged);},{once:true});
      chooseVariant(variantCard.dataset.awVariant||variantButtons[0]?.dataset.awVariantChoice,false);
return()=>controller.abort();
    }
},

{
  "category": "apps",
  "sourceModule": "app-widgets",
  "previewHeight": 470,
  "id": "app-meeting",
  "title": "Meeting room",
  "size": "large",
  "rowSpan": 2,
  "columnSpan": 2,
  "summary": "A local meeting room with licensed 3D avatars and working join, mic, and camera states. Three compositions preserve the same working state.",
  "tags": [
    "app",
    "meeting",
    "avatars",
    "local simulation",
    "large"
  ],
  "related": [
    "app-team",
    "app-focus",
    "dialog-sheet"
  ],
  "usage": "A meeting preview should make joining and preflight controls clear. This local room demonstrates those interface states without creating an account, connecting a call, requesting a camera, or recording audio. Its visible Local demo label remains present after joining. Avatars are licensed Microsoft Fluent Emoji assets.",
  "steps": [
    "Compare Stage, Tiles, Room using the version controls.",
    "Turn the sample microphone or camera off before joining.",
    "Join the local room and watch its elapsed timer begin.",
    "Toggle the controls, then leave the room."
  ],
  "accessibility": [
    "Join and Leave are explicit actions; microphone and camera controls expose aria-pressed values.",
    "The local-room label remains visible so simulated media is not confused with device access.",
    "Decorative avatars have empty alt text; participant names are provided as text.",
    "Version buttons expose their selected state; arrow keys, Home, and End move between versions without resetting the task."
  ],
  "performance": [
    "The room timer runs once per second only after joining and is capped at one hour.",
    "A brief join animation honors reduced motion and is canceled during cleanup.",
    "No WebRTC connection, media permission request, audio capture, or camera stream is created.",
    "Versions rearrange the same nodes. A short opacity/transform transition is cancellable and respects reduced motion."
  ],
  "principles": [
    {
      "title": "Preflight before commitment",
      "body": "Microphone and camera preferences can be set before joining and remain consistent afterwards."
    },
    {
      "title": "Honest local behavior",
      "body": "The room demonstrates a complete state contract while labeling the missing communications backend."
    }
  ],
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/button/",
    "https://github.com/microsoft/fluentui-emoji",
    "https://developer.mozilla.org/en-US/docs/Web/API/AbortController"
  ],
  "html": "<section class=\"aw-widget aw-large aw-meeting\" data-app-widget=\"app-meeting\" data-aw-variant=\"stage\" aria-label=\"Meeting room\"><div class=\"aw-body\"><div class=\"aw-row aw-meeting-heading\"><div><span class=\"aw-kicker\">Your next conversation</span><h2 class=\"aw-meeting-title\">Design sync</h2><p class=\"aw-small aw-muted\">Mira, Theo &amp; you</p></div><span class=\"aw-local-badge\">Local room</span></div><div class=\"aw-meeting-stage\"><div class=\"aw-meeting-avatar aw-meeting-left\"><img class=\"\" src=\"/retouch-ui/assets/playground/avatar-woman.png\" alt=\"\" width=\"256\" height=\"256\" loading=\"lazy\" decoding=\"async\"><span class=\"aw-participant-name\">Mira</span></div><div class=\"aw-meeting-avatar aw-meeting-center\"><img class=\"\" src=\"/retouch-ui/assets/playground/avatar-man.png\" alt=\"\" width=\"256\" height=\"256\" loading=\"lazy\" decoding=\"async\"><span class=\"aw-meeting-camera-dot\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-video-camera\"/></svg></span><span class=\"aw-participant-name\">You</span></div><div class=\"aw-meeting-avatar aw-meeting-right\"><img class=\"\" src=\"/retouch-ui/assets/playground/avatar-person.png\" alt=\"\" width=\"256\" height=\"256\" loading=\"lazy\" decoding=\"async\"><span class=\"aw-participant-name\">Theo</span></div><span class=\"aw-room-rings\" aria-hidden=\"true\"></span></div><div class=\"aw-row aw-meeting-controls\"><span class=\"aw-meeting-status\">Ready when you are</span><div class=\"aw-meeting-device-controls\"><button type=\"button\" class=\"aw-round aw-mic-button\" aria-label=\"Turn sample microphone off\" aria-pressed=\"true\" data-tour=\"meeting-mic\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-microphone\"/></svg><span class=\"aw-device-slash\" hidden></span></button><button type=\"button\" class=\"aw-round aw-camera-button\" aria-label=\"Turn sample camera off\" aria-pressed=\"true\" data-tour=\"meeting-camera\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-video-camera\"/></svg><span class=\"aw-device-slash\" hidden></span></button></div></div><div class=\"aw-row aw-meeting-footer\"><div class=\"aw-meeting-host\"><img class=\"aw-avatar\" src=\"/retouch-ui/assets/playground/avatar-woman.png\" alt=\"\" width=\"256\" height=\"256\" loading=\"lazy\" decoding=\"async\"><div><strong>Mira’s room</strong><span>Three-person sample</span></div></div><button type=\"button\" class=\"aw-meeting-join\" data-tour=\"meeting-join\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-video-camera\"/></svg><span>Join</span></button></div></div><div class=\"aw-variant-bar\" role=\"group\" aria-label=\"Meeting room version\"><button type=\"button\" data-aw-variant-choice=\"stage\" aria-pressed=\"true\" title=\"Three faces share a calm, centered meeting stage.\">Stage</button><button type=\"button\" data-aw-variant-choice=\"tiles\" aria-pressed=\"false\" title=\"Individual participant tiles make each person distinct.\">Tiles</button><button type=\"button\" data-aw-variant-choice=\"room\" aria-pressed=\"false\" title=\"An audio-room composition groups the conversation around one speaker.\">Room</button></div><span class=\"aw-live\" data-aw-live role=\"status\" aria-live=\"polite\"></span></section>",
  "variants": [
    {
      "id": "stage",
      "label": "Stage",
      "description": "Three faces share a calm, centered meeting stage."
    },
    {
      "id": "tiles",
      "label": "Tiles",
      "description": "Individual participant tiles make each person distinct."
    },
    {
      "id": "room",
      "label": "Room",
      "description": "An audio-room composition groups the conversation around one speaker."
    }
  ],
  css:sharedCSS+".aw-meeting{--aw-accent:#648a28}.aw-meeting-heading{align-items:flex-start!important}.aw-widget .aw-meeting-title{font-size:23px;letter-spacing:-.8px;font-weight:500;margin:4px 0}.aw-local-badge{font-size:9px;color:var(--aw-muted);border:1px solid var(--aw-line);border-radius:30px;padding:5px 7px;white-space:nowrap}.aw-meeting-stage{position:relative;isolation:isolate;display:flex;align-items:center;justify-content:center;flex:1;min-height:100px;border-radius:19px;background:var(--aw-soft);overflow:hidden;gap:0}.aw-meeting-avatar{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:72px;height:72px;border-radius:50%;z-index:1}.aw-meeting-avatar img{width:94%;height:94%;object-fit:contain}.aw-meeting-left{background:#d2ebf6;transform:rotate(-8deg);margin-right:-6px}.aw-meeting-center{width:110px;height:110px;background:#e5dcf8;z-index:2}.aw-meeting-right{background:#f8dbb2;transform:rotate(8deg);margin-left:-6px}.aw-participant-name{display:none}.aw-meeting-camera-dot{position:absolute;right:0;bottom:7px;display:grid;place-items:center;width:31px;height:31px;border-radius:50%;background:#fff;color:#4c965e;box-shadow:0 2px 6px #0000000b}.aw-widget .aw-meeting-camera-dot .aw-icon{width:17px;height:17px}.aw-room-rings{display:none}.aw-meeting-status{font-size:10px;color:var(--aw-muted);font-variant-numeric:tabular-nums}.aw-meeting-device-controls{display:flex;gap:5px}.aw-widget .aw-meeting-device-controls .aw-round{width:32px;height:32px}.aw-widget .aw-meeting-device-controls [aria-pressed=\"false\"]{background:#f9e5dd;color:#b64426}.aw-meeting-footer{padding-top:10px;border-top:1px solid var(--aw-line)}.aw-meeting-host{display:flex;align-items:center;gap:8px}.aw-meeting-host>.aw-avatar{width:31px;height:31px}.aw-meeting-host>div{display:flex;flex-direction:column;gap:2px}.aw-meeting-host strong{font-size:11px;font-weight:500}.aw-meeting-host span{font-size:9px;color:var(--aw-muted)}.aw-widget .aw-meeting-join{min-width:77px;min-height:35px;border-radius:30px;background:#d7ef9d;color:#35451b;font-size:12px;font-weight:550}.aw-widget .aw-meeting-join .aw-icon{width:16px;height:16px}.aw-meeting[data-joined=\"true\"] .aw-meeting-join{background:var(--aw-soft);color:var(--aw-ink)}.aw-meeting[data-joined=\"true\"] .aw-meeting-stage{box-shadow:inset 0 0 0 1px #a3bf6b55}.aw-meeting[data-camera=\"false\"] .aw-meeting-center img{opacity:.2;filter:grayscale(1)}.aw-meeting[data-aw-variant=\"tiles\"] .aw-meeting-stage{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;background:none;border-radius:0;overflow:visible}.aw-meeting[data-aw-variant=\"tiles\"] .aw-meeting-avatar{width:100%;height:100%;max-height:165px;border-radius:16px;transform:none;margin:0;flex-direction:column;justify-content:center;padding:5px}.aw-meeting[data-aw-variant=\"tiles\"] .aw-meeting-avatar img{width:100%;height:auto;max-height:92px}.aw-meeting[data-aw-variant=\"tiles\"] .aw-participant-name{display:block;font-size:10px;color:#38323d;margin-top:4px}.aw-meeting[data-aw-variant=\"tiles\"] .aw-meeting-camera-dot{width:22px;height:22px;bottom:8px;right:8px}.aw-meeting[data-aw-variant=\"tiles\"] .aw-meeting-camera-dot .aw-icon{width:13px;height:13px}.aw-meeting[data-aw-variant=\"room\"] .aw-meeting-stage{background:none;gap:12px}.aw-meeting[data-aw-variant=\"room\"] .aw-meeting-center{order:0;width:88px;height:88px}.aw-meeting[data-aw-variant=\"room\"] .aw-meeting-left,.aw-meeting[data-aw-variant=\"room\"] .aw-meeting-right{width:49px;height:49px;margin:0;transform:none;align-self:flex-end;margin-bottom:19px}.aw-meeting[data-aw-variant=\"room\"] .aw-room-rings{display:block;position:absolute;width:137px;height:137px;left:50%;top:50%;transform:translate(-50%,-50%);border-radius:50%;border:1px solid var(--aw-line);box-shadow:0 0 0 20px var(--aw-soft);z-index:-1}.aw-meeting[data-aw-variant=\"room\"] .aw-meeting-camera-dot{display:none}.aw-meeting[data-aw-variant=\"room\"] .aw-meeting-center:after{content:'';position:absolute;inset:-6px;border:2px solid #b4cf7d;border-radius:50%;opacity:.35}.aw-meeting[data-aw-variant=\"room\"][data-joined=\"true\"] .aw-meeting-center:after{opacity:1}@container(max-width:270px){.aw-meeting-avatar{width:58px;height:58px}.aw-meeting-center{width:91px;height:91px}.aw-meeting-host span{font-size:8px}.aw-widget .aw-meeting-join{min-width:68px}.aw-widget .aw-meeting-title{font-size:20px}.aw-meeting .aw-kicker{font-size:8px}}" + `
.aw-meeting .aw-meeting-stage { border-radius:8px; }
.aw-meeting .aw-meeting-device-controls { border-block-start:1px solid var(--aw-line);padding-block-start:5px; }
.aw-meeting .aw-local-badge { border-radius:4px; }
`,
  setup:function(context={}){
      const root=context.root||document.querySelector('#demo-root');if(!root)return()=>{};
      const $=selector=>root.querySelector(selector),$$=selector=>[...root.querySelectorAll(selector)];
      const controller=new AbortController(),signal=controller.signal;context.signal?.addEventListener('abort',()=>controller.abort(),{once:true,signal});if(context.signal?.aborted)controller.abort();
      const card=$('[data-app-widget]')||root,say=text=>context.announce?context.announce(text):($('[data-aw-live]').textContent=text);let joined=false,mic=true,camera=true,started=0,timer=null,animation=null;
      const emit=(action,detail)=>root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:'app-meeting',action,...detail}}));
      function clock(){if(!joined){$('.aw-meeting-status').textContent='Ready when you are';return;}const seconds=Math.min(3600,Math.floor((Date.now()-started)/1000));$('.aw-meeting-status').textContent='Local room · '+String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');if(seconds>=3600){joined=false;clearInterval(timer);timer=null;paint();say('The one-hour local meeting sample has ended.');}}
      function paint(){card.dataset.joined=String(joined);card.dataset.camera=String(camera);$('.aw-meeting-join span').textContent=joined?'Leave':'Join';$('.aw-meeting-join').setAttribute('aria-label',joined?'Leave the local meeting':'Join the local meeting');for(const [selector,on,label] of [['.aw-mic-button',mic,'microphone'],['.aw-camera-button',camera,'camera']]){const button=$(selector);button.setAttribute('aria-pressed',String(on));button.setAttribute('aria-label','Turn sample '+label+(on?' off':' on'));button.querySelector('.aw-device-slash').hidden=true;const use=button.querySelector('use'),base=use.getAttribute('href').split('#')[0];use.setAttribute('href',base+'#ph-'+(label==='microphone'?'microphone':'video-camera')+(on?'':'-slash'));}clock();}
      $('.aw-meeting-join').addEventListener('click',()=>{joined=!joined;clearInterval(timer);timer=null;if(joined){started=Date.now();timer=setInterval(clock,1000);if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&document.documentElement.dataset.motion!=='reduce'){animation?.cancel();animation=$('.aw-meeting-center').animate?.([{transform:'scale(.94)'},{transform:'scale(1.04)'},{transform:'scale(1)'}],{duration:360,easing:'cubic-bezier(.2,.8,.2,1)'});}}paint();say(joined?'Joined the local sample room. No devices are connected.':'Left the local sample room.');emit('join-toggle',{joined});},{signal});
      $('.aw-mic-button').addEventListener('click',()=>{mic=!mic;paint();say('Sample microphone '+(mic?'on.':'off.'));emit('mic-toggle',{enabled:mic});},{signal});$('.aw-camera-button').addEventListener('click',()=>{camera=!camera;paint();say('Sample camera '+(camera?'on.':'off.'));emit('camera-toggle',{enabled:camera});},{signal});
      signal.addEventListener('abort',()=>{clearInterval(timer);animation?.cancel();},{once:true});window.addEventListener('pagehide',()=>controller.abort(),{signal});paint();
      // Versions rearrange the existing live content; they never remount it.
      const variantCard=$('[data-app-widget]')||root;
      const variantButtons=$$('[data-aw-variant-choice]');
      let variantAnimation=null;
      const variantMotion=window.matchMedia?.('(prefers-reduced-motion:reduce)');
      function chooseVariant(value,notify=true){
        const choice=variantButtons.find(button=>button.dataset.awVariantChoice===value);
        if(!choice||signal.aborted)return;
        const changed=variantCard.dataset.awVariant!==value;
        variantCard.dataset.awVariant=value;
        variantButtons.forEach(button=>button.setAttribute('aria-pressed',String(button===choice)));
        variantAnimation?.cancel();variantAnimation=null;
        if(changed&&notify){
          if(!variantMotion?.matches&&document.documentElement.dataset.motion!=='reduce')variantAnimation=$('.aw-body')?.animate?.([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});
          variantAnimation?.finished?.catch(()=>{});
          say(choice.textContent.trim()+' version. Your current state is preserved.');
          root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:variantCard.dataset.appWidget,action:'variant-change',variant:value}}));
        }
      }
      variantButtons.forEach((button,index)=>{
        button.addEventListener('click',()=>chooseVariant(button.dataset.awVariantChoice),{signal});
        button.addEventListener('keydown',event=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
          event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?variantButtons.length-1:(index+(event.key==='ArrowRight'?1:-1)+variantButtons.length)%variantButtons.length;
          variantButtons[next].focus();chooseVariant(variantButtons[next].dataset.awVariantChoice);
        },{signal});
      });
      const variantPreferenceChanged=()=>{if(variantMotion?.matches){variantAnimation?.cancel();variantAnimation=null;}};
      variantMotion?.addEventListener?.('change',variantPreferenceChanged);
      signal.addEventListener('abort',()=>{variantAnimation?.cancel();variantMotion?.removeEventListener?.('change',variantPreferenceChanged);},{once:true});
      chooseVariant(variantCard.dataset.awVariant||variantButtons[0]?.dataset.awVariantChoice,false);
return()=>controller.abort();
    }
},

{
  "category": "apps",
  "sourceModule": "app-widgets",
  "previewHeight": 470,
  "id": "app-weather",
  "title": "Glass weather",
  "size": "large",
  "rowSpan": 2,
  "columnSpan": 2,
  "summary": "A frosted forecast over a licensed Alpine landscape, with real day and temperature-unit controls. Three compositions preserve the same working state.",
  "tags": [
    "app",
    "weather",
    "glass",
    "forecast",
    "large"
  ],
  "related": [
    "app-flight",
    "app-calendar",
    "visual-language-lab"
  ],
  "usage": "Use frosted surfaces when the background adds useful atmosphere and the foreground remains readable. This widget uses an actual backdrop blur over a licensed landscape photograph. Forecast values are a fixed sample, while day selection and Celsius/Fahrenheit conversion are functional. It does not request location or live weather.",
  "steps": [
    "Compare Landscape, Forecast, Climate using the version controls.",
    "Select Wednesday or Thursday in the forecast strip.",
    "Switch between Celsius and Fahrenheit.",
    "Compare how the condition, main temperature, range, and selected day update together."
  ],
  "accessibility": [
    "The unit toggle exposes its current unit in its accessible label.",
    "Day buttons expose aria-pressed values and have complete day/temperature labels.",
    "The decorative landscape has empty alt text; temperature and condition remain real text over a darkened layer.",
    "Version buttons expose their selected state; arrow keys, Home, and End move between versions without resetting the task."
  ],
  "performance": [
    "The local landscape is an 800×600 WebP; no remote image or forecast request is made.",
    "Blur is confined to two small surfaces, with an opaque-enough fallback when backdrop-filter is unavailable.",
    "There are no timers or continuous animation loops.",
    "Versions rearrange the same nodes. A short opacity/transform transition is cancellable and respects reduced motion."
  ],
  "principles": [
    {
      "title": "Glass needs a real background",
      "body": "A translucent blurred surface derives its depth from the photograph behind it, while a contrast layer keeps the text legible."
    },
    {
      "title": "Convert the whole view",
      "body": "Changing units updates the main value, range, forecast cells, and accessible labels from one sample dataset."
    }
  ],
  "sources": [
    "https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter",
    "https://unsplash.com/photos/a-mountain-range-with-a-lake-in-the-foreground-cNdZ4S5O8A4",
    "https://unsplash.com/license"
  ],
  "html": "<section class=\"aw-widget aw-large aw-weather\" data-app-widget=\"app-weather\" data-aw-variant=\"landscape\" aria-label=\"Glass weather\"><div class=\"aw-body\"><img class=\"aw-weather-photo\" src=\"/retouch-ui/assets/playground/weather-landscape.webp\" alt=\"\" width=\"800\" height=\"600\" loading=\"lazy\" decoding=\"async\"><div class=\"aw-weather-shade\"></div><div class=\"aw-row aw-weather-heading\"><div><h2>Lake Annecy</h2><p>French Alps</p></div><button type=\"button\" class=\"aw-weather-unit\" aria-label=\"Switch temperature to Fahrenheit\" aria-pressed=\"false\" data-tour=\"weather-unit\">°C</button></div><div class=\"aw-weather-main\"><div><span class=\"aw-weather-temperature\">18°</span><p class=\"aw-weather-condition\">Clear skies</p><span class=\"aw-weather-range\">H: 20° · L: 12°</span></div><span class=\"aw-weather-main-icon\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-sun\"/></svg></span></div><div class=\"aw-weather-facts\"><span><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-wind\"/></svg><span class=\"aw-weather-wind\">8 km/h</span><small>Wind</small></span><span><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-drop\"/></svg><span class=\"aw-weather-humidity\">64%</span><small>Humidity</small></span><span class=\"aw-weather-sample\">Sample forecast</span></div><div class=\"aw-weather-days\" role=\"group\" aria-label=\"Choose sample forecast day\"><button type=\"button\" data-weather-day=\"0\" aria-pressed=\"true\" data-tour=\"weather-day\"><span>Tue</span><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-sun\"/></svg><strong>18°</strong></button><button type=\"button\" data-weather-day=\"1\" aria-pressed=\"false\" ><span>Wed</span><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-cloud-rain\"/></svg><strong>15°</strong></button><button type=\"button\" data-weather-day=\"2\" aria-pressed=\"false\" ><span>Thu</span><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-cloud\"/></svg><strong>17°</strong></button><button type=\"button\" data-weather-day=\"3\" aria-pressed=\"false\" ><span>Fri</span><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-sun\"/></svg><strong>20°</strong></button></div></div><div class=\"aw-variant-bar\" role=\"group\" aria-label=\"Glass weather version\"><button type=\"button\" data-aw-variant-choice=\"landscape\" aria-pressed=\"true\" title=\"A licensed Alpine photograph frames a readable forecast.\">Landscape</button><button type=\"button\" data-aw-variant-choice=\"forecast\" aria-pressed=\"false\" title=\"Large temperature and a four-day strip on a neutral surface.\">Forecast</button><button type=\"button\" data-aw-variant-choice=\"climate\" aria-pressed=\"false\" title=\"A split weather console emphasizes wind, humidity, and conditions.\">Climate</button></div><span class=\"aw-live\" data-aw-live role=\"status\" aria-live=\"polite\"></span></section>",
  "variants": [
    {
      "id": "landscape",
      "label": "Landscape",
      "description": "A licensed Alpine photograph frames a readable forecast."
    },
    {
      "id": "forecast",
      "label": "Forecast",
      "description": "Large temperature and a four-day strip on a neutral surface."
    },
    {
      "id": "climate",
      "label": "Climate",
      "description": "A split weather console emphasizes wind, humidity, and conditions."
    }
  ],
  css:sharedCSS+".aw-weather .aw-body{isolation:isolate;padding:15px;margin:-5px -5px 0;border-radius:19px;overflow:hidden;--aw-muted:#e9f0f1;color:#fff;gap:10px}.aw-weather-photo,.aw-weather-shade{position:absolute;inset:0;width:100%;height:100%;z-index:-2;object-fit:cover;object-position:47% center}.aw-weather-shade{z-index:-1;background:linear-gradient(180deg,#0c293b75,#0c263a20 45%,#102b3e9c)}.aw-weather[data-aw-variant=\"landscape\"] .aw-weather-shade{background:linear-gradient(180deg,#102c40b8,#102c40a3 45%,#102c40b3)}.aw-weather[data-aw-variant=\"landscape\"] .aw-weather-heading h2,.aw-weather[data-aw-variant=\"landscape\"] .aw-weather-heading p,.aw-weather[data-aw-variant=\"landscape\"] .aw-weather-temperature,.aw-weather[data-aw-variant=\"landscape\"] .aw-weather-condition,.aw-weather[data-aw-variant=\"landscape\"] .aw-weather-range{color:#fff;text-shadow:0 1px 4px #071a2870}.aw-weather-heading{align-items:flex-start!important}.aw-weather-heading h2{font-size:17px;font-weight:500;letter-spacing:-.5px}.aw-weather-heading p{font-size:10px;color:var(--aw-muted);margin-top:3px}.aw-widget .aw-weather-unit{width:34px;height:30px;border-radius:25px;background:#173f555c;border:1px solid #ffffff40;color:#fff;font-size:12px}.aw-weather-main{display:flex;align-items:center;justify-content:space-between;flex:1;gap:15px}.aw-weather-temperature{font-size:70px;line-height:.97;letter-spacing:-4px;font-weight:350;font-variant-numeric:tabular-nums}.aw-widget .aw-weather-condition{font-size:12px;margin-top:7px}.aw-weather-range{display:block;font-size:10px;color:var(--aw-muted);margin-top:4px}.aw-widget .aw-weather-main-icon .aw-icon{width:59px;height:59px;color:#ffe49d}.aw-weather-facts{display:flex;justify-content:space-between;align-items:center;gap:6px;padding:8px;border-radius:11px;background:#14364c6b;border:1px solid #ffffff19;font-size:10px}.aw-weather-facts>span{display:flex;align-items:center;gap:5px}.aw-widget .aw-weather-facts .aw-icon{width:14px;height:14px}.aw-weather-facts small{display:none}.aw-weather-facts .aw-weather-sample{font-size:8px}.aw-weather-days{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;padding:5px;border-radius:14px;background:#ffffffd9;color:#283c49;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}.aw-widget .aw-weather-days button{display:flex;flex-direction:column;gap:6px;padding:7px 3px;min-height:68px;border-radius:10px;font-size:9px}.aw-widget .aw-weather-days button:hover{background:#ffffff60}.aw-widget .aw-weather-days button[aria-pressed=\"true\"]{background:#fff;box-shadow:0 2px 4px #18314508}.aw-widget .aw-weather-days .aw-icon{width:19px;height:19px}.aw-weather-days strong{font-size:13px;font-weight:550}.aw-weather:not([data-aw-variant=\"landscape\"]) .aw-body{padding:0;margin:0;overflow:visible;color:var(--aw-ink);--aw-muted:inherit}.aw-weather:not([data-aw-variant=\"landscape\"]) .aw-weather-photo,.aw-weather:not([data-aw-variant=\"landscape\"]) .aw-weather-shade{display:none}.aw-weather:not([data-aw-variant=\"landscape\"]) .aw-weather-unit{background:var(--aw-soft);border-color:var(--aw-line);color:var(--aw-ink)}.aw-weather:not([data-aw-variant=\"landscape\"]) .aw-weather-heading p,.aw-weather:not([data-aw-variant=\"landscape\"]) .aw-weather-range{color:#7b8189}.aw-weather:not([data-aw-variant=\"landscape\"]) .aw-weather-days{background:var(--aw-soft);color:var(--aw-ink);backdrop-filter:none;-webkit-backdrop-filter:none}.aw-weather:not([data-aw-variant=\"landscape\"]) .aw-weather-days button[aria-pressed=\"true\"]{background:var(--aw-bg);box-shadow:0 2px 5px #00000009}.aw-weather:not([data-aw-variant=\"landscape\"]) .aw-weather-facts{background:none;border:0;border-top:1px solid var(--aw-line);border-radius:0;color:var(--aw-muted);padding:12px 0 2px}.aw-weather[data-aw-variant=\"forecast\"] .aw-weather-main-icon{display:grid;place-items:center;width:94px;height:94px;border-radius:50%;background:#fff2d4}.aw-weather[data-aw-variant=\"forecast\"] .aw-weather-main-icon .aw-icon{color:#e9a23a;width:52px;height:52px}.aw-weather[data-aw-variant=\"forecast\"] .aw-weather-temperature{font-size:80px}.aw-weather[data-aw-variant=\"climate\"] .aw-body{display:grid;grid-template-columns:1.1fr 1fr;grid-template-rows:auto 1fr auto;gap:12px}.aw-weather[data-aw-variant=\"climate\"] .aw-weather-heading,.aw-weather[data-aw-variant=\"climate\"] .aw-weather-days{grid-column:1/-1}.aw-weather[data-aw-variant=\"climate\"] .aw-weather-main{flex-direction:column-reverse;align-items:flex-start;justify-content:center;gap:8px}.aw-weather[data-aw-variant=\"climate\"] .aw-weather-main-icon .aw-icon{width:30px;height:30px;color:#d49628}.aw-weather[data-aw-variant=\"climate\"] .aw-weather-temperature{font-size:58px}.aw-weather[data-aw-variant=\"climate\"] .aw-weather-facts{display:flex;flex-direction:column;align-items:stretch;justify-content:center;gap:10px;border:0;padding:0}.aw-weather[data-aw-variant=\"climate\"] .aw-weather-facts>span:not(.aw-weather-sample){display:grid;grid-template-columns:22px 1fr;background:var(--aw-soft);padding:10px;border-radius:13px;font-size:15px;color:var(--aw-ink)}.aw-weather[data-aw-variant=\"climate\"] .aw-weather-facts small{display:block;grid-column:2;font-size:9px;color:var(--aw-muted)}.aw-weather[data-aw-variant=\"climate\"] .aw-weather-facts .aw-weather-sample{font-size:8px;justify-content:center}[data-theme=\"dark\"] .aw-weather:not([data-aw-variant=\"landscape\"]) .aw-weather-heading p,[data-theme=\"dark\"] .aw-weather:not([data-aw-variant=\"landscape\"]) .aw-weather-range{color:#b0b7c0}[data-theme=\"dark\"] .aw-weather[data-aw-variant=\"forecast\"] .aw-weather-main-icon{background:#55472b}" + `
.aw-weather .aw-body { border-radius:9px; }
.aw-weather .aw-weather-temperature { font-variant-numeric:tabular-nums;letter-spacing:-.082em; }
.aw-weather .aw-weather-facts { border-block-start:1px solid #ffffff55; }
`,
  setup:function(context={}){
      const root=context.root||document.querySelector('#demo-root');if(!root)return()=>{};
      const $=selector=>root.querySelector(selector),$$=selector=>[...root.querySelectorAll(selector)];
      const controller=new AbortController(),signal=controller.signal;context.signal?.addEventListener('abort',()=>controller.abort(),{once:true,signal});if(context.signal?.aborted)controller.abort();
      const say=text=>context.announce?context.announce(text):($('[data-aw-live]').textContent=text);
      const data=[{day:'Tuesday',temp:18,high:20,low:12,condition:'Clear skies',icon:'sun',wind:8,humidity:64},{day:'Wednesday',temp:15,high:17,low:11,condition:'Light rain',icon:'cloud-rain',wind:12,humidity:82},{day:'Thursday',temp:17,high:19,low:12,condition:'Cloudy',icon:'cloud',wind:6,humidity:71},{day:'Friday',temp:20,high:22,low:13,condition:'Sunny afternoon',icon:'sun',wind:9,humidity:59}];let selected=0,fahrenheit=false;
      const icon=$('.aw-weather-main-icon use'),sprite=icon.getAttribute('href').split('#')[0],format=value=>Math.round(fahrenheit?value*9/5+32:value)+'°';
      function paint(){const current=data[selected];$('.aw-weather-temperature').textContent=format(current.temp);$('.aw-weather-condition').textContent=current.condition;$('.aw-weather-range').textContent='H: '+format(current.high)+' · L: '+format(current.low);$('.aw-weather-wind').textContent=current.wind+' km/h';$('.aw-weather-humidity').textContent=current.humidity+'%';icon.setAttribute('href',sprite+'#ph-'+current.icon);const button=$('.aw-weather-unit');button.textContent=fahrenheit?'°F':'°C';button.setAttribute('aria-pressed',String(fahrenheit));button.setAttribute('aria-label','Current unit '+(fahrenheit?'Fahrenheit. Switch to Celsius.':'Celsius. Switch to Fahrenheit.'));$$('[data-weather-day]').forEach((item,index)=>{item.setAttribute('aria-pressed',String(index===selected));item.querySelector('strong').textContent=format(data[index].temp);item.setAttribute('aria-label',data[index].day+', '+format(data[index].temp)+(fahrenheit?' Fahrenheit':' Celsius')+', '+data[index].condition);});}
      $('.aw-weather-unit').addEventListener('click',()=>{fahrenheit=!fahrenheit;paint();say('Sample forecast in '+(fahrenheit?'Fahrenheit.':'Celsius.'));root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:'app-weather',action:'unit-change',unit:fahrenheit?'F':'C'}}));},{signal});
      $$('[data-weather-day]').forEach(button=>button.addEventListener('click',()=>{selected=Number(button.dataset.weatherDay);paint();say(data[selected].day+': '+data[selected].condition+', '+format(data[selected].temp)+'.');root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:'app-weather',action:'day-select',day:data[selected].day,index:selected}}));},{signal}));paint();
      // Versions rearrange the existing live content; they never remount it.
      const variantCard=$('[data-app-widget]')||root;
      const variantButtons=$$('[data-aw-variant-choice]');
      let variantAnimation=null;
      const variantMotion=window.matchMedia?.('(prefers-reduced-motion:reduce)');
      function chooseVariant(value,notify=true){
        const choice=variantButtons.find(button=>button.dataset.awVariantChoice===value);
        if(!choice||signal.aborted)return;
        const changed=variantCard.dataset.awVariant!==value;
        variantCard.dataset.awVariant=value;
        variantButtons.forEach(button=>button.setAttribute('aria-pressed',String(button===choice)));
        variantAnimation?.cancel();variantAnimation=null;
        if(changed&&notify){
          if(!variantMotion?.matches&&document.documentElement.dataset.motion!=='reduce')variantAnimation=$('.aw-body')?.animate?.([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});
          variantAnimation?.finished?.catch(()=>{});
          say(choice.textContent.trim()+' version. Your current state is preserved.');
          root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:variantCard.dataset.appWidget,action:'variant-change',variant:value}}));
        }
      }
      variantButtons.forEach((button,index)=>{
        button.addEventListener('click',()=>chooseVariant(button.dataset.awVariantChoice),{signal});
        button.addEventListener('keydown',event=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
          event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?variantButtons.length-1:(index+(event.key==='ArrowRight'?1:-1)+variantButtons.length)%variantButtons.length;
          variantButtons[next].focus();chooseVariant(variantButtons[next].dataset.awVariantChoice);
        },{signal});
      });
      const variantPreferenceChanged=()=>{if(variantMotion?.matches){variantAnimation?.cancel();variantAnimation=null;}};
      variantMotion?.addEventListener?.('change',variantPreferenceChanged);
      signal.addEventListener('abort',()=>{variantAnimation?.cancel();variantMotion?.removeEventListener?.('change',variantPreferenceChanged);},{once:true});
      chooseVariant(variantCard.dataset.awVariant||variantButtons[0]?.dataset.awVariantChoice,false);
return()=>controller.abort();
    }
},

{
  "category": "apps",
  "sourceModule": "app-widgets",
  "previewHeight": 470,
  "id": "app-calendar",
  "title": "Activity calendar",
  "size": "large",
  "rowSpan": 2,
  "columnSpan": 2,
  "summary": "A dark monthly habit calendar with date selection, keyboard navigation, and completion states. Three compositions preserve the same working state.",
  "tags": [
    "app",
    "calendar",
    "habit",
    "date",
    "dark",
    "large"
  ],
  "related": [
    "app-tasks",
    "app-activity",
    "calendar-scheduler"
  ],
  "usage": "Use a compact calendar when the pattern across dates matters more than a long event list. This sample lets people select any day and mark a local activity complete. The current day starts incomplete, seeded earlier dates illustrate the visual pattern, and all changes remain in the mounted widget without a calendar-provider connection.",
  "steps": [
    "Compare Month, Heatmap, Planner using the version controls.",
    "Choose a day or navigate with the arrow keys.",
    "Mark the selected day complete, then toggle it back if needed.",
    "Use the month arrows or Page Up/Page Down to explore another month."
  ],
  "accessibility": [
    "Calendar buttons use a roving tab stop, full date labels, and selected/completed state text.",
    "Arrow keys move by day or week; Home/End move within a week and Page Up/Page Down move by month.",
    "The completion button exposes aria-pressed and uses both text and color for the completed state.",
    "Version buttons expose their selected state; arrow keys, Home, and End move between versions without resetting the task."
  ],
  "performance": [
    "Only the visible six-week grid is rendered, with no remote events or repeated polling.",
    "A single delegated click and keyboard handler handles all dates.",
    "The grid re-renders on date or completion changes while restoring the requested date focus.",
    "Versions rearrange the same nodes. A short opacity/transform transition is cancellable and respects reduced motion."
  ],
  "principles": [
    {
      "title": "Selection and completion differ",
      "body": "An orange selection outline identifies the active day, while chartreuse fill represents completed activity."
    },
    {
      "title": "Keep keyboard context",
      "body": "Moving between dates updates the view and restores focus to the new date instead of dropping focus into the page."
    }
  ],
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/grid/",
    "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat"
  ],
  "html": "<section class=\"aw-widget aw-large aw-calendar aw-ink\" data-app-widget=\"app-calendar\" data-aw-variant=\"month\" aria-label=\"Activity calendar\"><div class=\"aw-body\"><div class=\"aw-calendar-heading\"><h2>Daily<br>activity</h2><div class=\"aw-calendar-month-controls\"><button type=\"button\" class=\"aw-calendar-prev\" aria-label=\"Previous month\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-caret-left\"/></svg></button><span class=\"aw-calendar-month\"></span><button type=\"button\" class=\"aw-calendar-next\" aria-label=\"Next month\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-caret-right\"/></svg></button></div></div><div class=\"aw-calendar-stat\"><strong class=\"aw-calendar-total\">5</strong><span>days completed<br><small>In this sample month</small></span><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-sparkle\"/></svg></div><div class=\"aw-calendar-day\"><strong class=\"aw-calendar-day-number\">14</strong><div><span class=\"aw-calendar-day-weekday\">Monday</span><p>A little progress, every day.</p></div></div><div class=\"aw-calendar-weekdays\" aria-hidden=\"true\"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></div><div class=\"aw-calendar-grid\" role=\"grid\" aria-label=\"Activity dates\" data-tour=\"calendar-dates\"></div><div class=\"aw-calendar-week-controls\"><button type=\"button\" data-calendar-week=\"-1\" aria-label=\"Previous week\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-arrow-left\"/></svg> Previous week</button><button type=\"button\" data-calendar-week=\"1\" aria-label=\"Next week\">Next <svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-arrow-right\"/></svg></button></div><div class=\"aw-calendar-bottom\"><div><span class=\"aw-calendar-selected\"></span><small>Sample activity</small></div><button type=\"button\" class=\"aw-calendar-complete\" aria-pressed=\"false\" data-tour=\"calendar-complete\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-check\"/></svg><span>Mark complete</span></button></div></div><div class=\"aw-variant-bar\" role=\"group\" aria-label=\"Activity calendar version\"><button type=\"button\" data-aw-variant-choice=\"month\" aria-pressed=\"true\" title=\"A complete month with selected and completed activity dates.\">Month</button><button type=\"button\" data-aw-variant-choice=\"heatmap\" aria-pressed=\"false\" title=\"A compact activity matrix leads with completed days.\">Heatmap</button><button type=\"button\" data-aw-variant-choice=\"planner\" aria-pressed=\"false\" title=\"A selected-day focus and one-week strip support the next action.\">Planner</button></div><span class=\"aw-live\" data-aw-live role=\"status\" aria-live=\"polite\"></span></section>",
  "variants": [
    {
      "id": "month",
      "label": "Month",
      "description": "A complete month with selected and completed activity dates."
    },
    {
      "id": "heatmap",
      "label": "Heatmap",
      "description": "A compact activity matrix leads with completed days."
    },
    {
      "id": "planner",
      "label": "Planner",
      "description": "A selected-day focus and one-week strip support the next action."
    }
  ],
  css:sharedCSS+".aw-calendar{--aw-accent:#d6f65b}.aw-calendar .aw-body{gap:10px}.aw-calendar-heading{display:flex;align-items:center;justify-content:space-between;gap:12px}.aw-calendar-heading h2{font-size:21px;line-height:1.1;letter-spacing:-.6px;font-weight:500}.aw-calendar-month-controls{display:flex;align-items:center;gap:2px;border:1px solid var(--aw-line);border-radius:30px;padding:2px}.aw-widget .aw-calendar-month-controls button{width:26px;height:27px;border-radius:50%;color:var(--aw-muted)}.aw-widget .aw-calendar-month-controls .aw-icon{width:13px;height:13px}.aw-calendar-month{font-size:10px;min-width:67px;text-align:center;white-space:nowrap}.aw-calendar-weekdays{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));text-align:center;font-size:9px;color:var(--aw-muted)}.aw-calendar-grid{display:grid;grid-template-rows:repeat(6,minmax(0,1fr));gap:6px;flex:1;min-height:0}.aw-calendar-grid>[role=\"row\"]{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;min-height:0}.aw-calendar-grid [role=\"gridcell\"]{display:flex;align-items:center;justify-content:center;min-width:0;min-height:0}.aw-widget .aw-calendar-grid button{position:relative;display:flex;align-items:center;justify-content:center;border:1px solid transparent;border-radius:50%;width:100%;height:100%;max-height:31px;max-width:31px;aspect-ratio:1;font-size:12px;font-variant-numeric:tabular-nums;background:var(--aw-soft);color:var(--aw-ink);transition:background .16s,color .16s;min-width:21px;min-height:21px}.aw-widget .aw-calendar-grid button[data-outside=\"true\"]{opacity:.35}.aw-widget .aw-calendar-grid button[data-complete=\"true\"]{background:#d6f65b;color:#27330e;font-weight:550}.aw-widget .aw-calendar-grid button[aria-pressed=\"true\"]{outline:1.5px solid #ff956d;outline-offset:1px}.aw-widget .aw-calendar-grid button[data-today=\"true\"]:after{content:'';position:absolute;width:3px;height:3px;bottom:2px;border-radius:50%;background:currentColor}.aw-calendar-bottom{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:11px;border-top:1px solid var(--aw-line)}.aw-calendar-bottom>div{display:flex;flex-direction:column;gap:4px}.aw-calendar-selected{font-size:10px}.aw-calendar-bottom small{font-size:8px;color:var(--aw-muted)}.aw-widget .aw-calendar-complete{min-height:31px;border:1px solid var(--aw-line);border-radius:20px;padding:5px 9px;font-size:9px;white-space:nowrap}.aw-widget .aw-calendar-complete .aw-icon{width:13px;height:13px}.aw-widget .aw-calendar-complete[aria-pressed=\"true\"]{border-color:transparent;background:#d6f65b;color:#27330e}.aw-calendar-stat,.aw-calendar-day,.aw-calendar-week-controls{display:none}.aw-calendar[data-aw-variant=\"heatmap\"] .aw-calendar-stat{display:flex;align-items:center;gap:12px;padding:8px 0}.aw-calendar-stat>strong{font-size:50px;line-height:1;letter-spacing:-2px;color:#d6f65b}.aw-calendar-stat>span{font-size:12px}.aw-calendar-stat small{display:block;font-size:9px;color:var(--aw-muted);margin-top:4px}.aw-calendar-stat>.aw-icon{margin-left:auto;color:#d6f65b;width:30px;height:30px}.aw-calendar[data-aw-variant=\"heatmap\"] .aw-calendar-heading h2{font-size:16px}.aw-calendar[data-aw-variant=\"heatmap\"] .aw-calendar-heading h2 br{display:none}.aw-calendar[data-aw-variant=\"heatmap\"] .aw-calendar-grid{gap:4px}.aw-calendar[data-aw-variant=\"heatmap\"] .aw-calendar-grid>[role=\"row\"]{gap:4px}.aw-calendar[data-aw-variant=\"heatmap\"] .aw-calendar-grid button{max-width:none;border-radius:5px;font-size:9px;min-height:16px;min-width:16px}.aw-calendar[data-aw-variant=\"planner\"] .aw-calendar-day{display:flex;align-items:center;gap:17px;flex:1}.aw-calendar-day>strong{font-size:78px;line-height:1;letter-spacing:-3px;color:#d6f65b}.aw-calendar-day>div>span{font-size:16px}.aw-calendar-day p{font-size:10px;color:var(--aw-muted);margin-top:7px}.aw-calendar[data-aw-variant=\"planner\"] .aw-calendar-grid{display:block;flex:none;min-height:42px}.aw-calendar[data-aw-variant=\"planner\"] .aw-calendar-grid>[role=\"row\"]{height:42px}.aw-calendar[data-aw-variant=\"planner\"] .aw-calendar-grid>[role=\"row\"]:not([data-current-week=\"true\"]){display:none}.aw-calendar[data-aw-variant=\"planner\"] .aw-calendar-grid button{height:42px;max-height:none;max-width:none;border-radius:11px}.aw-calendar[data-aw-variant=\"planner\"] .aw-calendar-week-controls{display:flex;justify-content:space-between}.aw-widget .aw-calendar-week-controls button{font-size:9px;color:var(--aw-muted);min-height:26px}.aw-widget .aw-calendar-week-controls .aw-icon{width:12px;height:12px}@container(max-width:270px){.aw-calendar-heading h2{font-size:19px}.aw-calendar-month{font-size:9px;min-width:58px}.aw-calendar-month-controls button{width:23px!important}.aw-calendar-grid,.aw-calendar-grid>[role=\"row\"]{gap:4px}.aw-calendar-day>strong{font-size:64px}.aw-calendar-day>div>span{font-size:14px}.aw-calendar-day p{font-size:9px}}" + `
.aw-calendar .aw-calendar-grid { font-variant-numeric:tabular-nums; }
.aw-calendar .aw-calendar-grid button { border-radius:5px; }
.aw-calendar .aw-calendar-bottom { border-block-start:1px solid var(--aw-line); }
`,
  setup:function(context={}){
      const root=context.root||document.querySelector('#demo-root');if(!root)return()=>{};
      const $=selector=>root.querySelector(selector),$$=selector=>[...root.querySelectorAll(selector)];
      const controller=new AbortController(),signal=controller.signal;context.signal?.addEventListener('abort',()=>controller.abort(),{once:true,signal});if(context.signal?.aborted)controller.abort();
      const say=text=>context.announce?context.announce(text):($('[data-aw-live]').textContent=text),today=new Date();today.setHours(12,0,0,0);let selected=new Date(today),year=selected.getFullYear(),month=selected.getMonth();
      const key=date=>date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0')+'-'+String(date.getDate()).padStart(2,'0'),completed=new Set([2,5,6,7,12].filter(day=>day!==today.getDate()).map(day=>key(new Date(year,month,day))));
      const full=new Intl.DateTimeFormat('en-US',{dateStyle:'full'}),short=new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric'}),monthName=new Intl.DateTimeFormat('en-US',{month:'short',year:'numeric'});
      const emit=(action,detail={})=>root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:'app-calendar',action,date:key(selected),...detail}}));
      function render(focus=false){$('.aw-calendar-month').textContent=monthName.format(new Date(year,month,1));$('.aw-calendar-grid').setAttribute('aria-label',monthName.format(new Date(year,month,1))+' activity dates');const start=new Date(year,month,1);start.setDate(1-start.getDay());const grid=$('.aw-calendar-grid');grid.replaceChildren();for(let week=0;week<6;week++){const row=document.createElement('div');row.setAttribute('role','row');row.dataset.currentWeek='false';for(let day=0;day<7;day++){const date=new Date(start);date.setDate(start.getDate()+week*7+day);const id=key(date),cell=document.createElement('div'),button=document.createElement('button');cell.setAttribute('role','gridcell');cell.setAttribute('aria-selected',String(id===key(selected)));button.type='button';button.dataset.date=id;button.dataset.outside=String(date.getMonth()!==month);button.dataset.complete=String(completed.has(id));button.dataset.today=String(id===key(today));button.textContent=date.getDate();if(id===key(selected))row.dataset.currentWeek='true';button.setAttribute('aria-label',full.format(date)+(completed.has(id)?', activity complete':', activity not complete'));button.setAttribute('aria-pressed',String(id===key(selected)));button.tabIndex=id===key(selected)?0:-1;cell.append(button);row.append(cell);}grid.append(row);}$('.aw-calendar-selected').textContent=key(selected)===key(today)?'Today · '+short.format(selected):short.format(selected);const done=completed.has(key(selected));$('.aw-calendar-complete').setAttribute('aria-pressed',String(done));$('.aw-calendar-complete span').textContent=done?'Completed':'Mark complete';$('.aw-calendar-total').textContent=[...completed].filter(value=>value.startsWith(year+'-'+String(month+1).padStart(2,'0'))).length;$('.aw-calendar-day-number').textContent=selected.getDate();$('.aw-calendar-day-weekday').textContent=new Intl.DateTimeFormat('en-US',{weekday:'long'}).format(selected);if(focus)$('[data-date="'+key(selected)+'"]')?.focus({preventScroll:true});}
      function choose(date,focus=true){selected=date;year=date.getFullYear();month=date.getMonth();render(focus);emit('date-select');}
      function changeMonth(delta,focus=false){const day=selected.getDate(),target=new Date(year,month+delta,1);target.setDate(Math.min(day,new Date(target.getFullYear(),target.getMonth()+1,0).getDate()));choose(target,focus);}
      $('.aw-calendar-grid').addEventListener('click',event=>{const button=event.target.closest('[data-date]');if(button){const [y,m,d]=button.dataset.date.split('-').map(Number);choose(new Date(y,m-1,d,12));}},{signal});
      $('.aw-calendar-grid').addEventListener('keydown',event=>{if(!event.target.closest('[data-date]'))return;let offset=0;if(event.key==='ArrowLeft')offset=-1;else if(event.key==='ArrowRight')offset=1;else if(event.key==='ArrowUp')offset=-7;else if(event.key==='ArrowDown')offset=7;else if(event.key==='Home')offset=-selected.getDay();else if(event.key==='End')offset=6-selected.getDay();else if(event.key==='PageUp'||event.key==='PageDown'){event.preventDefault();changeMonth(event.key==='PageUp'?-1:1,true);return;}else return;event.preventDefault();const next=new Date(selected);next.setDate(next.getDate()+offset);choose(next);},{signal});
      $$('[data-calendar-week]').forEach(button=>button.addEventListener('click',()=>{const next=new Date(selected);next.setDate(next.getDate()+Number(button.dataset.calendarWeek)*7);choose(next,false);},{signal}));
      $('.aw-calendar-prev').addEventListener('click',()=>changeMonth(-1),{signal});$('.aw-calendar-next').addEventListener('click',()=>changeMonth(1),{signal});
      $('.aw-calendar-complete').addEventListener('click',()=>{const id=key(selected);completed.has(id)?completed.delete(id):completed.add(id);render();say(full.format(selected)+(completed.has(id)?' marked complete.':' marked incomplete.'));emit('completion-toggle',{completed:completed.has(id)});},{signal});render();
      // Versions rearrange the existing live content; they never remount it.
      const variantCard=$('[data-app-widget]')||root;
      const variantButtons=$$('[data-aw-variant-choice]');
      let variantAnimation=null;
      const variantMotion=window.matchMedia?.('(prefers-reduced-motion:reduce)');
      function chooseVariant(value,notify=true){
        const choice=variantButtons.find(button=>button.dataset.awVariantChoice===value);
        if(!choice||signal.aborted)return;
        const changed=variantCard.dataset.awVariant!==value;
        variantCard.dataset.awVariant=value;
        variantButtons.forEach(button=>button.setAttribute('aria-pressed',String(button===choice)));
        variantAnimation?.cancel();variantAnimation=null;
        if(changed&&notify){
          if(!variantMotion?.matches&&document.documentElement.dataset.motion!=='reduce')variantAnimation=$('.aw-body')?.animate?.([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});
          variantAnimation?.finished?.catch(()=>{});
          say(choice.textContent.trim()+' version. Your current state is preserved.');
          root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:variantCard.dataset.appWidget,action:'variant-change',variant:value}}));
        }
      }
      variantButtons.forEach((button,index)=>{
        button.addEventListener('click',()=>chooseVariant(button.dataset.awVariantChoice),{signal});
        button.addEventListener('keydown',event=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
          event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?variantButtons.length-1:(index+(event.key==='ArrowRight'?1:-1)+variantButtons.length)%variantButtons.length;
          variantButtons[next].focus();chooseVariant(variantButtons[next].dataset.awVariantChoice);
        },{signal});
      });
      const variantPreferenceChanged=()=>{if(variantMotion?.matches){variantAnimation?.cancel();variantAnimation=null;}};
      variantMotion?.addEventListener?.('change',variantPreferenceChanged);
      signal.addEventListener('abort',()=>{variantAnimation?.cancel();variantMotion?.removeEventListener?.('change',variantPreferenceChanged);},{once:true});
      chooseVariant(variantCard.dataset.awVariant||variantButtons[0]?.dataset.awVariantChoice,false);
return()=>controller.abort();
    }
},

{
  "category": "apps",
  "sourceModule": "app-widgets",
  "previewHeight": 470,
  "id": "app-music",
  "title": "Audio player",
  "size": "wide",
  "rowSpan": 1,
  "columnSpan": 2,
  "summary": "A real local audio player with play, pause, seek, and two tracks. Three compositions preserve the same working state.",
  "tags": [
    "app",
    "audio",
    "media",
    "player",
    "wide"
  ],
  "related": [
    "app-focus",
    "app-connectivity",
    "keyboard-focus"
  ],
  "usage": "A compact media player should expose real playback state rather than animate a fake waveform. This widget offers a ten-second Samplelib preview and an original twelve-second track. It obtains duration from the media element and handles loading and playback errors. Playback always requires a user action. The headphones artwork is a licensed Microsoft Fluent Emoji asset.",
  "steps": [
    "Compare Vinyl, Studio, Wave using the version controls.",
    "Press Play to hear the sample melody.",
    "Seek with the position slider, then switch tracks to reset the playhead.",
    "Use Previous and Next to switch between the sample melody and Field Notes."
  ],
  "accessibility": [
    "Play/pause, previous track, next track, and the position slider have explicit accessible names.",
    "The position slider uses native range keyboard controls and a human-readable time value.",
    "Playback errors are announced and visible; a blocked play attempt does not report successful playback.",
    "Version buttons expose their selected state; arrow keys, Home, and End move between versions without resetting the task."
  ],
  "performance": [
    "The media element preloads metadata only and uses its actual duration and timeupdate events.",
    "There is no animation loop, synthetic progress timer, or autoplay.",
    "Cleanup pauses audio, removes its source, and releases media event listeners.",
    "Versions rearrange the same nodes. A short opacity/transform transition is cancellable and respects reduced motion."
  ],
  "principles": [
    {
      "title": "Let media drive the interface",
      "body": "Time, duration, pause, completion, and track state come from the audio element itself."
    },
    {
      "title": "Report only real success",
      "body": "The play action is emitted when the browser reports playing, so blocked or failed playback cannot advance a tutorial."
    }
  ],
  "sources": [
    "https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement",
    "https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/play",
    "https://samplelib.com/sample-mp3.html",
    "https://github.com/microsoft/fluentui-emoji"
  ],
  "html": "<section class=\"aw-widget aw-wide aw-music\" data-app-widget=\"app-music\" data-aw-variant=\"vinyl\" aria-label=\"Audio player\"><div class=\"aw-body\"><audio class=\"aw-audio\" preload=\"metadata\" src=\"/retouch-ui/assets/playground/audio-preview.mp3\"></audio><div class=\"aw-music-heading\"><div class=\"aw-music-info\"><span class=\"aw-kicker\">Now playing</span><h2>Sample melody</h2><p class=\"aw-music-status\">Samplelib · audio preview</p></div><span class=\"aw-music-mark\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-music-notes\"/></svg></span></div><div class=\"aw-music-visual\"><div class=\"aw-vinyl\"><span class=\"aw-vinyl-label\"><img class=\"\" src=\"/retouch-ui/assets/playground/weather-landscape.webp\" alt=\"\" width=\"256\" height=\"256\" loading=\"lazy\" decoding=\"async\"><i></i></span></div><div class=\"aw-music-art\"><img class=\"\" src=\"/retouch-ui/assets/playground/headphones-3d.png\" alt=\"\" width=\"256\" height=\"256\" loading=\"lazy\" decoding=\"async\"></div><div class=\"aw-music-wave\" aria-hidden=\"true\"><i style=\"--i:0;--h:24%\"></i><i style=\"--i:1;--h:48%\"></i><i style=\"--i:2;--h:36%\"></i><i style=\"--i:3;--h:72%\"></i><i style=\"--i:4;--h:54%\"></i><i style=\"--i:5;--h:90%\"></i><i style=\"--i:6;--h:68%\"></i><i style=\"--i:7;--h:100%\"></i><i style=\"--i:8;--h:78%\"></i><i style=\"--i:9;--h:52%\"></i><i style=\"--i:10;--h:88%\"></i><i style=\"--i:11;--h:62%\"></i><i style=\"--i:12;--h:38%\"></i><i style=\"--i:13;--h:74%\"></i><i style=\"--i:14;--h:46%\"></i><i style=\"--i:15;--h:26%\"></i><i style=\"--i:16;--h:24%\"></i><i style=\"--i:17;--h:48%\"></i><i style=\"--i:18;--h:36%\"></i><i style=\"--i:19;--h:72%\"></i><i style=\"--i:20;--h:54%\"></i><i style=\"--i:21;--h:90%\"></i><i style=\"--i:22;--h:68%\"></i><i style=\"--i:23;--h:100%\"></i><i style=\"--i:24;--h:78%\"></i><i style=\"--i:25;--h:52%\"></i><i style=\"--i:26;--h:88%\"></i><i style=\"--i:27;--h:62%\"></i><i style=\"--i:28;--h:38%\"></i><i style=\"--i:29;--h:74%\"></i><i style=\"--i:30;--h:46%\"></i><i style=\"--i:31;--h:26%\"></i></div></div><div class=\"aw-audio-progress\"><div><span class=\"aw-audio-current\">0:00</span><span class=\"aw-audio-duration\">0:10</span></div><input class=\"aw-audio-seek\" type=\"range\" min=\"0\" max=\"10\" step=\"0.01\" value=\"0\" aria-label=\"Playback position\" aria-valuetext=\"0 minutes, 0 seconds\" disabled data-tour=\"music-seek\"></div><div class=\"aw-audio-controls\"><button type=\"button\" class=\"aw-audio-previous\" aria-label=\"Previous track\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-skip-back\"/></svg></button><button type=\"button\" class=\"aw-audio-play\" aria-label=\"Play sample melody\" data-tour=\"music-play\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-play\"/></svg></button><button type=\"button\" class=\"aw-audio-next\" aria-label=\"Next track\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-skip-forward\"/></svg></button></div></div><div class=\"aw-variant-bar\" role=\"group\" aria-label=\"Audio player version\"><button type=\"button\" data-aw-variant-choice=\"vinyl\" aria-pressed=\"true\" title=\"A tactile record presentation around a real audio preview.\">Vinyl</button><button type=\"button\" data-aw-variant-choice=\"studio\" aria-pressed=\"false\" title=\"Album art and controls form a compact player console.\">Studio</button><button type=\"button\" data-aw-variant-choice=\"wave\" aria-pressed=\"false\" title=\"A waveform-shaped progress display puts playback first.\">Wave</button></div><span class=\"aw-live\" data-aw-live role=\"status\" aria-live=\"polite\"></span></section>",
  "variants": [
    {
      "id": "vinyl",
      "label": "Vinyl",
      "description": "A tactile record presentation around a real audio preview."
    },
    {
      "id": "studio",
      "label": "Studio",
      "description": "Album art and controls form a compact player console."
    },
    {
      "id": "wave",
      "label": "Wave",
      "description": "A waveform-shaped progress display puts playback first."
    }
  ],
  css:sharedCSS+".aw-music .aw-body{display:grid;grid-template-columns:1fr minmax(100px,.8fr);grid-template-rows:auto 1fr auto;column-gap:18px;row-gap:5px}.aw-music-heading{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}.aw-widget .aw-music-info h2{font-size:22px;letter-spacing:-.6px;font-weight:550;margin:6px 0 4px}.aw-widget .aw-music-info p{font-size:10px;color:var(--aw-muted);line-height:1.4}.aw-music-mark{display:none;color:var(--aw-accent)}.aw-music-visual{grid-column:2;grid-row:1/4;display:grid;place-items:center;min-height:0;overflow:hidden;position:relative}.aw-vinyl{display:grid;place-items:center;width:min(100%,185px);aspect-ratio:1;border-radius:50%;background:repeating-radial-gradient(circle at center,#292b30 0,#292b30 2px,#35373d 3px,#202226 4px);box-shadow:inset 0 0 0 1px #15161a,0 6px 13px #0002;position:relative}.aw-vinyl:after{content:'';position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 30deg,transparent,#ffffff10,transparent 25%,#ffffff0d 55%,transparent 75%);pointer-events:none}.aw-vinyl-label{position:relative;width:36%;height:36%;border:4px solid #555b60;border-radius:50%;overflow:hidden}.aw-vinyl-label img{width:100%;height:100%;object-fit:cover}.aw-vinyl-label i{position:absolute;left:50%;top:50%;width:8px;height:8px;border-radius:50%;background:#ddd;transform:translate(-50%,-50%);border:2px solid #242527}.aw-music-art,.aw-music-wave{display:none}.aw-audio-progress{align-self:end;min-width:0}.aw-audio-progress>div{display:flex;justify-content:space-between;font-size:9px;color:var(--aw-muted);font-variant-numeric:tabular-nums}.aw-widget .aw-audio-seek{display:block;width:100%;height:23px;padding:0;min-height:0;margin:0;accent-color:var(--aw-ink);background:none;border:0;cursor:pointer}.aw-audio-controls{display:flex;align-items:center;justify-content:flex-start;gap:9px}.aw-widget .aw-audio-controls button{width:44px;height:44px;min-height:44px;flex:none;border-radius:50%;transition:background .16s ease,scale .16s ease}.aw-widget .aw-audio-controls button:active{scale:.92}.aw-widget .aw-audio-controls .aw-icon{width:17px;height:17px}.aw-widget .aw-audio-controls .aw-audio-play{width:46px;height:46px;background:var(--aw-ink);color:var(--aw-bg)}.aw-widget .aw-audio-controls .aw-audio-play .aw-icon{width:20px;height:20px}.aw-audio-play[aria-busy=\"true\"]{opacity:.45}.aw-music[data-playing=\"true\"][data-aw-variant=\"vinyl\"] .aw-vinyl{animation:aw-record-turn 8s linear infinite}@keyframes aw-record-turn{to{transform:rotate(360deg)}}.aw-music[data-aw-variant=\"studio\"] .aw-body{grid-template-columns:100px 1fr;grid-template-rows:auto 1fr auto;gap:8px 17px}.aw-music[data-aw-variant=\"studio\"] .aw-music-visual{grid-column:1;grid-row:1/4;border-radius:17px;background:#ece9f7}.aw-music[data-aw-variant=\"studio\"] .aw-vinyl{display:none}.aw-music[data-aw-variant=\"studio\"] .aw-music-art{display:grid;place-items:center;height:100%;width:100%;padding:5px}.aw-music-art img{width:100%;height:auto;object-fit:contain}.aw-music[data-aw-variant=\"studio\"] .aw-music-heading{grid-column:2;align-self:end}.aw-music[data-aw-variant=\"studio\"] .aw-music-info h2{font-size:20px}.aw-music[data-aw-variant=\"studio\"] .aw-audio-progress,.aw-music[data-aw-variant=\"studio\"] .aw-audio-controls{grid-column:2}.aw-music[data-aw-variant=\"wave\"] .aw-body{display:flex;gap:9px}.aw-music[data-aw-variant=\"wave\"] .aw-music-mark{display:block}.aw-music[data-aw-variant=\"wave\"] .aw-music-info h2{font-size:19px;margin-top:3px}.aw-music[data-aw-variant=\"wave\"] .aw-vinyl{display:none}.aw-music[data-aw-variant=\"wave\"] .aw-music-visual{flex:1;min-height:35px;overflow:visible}.aw-music[data-aw-variant=\"wave\"] .aw-music-wave{display:flex;gap:4px;width:100%;height:100%;min-height:35px;max-height:65px;align-items:center}.aw-music-wave i{display:block;flex:1;min-width:2px;height:var(--h);background:var(--aw-line);border-radius:4px}.aw-music-wave i[data-played=\"true\"]{background:#6f91d6}.aw-music[data-aw-variant=\"wave\"] .aw-audio-progress{align-self:stretch}.aw-music[data-aw-variant=\"wave\"] .aw-audio-controls{justify-content:center;gap:32px}@container(max-width:310px){.aw-music[data-aw-variant=\"studio\"] .aw-audio-controls{grid-column:1/-1;justify-content:center}}@container(max-width:350px){.aw-music .aw-body{column-gap:10px;grid-template-columns:minmax(0,1.1fr) minmax(82px,.9fr)}.aw-widget .aw-music-info h2{font-size:20px}.aw-widget .aw-music-info p{font-size:9px}.aw-audio-controls{gap:5px}.aw-music[data-aw-variant=\"studio\"] .aw-body{grid-template-columns:75px minmax(0,1fr);column-gap:12px}.aw-music[data-aw-variant=\"studio\"] .aw-music-info h2{font-size:18px}.aw-music[data-aw-variant=\"wave\"] .aw-music-wave{gap:3px}}" + `
.aw-music .aw-music-info h2 { font-family:Georgia,serif;font-weight:500; }
.aw-music .aw-audio-progress { font-variant-numeric:tabular-nums; }
.aw-music .aw-audio-controls button:hover { outline:1px solid var(--aw-line);outline-offset:2px; }
`,
  setup:function(context={}){
      const root=context.root||document.querySelector('#demo-root');if(!root)return()=>{};
      const $=selector=>root.querySelector(selector),$$=selector=>[...root.querySelectorAll(selector)];
      const controller=new AbortController(),signal=controller.signal;context.signal?.addEventListener('abort',()=>controller.abort(),{once:true,signal});if(context.signal?.aborted)controller.abort();
      const say=text=>context.announce?context.announce(text):($('[data-aw-live]').textContent=text),audio=$('.aw-audio'),play=$('.aw-audio-play'),seek=$('.aw-audio-seek'),use=play.querySelector('use'),sprite=use.getAttribute('href').split('#')[0];let pending=false,reportedPlaying=false,disposed=false;
      const first=audio.getAttribute('src'),tracks=[
        {id:'samplelib-preview',title:'Sample melody',caption:'Samplelib · audio preview',src:first},
        {id:'field-notes',title:'Field Notes',caption:'Retouch UI · original audio',src:first.replace(/[^/]+$/,'field-notes.mp3')}
      ];
      let trackIndex=0,playRequest=0;
      const track=()=>tracks[trackIndex];
      const format=value=>{const seconds=Math.max(0,Math.floor(Number.isFinite(value)?value:0));return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');};
      const emit=(action,detail={})=>root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:'app-music',action,track:track().id,...detail}}));
      function paint(){const duration=Number.isFinite(audio.duration)?audio.duration:0,current=Number.isFinite(audio.currentTime)?audio.currentTime:0;$('.aw-audio-current').textContent=format(current);$('.aw-audio-duration').textContent=duration?format(duration):'—';seek.disabled=!duration;seek.max=duration||10;seek.value=Math.min(current,duration||10);seek.setAttribute('aria-valuetext',Math.floor(current/60)+' minutes, '+Math.floor(current%60)+' seconds');play.setAttribute('aria-label',(audio.paused?'Play ':'Pause ')+track().title.toLowerCase());($('[data-app-widget]')||root).dataset.playing=String(!audio.paused);$$('.aw-music-wave i').forEach((bar,index)=>bar.dataset.played=String(duration>0&&index<Math.floor(current/duration*32)));play.setAttribute('aria-busy',String(pending));play.disabled=pending;use.setAttribute('href',sprite+'#ph-'+(audio.paused?'play':'pause'));}
      async function start(){
        const request=++playRequest;
        pending=true;$('.aw-music-status').textContent='Loading audio…';paint();
        try{await audio.play();if(!disposed&&request===playRequest)$('.aw-music-status').textContent=track().caption;}
        catch{if(!disposed&&request===playRequest){$('.aw-music-status').textContent='Unable to play. Try again.';say('Audio could not play. Please try the play button again.');}}
        finally{if(!disposed&&request===playRequest){pending=false;paint();}}
      }
      play.addEventListener('click',()=>{if(audio.paused)start();else audio.pause();},{signal});
      audio.addEventListener('playing',()=>{pending=false;$('.aw-music-status').textContent=track().caption;paint();if(!reportedPlaying){reportedPlaying=true;emit('play');say(track().title+' playing.');}},{signal});
      audio.addEventListener('pause',()=>{paint();if(reportedPlaying){reportedPlaying=false;emit('pause',{seconds:audio.currentTime});}},{signal});
      audio.addEventListener('ended',()=>{reportedPlaying=false;paint();say('Audio preview complete.');emit('ended');},{signal});
      for(const name of ['loadedmetadata','durationchange','timeupdate'])audio.addEventListener(name,paint,{signal});
      audio.addEventListener('error',()=>{pending=false;$('.aw-music-status').textContent='Audio unavailable. Retry play.';paint();say('The sample audio could not load.');},{signal});
      seek.addEventListener('input',()=>{if(Number.isFinite(audio.duration))audio.currentTime=Math.min(audio.duration,Number(seek.value));paint();},{signal});seek.addEventListener('change',()=>emit('seek',{seconds:audio.currentTime}),{signal});
      function changeTrack(step){
        const resume=!audio.paused||pending;
        playRequest++;pending=false;reportedPlaying=false;audio.pause();
        trackIndex=(trackIndex+step+tracks.length)%tracks.length;
        audio.src=track().src;audio.currentTime=0;audio.load();
        $('.aw-music-info h2').textContent=track().title;
        $('.aw-music-status').textContent=track().caption;
        paint();emit('track-change');say(track().title+' selected.');
        if(resume)start();
      }
      $('.aw-audio-previous').addEventListener('click',()=>changeTrack(-1),{signal});
      $('.aw-audio-next').addEventListener('click',()=>changeTrack(1),{signal});
      signal.addEventListener('abort',()=>{disposed=true;audio.pause();audio.removeAttribute('src');audio.load();},{once:true});window.addEventListener('pagehide',()=>controller.abort(),{signal});paint();
      // Versions rearrange the existing live content; they never remount it.
      const variantCard=$('[data-app-widget]')||root;
      const variantButtons=$$('[data-aw-variant-choice]');
      let variantAnimation=null;
      const variantMotion=window.matchMedia?.('(prefers-reduced-motion:reduce)');
      function chooseVariant(value,notify=true){
        const choice=variantButtons.find(button=>button.dataset.awVariantChoice===value);
        if(!choice||signal.aborted)return;
        const changed=variantCard.dataset.awVariant!==value;
        variantCard.dataset.awVariant=value;
        variantButtons.forEach(button=>button.setAttribute('aria-pressed',String(button===choice)));
        variantAnimation?.cancel();variantAnimation=null;
        if(changed&&notify){
          if(!variantMotion?.matches&&document.documentElement.dataset.motion!=='reduce')variantAnimation=$('.aw-body')?.animate?.([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});
          variantAnimation?.finished?.catch(()=>{});
          say(choice.textContent.trim()+' version. Your current state is preserved.');
          root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:variantCard.dataset.appWidget,action:'variant-change',variant:value}}));
        }
      }
      variantButtons.forEach((button,index)=>{
        button.addEventListener('click',()=>chooseVariant(button.dataset.awVariantChoice),{signal});
        button.addEventListener('keydown',event=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
          event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?variantButtons.length-1:(index+(event.key==='ArrowRight'?1:-1)+variantButtons.length)%variantButtons.length;
          variantButtons[next].focus();chooseVariant(variantButtons[next].dataset.awVariantChoice);
        },{signal});
      });
      const variantPreferenceChanged=()=>{if(variantMotion?.matches){variantAnimation?.cancel();variantAnimation=null;}};
      variantMotion?.addEventListener?.('change',variantPreferenceChanged);
      signal.addEventListener('abort',()=>{variantAnimation?.cancel();variantMotion?.removeEventListener?.('change',variantPreferenceChanged);},{once:true});
      chooseVariant(variantCard.dataset.awVariant||variantButtons[0]?.dataset.awVariantChoice,false);
return()=>controller.abort();
    }
},

{
  "category": "apps",
  "sourceModule": "app-widgets",
  "previewHeight": 470,
  "id": "app-team",
  "title": "Team profiles",
  "size": "wide",
  "rowSpan": 1,
  "columnSpan": 2,
  "summary": "A small team roster with licensed 3D avatars and an inline profile view. Three compositions preserve the same working state.",
  "tags": [
    "app",
    "team",
    "avatars",
    "selection",
    "wide"
  ],
  "related": [
    "app-meeting",
    "master-detail",
    "app-tasks"
  ],
  "usage": "Use a roster when names and roles are more useful than an anonymous avatar stack. Choosing a person reveals their sample profile inside the same widget, and Back restores focus to the original row. The fictional people and availability are illustrative, with no real messaging or presence connection.",
  "steps": [
    "Compare People, List, Orbit using the version controls.",
    "Choose Jane, Monty, or Tara from the roster.",
    "Read their role, location, and sample availability.",
    "Use Back to team and choose another profile."
  ],
  "accessibility": [
    "Every roster row is a button whose visible name identifies the person.",
    "Decorative avatars use empty alt text because names are already present.",
    "Profile opening moves focus to Back; returning restores focus to the selected person.",
    "Version buttons expose their selected state; arrow keys, Home, and End move between versions without resetting the task."
  ],
  "performance": [
    "Three local, fixed-size avatar images are reused between list and detail.",
    "Only text, image source, and panel visibility change; there is no request or background timer.",
    "Cleanup aborts all event listeners.",
    "Versions rearrange the same nodes. A short opacity/transform transition is cancellable and respects reduced motion."
  ],
  "principles": [
    {
      "title": "People need names",
      "body": "The roster pairs each avatar with a readable name and role instead of expecting image recognition."
    },
    {
      "title": "Preserve return context",
      "body": "The compact detail view gives a direct path back and restores the person’s original focus position."
    }
  ],
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/button/",
    "https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus",
    "https://github.com/microsoft/fluentui-emoji"
  ],
  "html": "<section class=\"aw-widget aw-wide aw-team\" data-app-widget=\"app-team\" data-aw-variant=\"people\" aria-label=\"Team profiles\"><div class=\"aw-body\"><div class=\"aw-team-list\"><div class=\"aw-row aw-team-heading\"><div><span class=\"aw-kicker\">Good work, together</span><h2>Your people</h2></div><span>3 profiles</span></div><div class=\"aw-team-people\"><button type=\"button\" class=\"aw-team-person\" data-profile=\"jane\" data-tour=\"team-profile\"><span class=\"aw-team-portrait\"><img class=\"aw-avatar\" src=\"/retouch-ui/assets/playground/avatar-woman.png\" alt=\"\" width=\"256\" height=\"256\" loading=\"lazy\" decoding=\"async\"><i aria-hidden=\"true\"></i></span><span class=\"aw-team-person-info\"><strong>Jane Cooper</strong><small>Product designer</small></span><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-caret-right\"/></svg></button><button type=\"button\" class=\"aw-team-person\" data-profile=\"monty\" ><span class=\"aw-team-portrait\"><img class=\"aw-avatar\" src=\"/retouch-ui/assets/playground/avatar-man.png\" alt=\"\" width=\"256\" height=\"256\" loading=\"lazy\" decoding=\"async\"><i aria-hidden=\"true\"></i></span><span class=\"aw-team-person-info\"><strong>Monty Rodriguez</strong><small>Design engineer</small></span><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-caret-right\"/></svg></button><button type=\"button\" class=\"aw-team-person\" data-profile=\"tara\" ><span class=\"aw-team-portrait\"><img class=\"aw-avatar\" src=\"/retouch-ui/assets/playground/avatar-person.png\" alt=\"\" width=\"256\" height=\"256\" loading=\"lazy\" decoding=\"async\"><i aria-hidden=\"true\"></i></span><span class=\"aw-team-person-info\"><strong>Tara Monzo</strong><small>Research lead</small></span><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-caret-right\"/></svg></button></div><span class=\"aw-team-prompt\">Choose someone to open their profile.</span></div><div class=\"aw-team-detail\" hidden><button type=\"button\" class=\"aw-team-back\" data-tour=\"team-back\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-caret-left\"/></svg> Back to team</button><div class=\"aw-team-profile-body\"><img class=\"aw-avatar aw-team-profile-image\" src=\"/retouch-ui/assets/playground/avatar-woman.png\" alt=\"\" width=\"256\" height=\"256\" loading=\"lazy\" decoding=\"async\"><div><h2 class=\"aw-team-profile-name\">Jane Cooper</h2><p class=\"aw-team-profile-role\">Product designer</p><span class=\"aw-team-profile-location\">London · GMT</span></div></div><p class=\"aw-team-profile-availability\">Sample profile · Available this afternoon</p></div></div><div class=\"aw-variant-bar\" role=\"group\" aria-label=\"Team profiles version\"><button type=\"button\" data-aw-variant-choice=\"people\" aria-pressed=\"true\" title=\"Three face-forward profiles invite a closer look.\">People</button><button type=\"button\" data-aw-variant-choice=\"list\" aria-pressed=\"false\" title=\"An efficient directory shows role and availability together.\">List</button><button type=\"button\" data-aw-variant-choice=\"orbit\" aria-pressed=\"false\" title=\"An informal group composition makes the people the focal point.\">Orbit</button></div><span class=\"aw-live\" data-aw-live role=\"status\" aria-live=\"polite\"></span></section>",
  "variants": [
    {
      "id": "people",
      "label": "People",
      "description": "Three face-forward profiles invite a closer look."
    },
    {
      "id": "list",
      "label": "List",
      "description": "An efficient directory shows role and availability together."
    },
    {
      "id": "orbit",
      "label": "Orbit",
      "description": "An informal group composition makes the people the focal point."
    }
  ],
  css:sharedCSS+".aw-team-list{display:flex;flex-direction:column;height:100%;gap:9px}.aw-team-heading h2{font-size:20px;letter-spacing:-.6px;font-weight:550;margin-top:3px}.aw-team-heading>span{font-size:9px;color:var(--aw-muted)}.aw-team-people{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;flex:1}.aw-widget .aw-team-person{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;padding:5px 6px;border-radius:16px;background:var(--aw-soft);min-width:0}.aw-widget .aw-team-person:hover{box-shadow:inset 0 0 0 1px var(--aw-line)}.aw-team-portrait{position:relative;display:block;width:55px;height:55px;flex-shrink:0}.aw-team-person .aw-avatar{width:100%;height:100%;background:#eee1cb}.aw-team-person:nth-child(2) .aw-avatar{background:#dbeaf7}.aw-team-person:nth-child(3) .aw-avatar{background:#dcebdd}.aw-team-portrait i{position:absolute;width:9px;height:9px;border-radius:50%;right:1px;bottom:2px;background:#76a84c;border:2px solid var(--aw-bg)}.aw-team-person:nth-child(2) .aw-team-portrait i{background:#d9a151}.aw-team-person-info{display:flex;align-items:center;flex-direction:column;gap:4px;min-width:0;width:100%;text-align:center}.aw-team-person strong{font-size:11px;font-weight:550;line-height:1.3}.aw-team-person small{font-size:8px;color:var(--aw-muted);line-height:1.3}.aw-widget .aw-team-person>.aw-icon{display:none}.aw-team-prompt{font-size:9px;color:var(--aw-muted)}.aw-team-detail{height:100%;display:flex;flex-direction:column;gap:8px}.aw-widget .aw-team-back{min-height:28px;align-self:flex-start;font-size:10px;color:var(--aw-muted);gap:4px}.aw-widget .aw-team-back .aw-icon{width:13px;height:13px}.aw-team-profile-body{display:flex;align-items:center;gap:16px;flex:1}.aw-team-profile-body>.aw-avatar{width:80px;height:80px;background:#e9e0f6}.aw-widget .aw-team-profile-name{font-size:22px;font-weight:500;letter-spacing:-.7px;margin-bottom:5px}.aw-widget .aw-team-profile-role{font-size:12px;color:var(--aw-muted)}.aw-team-profile-location{display:block;font-size:10px;color:var(--aw-muted);margin-top:7px}.aw-widget .aw-team-profile-availability{font-size:10px;color:var(--aw-muted);padding-top:10px;border-top:1px solid var(--aw-line)}.aw-team[data-aw-variant=\"list\"] .aw-team-people{display:flex;flex-direction:column;gap:3px}.aw-team[data-aw-variant=\"list\"] .aw-team-person{flex-direction:row;justify-content:flex-start;gap:11px;flex:1;padding:5px 7px;background:none;border-radius:10px}.aw-team[data-aw-variant=\"list\"] .aw-team-portrait{width:35px;height:35px}.aw-team[data-aw-variant=\"list\"] .aw-team-person-info{align-items:flex-start;text-align:left;gap:2px;flex:1}.aw-team[data-aw-variant=\"list\"] .aw-team-person strong{font-size:12px}.aw-team[data-aw-variant=\"list\"] .aw-team-person small{font-size:9px}.aw-team[data-aw-variant=\"list\"] .aw-team-person>.aw-icon{display:block;width:14px;height:14px;color:var(--aw-muted)}.aw-team[data-aw-variant=\"list\"] .aw-team-prompt{display:none}.aw-team[data-aw-variant=\"orbit\"] .aw-team-people{display:flex;justify-content:center;align-items:center;gap:5px;isolation:isolate;position:relative}.aw-team[data-aw-variant=\"orbit\"] .aw-team-people:before{content:'';position:absolute;inset:14px 28px;border:1px dashed var(--aw-line);border-radius:50%;z-index:-1}.aw-team[data-aw-variant=\"orbit\"] .aw-team-person{background:none;padding:5px 0;flex:1;gap:8px;max-width:100px}.aw-team[data-aw-variant=\"orbit\"] .aw-team-person:first-child{transform:translateY(11px)}.aw-team[data-aw-variant=\"orbit\"] .aw-team-person:last-child{transform:translateY(11px)}.aw-team[data-aw-variant=\"orbit\"] .aw-team-person:nth-child(2){transform:translateY(-10px)}.aw-team[data-aw-variant=\"orbit\"] .aw-team-person:nth-child(2) .aw-team-portrait{width:78px;height:78px}.aw-team[data-aw-variant=\"orbit\"] .aw-team-person small{display:none}@container(max-width:300px){.aw-team-people{gap:5px}.aw-team-portrait{width:48px;height:48px}.aw-team-person strong{font-size:10px}.aw-team-person small{font-size:8px;display:none}.aw-team[data-aw-variant=\"list\"] .aw-team-person small{display:block}.aw-team[data-aw-variant=\"orbit\"] .aw-team-person:nth-child(2) .aw-team-portrait{width:63px;height:63px}.aw-team-profile-body>.aw-avatar{width:63px;height:63px}.aw-widget .aw-team-profile-name{font-size:19px}}" + `
.aw-team .aw-team-person { border-radius:6px; }
.aw-team .aw-team-profile-image { outline:1px solid var(--aw-line);outline-offset:3px; }
.aw-team .aw-team-profile-name { letter-spacing:-.04em; }
`,
  setup:function(context={}){
      const root=context.root||document.querySelector('#demo-root');if(!root)return()=>{};
      const $=selector=>root.querySelector(selector),$$=selector=>[...root.querySelectorAll(selector)];
      const controller=new AbortController(),signal=controller.signal;context.signal?.addEventListener('abort',()=>controller.abort(),{once:true,signal});if(context.signal?.aborted)controller.abort();
      const say=text=>context.announce?context.announce(text):($('[data-aw-live]').textContent=text),profiles={jane:{name:'Jane Cooper',role:'Product designer',location:'London · GMT',availability:'Available this afternoon'},monty:{name:'Monty Rodriguez',role:'Design engineer',location:'Lisbon · WET',availability:'In focus time until 14:00'},tara:{name:'Tara Monzo',role:'Research lead',location:'Berlin · CET',availability:'Available for a design review'}};let selected='jane';
      $$('[data-profile]').forEach(button=>button.addEventListener('click',()=>{selected=button.dataset.profile;const person=profiles[selected];$('.aw-team-profile-image').src=button.querySelector('img').getAttribute('src');$('.aw-team-profile-name').textContent=person.name;$('.aw-team-profile-role').textContent=person.role;$('.aw-team-profile-location').textContent=person.location;$('.aw-team-profile-availability').textContent='Sample profile · '+person.availability;$('.aw-team-list').hidden=true;$('.aw-team-detail').hidden=false;$('.aw-team-back').focus();say(person.name+', '+person.role+'.');root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:'app-team',action:'profile-select',profile:selected,name:person.name}}));},{signal}));
      $('.aw-team-back').addEventListener('click',()=>{$('.aw-team-list').hidden=false;$('.aw-team-detail').hidden=true;$('[data-profile="'+selected+'"]').focus();root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:'app-team',action:'profile-back',profile:selected}}));},{signal});
      // Versions rearrange the existing live content; they never remount it.
      const variantCard=$('[data-app-widget]')||root;
      const variantButtons=$$('[data-aw-variant-choice]');
      let variantAnimation=null;
      const variantMotion=window.matchMedia?.('(prefers-reduced-motion:reduce)');
      function chooseVariant(value,notify=true){
        const choice=variantButtons.find(button=>button.dataset.awVariantChoice===value);
        if(!choice||signal.aborted)return;
        const changed=variantCard.dataset.awVariant!==value;
        variantCard.dataset.awVariant=value;
        variantButtons.forEach(button=>button.setAttribute('aria-pressed',String(button===choice)));
        variantAnimation?.cancel();variantAnimation=null;
        if(changed&&notify){
          if(!variantMotion?.matches&&document.documentElement.dataset.motion!=='reduce')variantAnimation=$('.aw-body')?.animate?.([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});
          variantAnimation?.finished?.catch(()=>{});
          say(choice.textContent.trim()+' version. Your current state is preserved.');
          root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:variantCard.dataset.appWidget,action:'variant-change',variant:value}}));
        }
      }
      variantButtons.forEach((button,index)=>{
        button.addEventListener('click',()=>chooseVariant(button.dataset.awVariantChoice),{signal});
        button.addEventListener('keydown',event=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
          event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?variantButtons.length-1:(index+(event.key==='ArrowRight'?1:-1)+variantButtons.length)%variantButtons.length;
          variantButtons[next].focus();chooseVariant(variantButtons[next].dataset.awVariantChoice);
        },{signal});
      });
      const variantPreferenceChanged=()=>{if(variantMotion?.matches){variantAnimation?.cancel();variantAnimation=null;}};
      variantMotion?.addEventListener?.('change',variantPreferenceChanged);
      signal.addEventListener('abort',()=>{variantAnimation?.cancel();variantMotion?.removeEventListener?.('change',variantPreferenceChanged);},{once:true});
      chooseVariant(variantCard.dataset.awVariant||variantButtons[0]?.dataset.awVariantChoice,false);
return()=>controller.abort();
    }
},

{
  "category": "apps",
  "sourceModule": "app-widgets",
  "previewHeight": 470,
  "id": "app-charging",
  "title": "Charging control",
  "size": "square",
  "rowSpan": 1,
  "columnSpan": 1,
  "summary": "A bounded charging simulation with a working power switch and numeric progress. Three compositions preserve the same working state.",
  "tags": [
    "app",
    "charging",
    "progress",
    "switch",
    "dark"
  ],
  "related": [
    "app-connectivity",
    "app-focus",
    "async-states"
  ],
  "usage": "A device-style progress widget should connect power state, percentage, and remaining time. This card deliberately labels its behavior Charging demo: its battery increases by one point per second while enabled, then stops at 100%. It does not inspect or modify the device battery.",
  "steps": [
    "Compare Gauge, Cells, Battery using the version controls.",
    "Turn on the power switch to start the charging sample.",
    "Pause charging and confirm the percentage stays still.",
    "Resume and let it reach 100%, or restart the example to try again."
  ],
  "accessibility": [
    "The power control is a named switch with an accurate aria-checked value.",
    "The battery exposes a labeled progressbar with its current percentage.",
    "Percentage and status are visible text; only switching and completion are announced.",
    "Version buttons expose their selected state; arrow keys, Home, and End move between versions without resetting the task."
  ],
  "performance": [
    "The one-second timer runs only while charging and stops at 100%.",
    "The fill uses a short width transition, disabled under reduced motion.",
    "Cleanup and pagehide clear the timer; there is no battery API or device permission.",
    "Versions rearrange the same nodes. A short opacity/transform transition is cancellable and respects reduced motion."
  ],
  "principles": [
    {
      "title": "Progress must stop",
      "body": "A bounded state machine ends at full charge rather than leaving an endless decorative loop running."
    },
    {
      "title": "Controls explain the state",
      "body": "The switch, status, remaining seconds, and progress fill all derive from enabled and level values."
    }
  ],
  "sources": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/switch/",
    "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/progressbar_role",
    "https://phosphoricons.com/"
  ],
  "html": "<section class=\"aw-widget aw-square aw-charging aw-ink\" data-app-widget=\"app-charging\" data-aw-variant=\"gauge\" aria-label=\"Charging control\"><div class=\"aw-body\"><div class=\"aw-row aw-charge-heading\"><span><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-lightning\"/></svg><span>Power station</span></span><button type=\"button\" class=\"aw-charge-switch\" role=\"switch\" aria-checked=\"false\" aria-label=\"Sample charging power\" data-tour=\"charging-toggle\"><span></span></button></div><div class=\"aw-charge-value\"><strong>68<span>%</span></strong><span class=\"aw-charge-status\">Power off</span></div><div class=\"aw-charge-battery\" role=\"progressbar\" aria-label=\"Sample battery charge\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"68\"><svg class=\"aw-gauge-svg\" viewBox=\"0 0 160 104\" aria-hidden=\"true\"><path class=\"aw-gauge-track\" d=\"M20 82A60 60 0 1 1 140 82\"/><path class=\"aw-gauge-value\" d=\"M20 82A60 60 0 1 1 140 82\" pathLength=\"100\"/></svg><div class=\"aw-charge-cells\" aria-hidden=\"true\"><i data-charge-cell=\"10\"></i><i data-charge-cell=\"20\"></i><i data-charge-cell=\"30\"></i><i data-charge-cell=\"40\"></i><i data-charge-cell=\"50\"></i><i data-charge-cell=\"60\"></i><i data-charge-cell=\"70\"></i><i data-charge-cell=\"80\"></i><i data-charge-cell=\"90\"></i><i data-charge-cell=\"100\"></i></div><span class=\"aw-charge-fill\"><i></i></span><span class=\"aw-charge-bolt\"><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-lightning\"/></svg></span></div><div class=\"aw-charge-scale\"><span>0</span><span>Sample battery</span><span>100</span></div></div><div class=\"aw-variant-bar\" role=\"group\" aria-label=\"Charging control version\"><button type=\"button\" data-aw-variant-choice=\"gauge\" aria-pressed=\"true\" title=\"A calibrated arc makes current charge easy to scan.\">Gauge</button><button type=\"button\" data-aw-variant-choice=\"cells\" aria-pressed=\"false\" title=\"Ten charge cells show a bounded charging simulation.\">Cells</button><button type=\"button\" data-aw-variant-choice=\"battery\" aria-pressed=\"false\" title=\"A large battery vessel pairs amount with remaining time.\">Battery</button></div><span class=\"aw-live\" data-aw-live role=\"status\" aria-live=\"polite\"></span></section>",
  "variants": [
    {
      "id": "gauge",
      "label": "Gauge",
      "description": "A calibrated arc makes current charge easy to scan."
    },
    {
      "id": "cells",
      "label": "Cells",
      "description": "Ten charge cells show a bounded charging simulation."
    },
    {
      "id": "battery",
      "label": "Battery",
      "description": "A large battery vessel pairs amount with remaining time."
    }
  ],
  css:sharedCSS+".aw-charging{--aw-accent:#d6f65b;--aw-charge-value:68}.aw-charge-heading>span{display:flex;align-items:center;gap:7px;font-size:12px}.aw-widget .aw-charge-heading .aw-icon{width:19px;height:19px;color:#d6f65b}.aw-widget .aw-charge-switch{width:39px;height:25px;background:var(--aw-soft);border:1px solid var(--aw-line);border-radius:30px;position:relative;flex-shrink:0}.aw-charge-switch>span{position:absolute;width:17px;height:17px;border-radius:50%;background:var(--aw-muted);left:3px;top:3px;transition:transform .2s,background .2s}.aw-widget .aw-charge-switch[aria-checked=\"true\"]{background:#d6f65b;border-color:transparent}.aw-charge-switch[aria-checked=\"true\"]>span{background:#27320d;transform:translateX(14px)}.aw-charge-value{display:flex;flex-direction:column;align-items:center;gap:4px;position:absolute;top:46%;left:0;right:0;z-index:1;pointer-events:none}.aw-charge-value>strong{font-size:42px;letter-spacing:-1.8px;line-height:1;font-weight:500;font-variant-numeric:tabular-nums}.aw-charge-value>strong span{font-size:19px;letter-spacing:-.5px}.aw-charge-status{font-size:10px;color:var(--aw-muted)}.aw-charge-battery{display:flex;align-items:center;justify-content:center;position:relative;flex:1;min-height:0}.aw-gauge-svg{width:100%;height:100%;max-width:190px;max-height:130px;overflow:visible}.aw-gauge-svg path{fill:none;stroke-width:5;stroke-linecap:round}.aw-gauge-track{stroke:var(--aw-line)}.aw-gauge-value{stroke:#d6f65b;stroke-dasharray:var(--aw-charge-value) 100;transition:stroke-dasharray .35s}.aw-charge-fill,.aw-charge-bolt,.aw-charge-cells{display:none}.aw-charge-scale{display:flex;justify-content:space-between;font-size:8px;color:var(--aw-muted)}.aw-charging[data-aw-variant=\"cells\"] .aw-charge-value,.aw-charging[data-aw-variant=\"battery\"] .aw-charge-value{position:static;pointer-events:auto;flex-direction:row;align-items:baseline;justify-content:space-between;margin-top:5px}.aw-charging[data-aw-variant=\"cells\"] .aw-charge-value>strong,.aw-charging[data-aw-variant=\"battery\"] .aw-charge-value>strong{font-size:52px}.aw-charging:not([data-aw-variant=\"gauge\"]) .aw-gauge-svg{display:none}.aw-charging[data-aw-variant=\"cells\"] .aw-charge-cells{display:flex;align-items:stretch;width:100%;height:48px;gap:5px}.aw-charge-cells i{flex:1;background:var(--aw-soft);border-radius:6px}.aw-charge-cells i[data-filled=\"true\"]{background:#d6f65b;box-shadow:0 1px 5px #d6f65b10}.aw-charging[data-aw-variant=\"battery\"] .aw-charge-battery{flex:none;height:65px;border:1px solid var(--aw-line);border-radius:16px;background:var(--aw-soft);padding:6px;display:block;margin:auto 0 0;overflow:hidden}.aw-charging[data-aw-variant=\"battery\"] .aw-charge-fill{display:flex;justify-content:flex-end;align-items:center;width:68%;height:100%;border-radius:10px;background:#d6f65b;transition:width .35s ease;padding-right:12px}.aw-charge-fill i{width:3px;height:17px;border-radius:2px;background:#718922}.aw-charging[data-aw-variant=\"battery\"] .aw-charge-bolt{position:absolute;display:grid;place-items:center;inset:0;color:#52681c}.aw-widget .aw-charge-bolt .aw-icon{width:26px;height:26px}" + `
.aw-charging .aw-charge-value { font-variant-numeric:tabular-nums;letter-spacing:-.08em; }
.aw-charging .aw-charge-cells { gap:4px; }
.aw-charging .aw-charge-status { letter-spacing:.08em; }
`,
  setup:function(context={}){
      const root=context.root||document.querySelector('#demo-root');if(!root)return()=>{};
      const $=selector=>root.querySelector(selector),$$=selector=>[...root.querySelectorAll(selector)];
      const controller=new AbortController(),signal=controller.signal;context.signal?.addEventListener('abort',()=>controller.abort(),{once:true,signal});if(context.signal?.aborted)controller.abort();
      const say=text=>context.announce?context.announce(text):($('[data-aw-live]').textContent=text);let level=68,enabled=false,timer=null;
      function paint(){$('.aw-charge-switch').setAttribute('aria-checked',String(enabled));$('.aw-charge-value>strong').innerHTML=level+'<span>%</span>';$('.aw-charge-status').textContent=level===100?'Fully charged':enabled?(100-level)+'s left':'Power off';$('.aw-charge-fill').style.width=level+'%';$('.aw-charge-battery').setAttribute('aria-valuenow',String(level));($('[data-app-widget]')||root).style.setProperty('--aw-charge-value',String(level));$$('[data-charge-cell]').forEach(cell=>cell.dataset.filled=String(Number(cell.dataset.chargeCell)<=level));}
      function tick(){level=Math.min(100,level+1);paint();if(level===100){clearInterval(timer);timer=null;say('Sample battery fully charged.');root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:'app-charging',action:'charge-complete',level}}));}}
      $('.aw-charge-switch').addEventListener('click',()=>{enabled=!enabled;clearInterval(timer);timer=null;if(enabled&&level<100)timer=setInterval(tick,1000);paint();say(enabled?'Sample charging power on.':'Sample charging paused.');root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:'app-charging',action:'charge-toggle',charging:enabled,level}}));},{signal});
      signal.addEventListener('abort',()=>clearInterval(timer),{once:true});window.addEventListener('pagehide',()=>controller.abort(),{signal});paint();
      // Versions rearrange the existing live content; they never remount it.
      const variantCard=$('[data-app-widget]')||root;
      const variantButtons=$$('[data-aw-variant-choice]');
      let variantAnimation=null;
      const variantMotion=window.matchMedia?.('(prefers-reduced-motion:reduce)');
      function chooseVariant(value,notify=true){
        const choice=variantButtons.find(button=>button.dataset.awVariantChoice===value);
        if(!choice||signal.aborted)return;
        const changed=variantCard.dataset.awVariant!==value;
        variantCard.dataset.awVariant=value;
        variantButtons.forEach(button=>button.setAttribute('aria-pressed',String(button===choice)));
        variantAnimation?.cancel();variantAnimation=null;
        if(changed&&notify){
          if(!variantMotion?.matches&&document.documentElement.dataset.motion!=='reduce')variantAnimation=$('.aw-body')?.animate?.([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});
          variantAnimation?.finished?.catch(()=>{});
          say(choice.textContent.trim()+' version. Your current state is preserved.');
          root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:variantCard.dataset.appWidget,action:'variant-change',variant:value}}));
        }
      }
      variantButtons.forEach((button,index)=>{
        button.addEventListener('click',()=>chooseVariant(button.dataset.awVariantChoice),{signal});
        button.addEventListener('keydown',event=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
          event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?variantButtons.length-1:(index+(event.key==='ArrowRight'?1:-1)+variantButtons.length)%variantButtons.length;
          variantButtons[next].focus();chooseVariant(variantButtons[next].dataset.awVariantChoice);
        },{signal});
      });
      const variantPreferenceChanged=()=>{if(variantMotion?.matches){variantAnimation?.cancel();variantAnimation=null;}};
      variantMotion?.addEventListener?.('change',variantPreferenceChanged);
      signal.addEventListener('abort',()=>{variantAnimation?.cancel();variantMotion?.removeEventListener?.('change',variantPreferenceChanged);},{once:true});
      chooseVariant(variantCard.dataset.awVariant||variantButtons[0]?.dataset.awVariantChoice,false);
return()=>controller.abort();
    }
},

{
  "category": "apps",
  "sourceModule": "app-widgets",
  "previewHeight": 470,
  "id": "app-notes",
  "title": "Quick note",
  "size": "square",
  "rowSpan": 1,
  "columnSpan": 1,
  "summary": "A small editable note with explicit local saving and a recoverable storage error. Three compositions preserve the same working state.",
  "tags": [
    "app",
    "note",
    "textarea",
    "local storage",
    "bento"
  ],
  "related": [
    "app-tasks",
    "app-focus",
    "autosave-draft"
  ],
  "usage": "A quick note needs an obvious editable area, a clear saved state, and honest failure behavior. This widget saves up to 140 characters in this browser only after Save is selected. It restores the saved note on remount and preserves unsaved text if storage is blocked or full.",
  "steps": [
    "Compare Paper, Journal, Index using the version controls.",
    "Edit the note in the text area.",
    "Choose Save and observe the Saved locally status.",
    "Reload the page to restore the saved note; it remains local to this browser."
  ],
  "accessibility": [
    "The text area has a complete accessible label and a native maxlength constraint.",
    "Save is a labeled native button; the status announces successful saving or a recoverable failure.",
    "The current text remains available after storage errors, with Save still enabled for retry.",
    "Version buttons expose their selected state; arrow keys, Home, and End move between versions without resetting the task."
  ],
  "performance": [
    "Storage is read once during setup and written only on an explicit save.",
    "The note is plain text with a 140-character limit, not HTML.",
    "There are no timers, network requests, or automatic repeated writes.",
    "Versions rearrange the same nodes. A short opacity/transform transition is cancellable and respects reduced motion."
  ],
  "principles": [
    {
      "title": "Saved is a real state",
      "body": "The success label appears only after localStorage accepts the write."
    },
    {
      "title": "Preserve the work",
      "body": "A blocked browser store changes feedback, not the input value, so recovery never requires retyping."
    }
  ],
  "sources": [
    "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage",
    "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea",
    "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html"
  ],
  "html": "<section class=\"aw-widget aw-square aw-notes\" data-app-widget=\"app-notes\" data-aw-variant=\"paper\" aria-label=\"Quick note\"><div class=\"aw-body\"><div class=\"aw-row aw-note-heading\"><h2><svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-note-pencil\"/></svg><span>Quick note</span></h2><span class=\"aw-note-count\">0/140</span></div><div class=\"aw-note-date\" aria-hidden=\"true\"><span class=\"aw-note-date-month\">December</span><strong class=\"aw-note-date-day\">14</strong></div><div class=\"aw-note-index\" aria-hidden=\"true\"><span>FIELD NOTES</span><strong>01</strong><i></i></div><textarea class=\"aw-note-input\" aria-label=\"Quick note, up to 140 characters\" maxlength=\"140\" placeholder=\"One thing to remember…\" spellcheck=\"true\" data-tour=\"note-input\"></textarea><div class=\"aw-row aw-note-bottom\"><span class=\"aw-note-status\">Local only</span><button type=\"button\" class=\"aw-note-save\" data-tour=\"note-save\">Save <svg class=\"aw-icon\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><use href=\"/retouch-ui/assets/playground/phosphor-regular.svg#ph-check\"/></svg></button></div></div><div class=\"aw-variant-bar\" role=\"group\" aria-label=\"Quick note version\"><button type=\"button\" data-aw-variant-choice=\"paper\" aria-pressed=\"true\" title=\"A ruled page turns a quick thought into a tangible note.\">Paper</button><button type=\"button\" data-aw-variant-choice=\"journal\" aria-pressed=\"false\" title=\"A calendar stamp and editorial text frame a daily entry.\">Journal</button><button type=\"button\" data-aw-variant-choice=\"index\" aria-pressed=\"false\" title=\"A numbered index card makes one small idea feel collected.\">Index</button></div><span class=\"aw-live\" data-aw-live role=\"status\" aria-live=\"polite\"></span></section>",
  "variants": [
    {
      "id": "paper",
      "label": "Paper",
      "description": "A ruled page turns a quick thought into a tangible note."
    },
    {
      "id": "journal",
      "label": "Journal",
      "description": "A calendar stamp and editorial text frame a daily entry."
    },
    {
      "id": "index",
      "label": "Index",
      "description": "A numbered index card makes one small idea feel collected."
    }
  ],
  css:sharedCSS+".aw-notes{--aw-bg:#fdfbf4;--aw-line:#eae6d9;--aw-soft:#f0eddf;--aw-ink:#38382e;--aw-muted:#7c7b6e;--aw-accent:#807031}.aw-note-heading h2{display:flex;align-items:center;gap:7px;font-size:12px;font-weight:550}.aw-widget .aw-note-heading .aw-icon{width:17px;height:17px;color:var(--aw-muted)}.aw-note-count{font-size:9px;color:var(--aw-muted);font-variant-numeric:tabular-nums;white-space:nowrap}.aw-widget .aw-note-input{display:block;width:100%;flex:1;min-height:55px;padding:4px 0 0;border:0;border-radius:0;resize:none;background:repeating-linear-gradient(transparent 0,transparent 28px,var(--aw-line) 29px,transparent 30px);background-position:0 2px;color:var(--aw-ink);font-size:17px;font-weight:400;line-height:30px;letter-spacing:-.25px;outline-offset:2px;box-shadow:none}.aw-widget .aw-note-input::placeholder{color:var(--aw-muted);opacity:1}.aw-note-bottom{gap:8px!important}.aw-note-status{font-size:9px;color:var(--aw-muted)}.aw-widget .aw-note-save{min-height:31px;padding:5px 12px;border-radius:18px;background:var(--aw-soft);color:var(--aw-ink);font-size:10px;flex-shrink:0}.aw-widget .aw-note-save .aw-icon{width:14px;height:14px}.aw-note-date,.aw-note-index{display:none}.aw-notes[data-aw-variant=\"paper\"] .aw-body:after{content:'';position:absolute;top:-4px;right:0;width:15px;height:15px;border-radius:0 0 0 5px;background:linear-gradient(225deg,var(--aw-bg) 49%,var(--aw-line) 50%,var(--aw-soft) 100%);transform:translateY(-4px);pointer-events:none}.aw-notes[data-aw-variant=\"journal\"] .aw-note-heading{padding-left:58px;min-height:45px}.aw-notes[data-aw-variant=\"journal\"] .aw-note-heading h2{font-size:12px}.aw-notes[data-aw-variant=\"journal\"] .aw-note-heading h2 .aw-icon{display:none}.aw-notes[data-aw-variant=\"journal\"] .aw-note-date{display:flex;flex-direction:column;align-items:center;justify-content:center;position:absolute;top:0;left:0;width:44px;height:48px;border-radius:10px;background:#fff;box-shadow:0 3px 0 var(--aw-line);overflow:hidden}.aw-note-date-month{width:100%;padding:4px 2px;background:#dd7463;color:#fff;text-align:center;font-size:7px;line-height:1.1}.aw-note-date-day{display:block;font-size:25px;line-height:1.1;letter-spacing:-1px;padding-top:2px;color:#302b29}.aw-notes[data-aw-variant=\"journal\"] .aw-note-input{background:none;font-size:20px;line-height:1.55;padding-top:8px;letter-spacing:-.6px}.aw-notes[data-aw-variant=\"index\"] .aw-note-index{display:flex;align-items:center;gap:9px;order:-1;padding-bottom:8px;border-bottom:1px solid var(--aw-line)}.aw-note-index>span{font-size:8px;letter-spacing:.1em}.aw-note-index>strong{font-size:25px;letter-spacing:-1px;margin-left:auto;line-height:1}.aw-note-index>i{display:block;width:8px;height:8px;border-radius:50%;background:#bbb39b}.aw-notes[data-aw-variant=\"index\"] .aw-note-heading{display:none}.aw-notes[data-aw-variant=\"index\"] .aw-note-input{font-family:Georgia,serif;font-size:21px;line-height:1.45;background:none;padding:8px 5px 0;border-left:2px solid #c6ba93}.aw-notes[data-aw-variant=\"index\"] .aw-note-bottom{border-top:1px solid var(--aw-line);padding-top:9px}[data-theme=\"dark\"] .aw-notes{--aw-bg:#2a2a26;--aw-ink:#eeeee3;--aw-muted:#b9b8a8;--aw-line:#ffffff11;--aw-soft:#ffffff09;--aw-accent:#c9bb7a}" + `
.aw-notes .aw-note-heading { border-block-end:1px solid var(--aw-line);padding-block-end:6px; }
.aw-notes .aw-note-input { font-family:Georgia,serif; }
.aw-notes .aw-note-date-day { font-variant-numeric:tabular-nums; }
`,
  setup:function(context={}){
      const root=context.root||document.querySelector('#demo-root');if(!root)return()=>{};
      const $=selector=>root.querySelector(selector),$$=selector=>[...root.querySelectorAll(selector)];
      const controller=new AbortController(),signal=controller.signal;context.signal?.addEventListener('abort',()=>controller.abort(),{once:true,signal});if(context.signal?.aborted)controller.abort();
      const say=text=>context.announce?context.announce(text):($('[data-aw-live]').textContent=text),input=$('.aw-note-input'),button=$('.aw-note-save'),key='retouch.app.notes.v1';let saved=null;
      try{saved=localStorage.getItem(key);}catch{}
      input.value=typeof saved==='string'?saved.slice(0,140):'Make room for the good ideas.';
      const noteDate=new Date();$('.aw-note-date-day').textContent=noteDate.getDate();$('.aw-note-date-month').textContent=new Intl.DateTimeFormat('en-US',{month:'short'}).format(noteDate);
      function count(){$('.aw-note-count').textContent=input.value.length+'/140';}
      count();$('.aw-note-status').textContent=saved===null?'Local only':'Saved locally';button.disabled=saved!==null&&input.value===saved;
      input.addEventListener('input',()=>{count();button.disabled=input.value===saved;$('.aw-note-status').textContent=input.value===saved?'Saved locally':'Unsaved changes';},{signal});
      button.addEventListener('click',()=>{let success=false;try{localStorage.setItem(key,input.value);saved=input.value;success=true;button.disabled=true;$('.aw-note-status').textContent='Saved locally';say('Note saved in this browser.');}catch{$('.aw-note-status').textContent='Could not save';button.disabled=false;say('This browser could not save the note. Your text is still here; you can try Save again.');}root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:'app-notes',action:'note-save',characters:input.value.length,success}}));},{signal});
      // Versions rearrange the existing live content; they never remount it.
      const variantCard=$('[data-app-widget]')||root;
      const variantButtons=$$('[data-aw-variant-choice]');
      let variantAnimation=null;
      const variantMotion=window.matchMedia?.('(prefers-reduced-motion:reduce)');
      function chooseVariant(value,notify=true){
        const choice=variantButtons.find(button=>button.dataset.awVariantChoice===value);
        if(!choice||signal.aborted)return;
        const changed=variantCard.dataset.awVariant!==value;
        variantCard.dataset.awVariant=value;
        variantButtons.forEach(button=>button.setAttribute('aria-pressed',String(button===choice)));
        variantAnimation?.cancel();variantAnimation=null;
        if(changed&&notify){
          if(!variantMotion?.matches&&document.documentElement.dataset.motion!=='reduce')variantAnimation=$('.aw-body')?.animate?.([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});
          variantAnimation?.finished?.catch(()=>{});
          say(choice.textContent.trim()+' version. Your current state is preserved.');
          root.dispatchEvent(new CustomEvent('retouch:widget-action',{bubbles:true,detail:{id:variantCard.dataset.appWidget,action:'variant-change',variant:value}}));
        }
      }
      variantButtons.forEach((button,index)=>{
        button.addEventListener('click',()=>chooseVariant(button.dataset.awVariantChoice),{signal});
        button.addEventListener('keydown',event=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
          event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?variantButtons.length-1:(index+(event.key==='ArrowRight'?1:-1)+variantButtons.length)%variantButtons.length;
          variantButtons[next].focus();chooseVariant(variantButtons[next].dataset.awVariantChoice);
        },{signal});
      });
      const variantPreferenceChanged=()=>{if(variantMotion?.matches){variantAnimation?.cancel();variantAnimation=null;}};
      variantMotion?.addEventListener?.('change',variantPreferenceChanged);
      signal.addEventListener('abort',()=>{variantAnimation?.cancel();variantMotion?.removeEventListener?.('change',variantPreferenceChanged);},{once:true});
      chooseVariant(variantCard.dataset.awVariant||variantButtons[0]?.dataset.awVariantChoice,false);
return()=>controller.abort();
    }
}
];
