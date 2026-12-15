// Authored visual comparisons. These are read-only specimens, not functional app controls.
const decode=s=>{const [title,detail,items,action,mode]=s.split('|');return {title,detail,items:items.split(';').map(x=>x.trim()).filter(Boolean),action,mode};};
export const visualCases=Object.fromEntries([
  [
    "fundamentals-1",
    "A commuter needs a platform number and time, not the station's story.",
    "screen",
    [
      "Station since 1896|History of North Station|Restored in 2018;Designed by local architects|Read history|dense",
      "Platform 4|08:42 · Airport express|On time;Boarding in 3 minutes|Directions to platform|hero",
      "Weekend offers|Save 20%|Café;Gift shop|Browse offers|hero",
      "Your account|Travel preferences|Payment methods;Notifications|Settings|list"
    ]
  ],
  [
    "fundamentals-4",
    "Find the control that immediately changes playback.",
    "player",
    [
      "Album notes|Night train|Produced by Studio North;Track credits|Read credits|dense",
      "Night train|Share this song|Copy link;Send to a friend|Share|list",
      "Appearance|Night train|Light;Dark;System|Change theme|list",
      "Night train|01:24 / 3:42|Now playing|Ⅱ Pause|hero"
    ]
  ],
  [
    "fundamentals-7",
    "An empty result needs a useful next step.",
    "screen",
    [
      "No rooms for 12–14 May|Try a nearby date|15–17 May;18–20 May|Change dates|hero",
      "| | | |blank",
      "Something went wrong|Error 04| | |error",
      "Finding rooms…|Please wait| | |loading"
    ]
  ],
  [
    "fundamentals-8",
    "Can someone understand the language control without guessing an icon?",
    "list",
    [
      "◉ ◇ ☰| |⚑;◈| |dense",
      "Language|Choose|English;Indonesia;Español|OK|tiny",
      "L A N G U A G E|✦ Select ✦|EN;ID;ES|✦|caps",
      "Choose your language| |English;Bahasa Indonesia;Español|Continue|list"
    ]
  ],
  [
    "fundamentals-10",
    "The room number must be readable at a glance.",
    "screen",
    [
      "Course portal|Menu|Home;History;Resources|Browse|list",
      "✦ ▦ ◇|Room information|◇;◉;▥| |dense",
      "Room B204|Design foundations · 10:00|Building B;Second floor|View map|hero",
      "UNIVERSITY|Department of Design|Class details;Schedule history|Room B204|logo"
    ]
  ],
  [
    "hierarchy-2",
    "A line should be easy to follow without losing your place.",
    "paragraph",
    [
      "A quieter workspace|Good design creates a clear relationship between a task and the information needed to complete it. Limit the line length so the eye can return naturally to the next line.| | |measure",
      "A quieter workspace|Good design creates a clear relationship between a task and the information needed to complete it. Limit the line length so the eye can return naturally to the next line.| | |wide",
      "A QUIETER WORKSPACE|GOOD DESIGN CREATES A CLEAR RELATIONSHIP BETWEEN A TASK AND THE INFORMATION NEEDED TO COMPLETE IT. LIMIT THE LINE LENGTH SO THE EYE CAN RETURN NATURALLY TO THE NEXT LINE.| | |caps",
      "A quieter workspace|Good design creates a clear relationship between a task and the information needed to complete it. Limit the line length so the eye can return naturally to the next line.| | |tiny"
    ]
  ],
  [
    "hierarchy-3",
    "Make the confirmed outcome unmistakable.",
    "receipt",
    [
      "Overview|Your account|Home;Orders;Settings|Payment $24.00|dense",
      "Copyright 2026|Terms and conditions|Payment $24.00;Thank you| |logo",
      "Payment successful|$24.00|Receipt #042;Paid today|View receipt|success",
      "✧ ✦ ✧|Thank you|Payment $24.00| |hero"
    ]
  ],
  [
    "hierarchy-4",
    "Labels and values should have predictable typographic roles.",
    "details",
    [
      "Booking| |DATE > 12 May;Time > 9:00;ROOM > B204| |random",
      "12 May|9:00|B204;Ada| |dense",
      "BOOKING| |DATE > 12 MAY;TIME > 9:00;ROOM > B204| |caps",
      "Booking details| |Date > 12 May;Time > 9:00;Room > B204| |details"
    ]
  ],
  [
    "hierarchy-7",
    "Align digits to make magnitudes easier to compare.",
    "details",
    [
      "Expenses| |Coffee > $4.50;Lunch > $12.00;Hotel > $142.80| |random",
      "Expenses| |Coffee > $4.50;Lunch > $12.00;Hotel > $142.80| |numeric",
      "Expenses| |Coffee > $4.50;Lunch > $12.00;Hotel > $142.80| |center",
      "Expenses| |Coffee > $4.50;Lunch > $12.00;Hotel > $142.80| |rotated"
    ]
  ],
  [
    "hierarchy-8",
    "Cancellation is a status, not decoration.",
    "screen",
    [
      "Route 06|Cancelled · 09:20|Central → North| |faint",
      "Route 06|✧ Cancelled ✧|Central → North| |caps",
      "Route cancelled|09:20 · Central → North|Find an alternative departure|View alternatives|warning",
      "Route 06|Central → North| |More details|dense"
    ]
  ],
  [
    "layout-2",
    "Pair the warning color with readable text.",
    "screen",
    [
      "Weather|17° · North|Rain;Wind;Storm|Forecast|rainbow",
      "Storm warning|Severe wind until 18:00|Avoid exposed areas|Read guidance|warning",
      "Weather|17°|⚠| |faint",
      "Weather|17° · Rain|Wind;Humidity|Forecast|list"
    ]
  ],
  [
    "layout-3",
    "Compare availability at consistent positions.",
    "slots",
    [
      "Monday & Tuesday|Available times|Mon > 9:00;Tue > 10:30;Mon > 11:00;Tue > 14:00| |random",
      "Schedule| |Tuesday > 10:30;Monday > 11:00;Tuesday > 14:00;Monday > 9:00| |list",
      "Monday|9:00|‹;›|Next day|hero",
      "Available times|Monday · Tuesday|Mon > 09:00;Tue > 09:00;Mon > 11:00;Tue > 11:00|Select a time|grid"
    ]
  ],
  [
    "layout-5",
    "Shared columns maintain their alignment across rows.",
    "details",
    [
      "Inventory| |Notebook > 14;Pen > 120;Desk lamp > 5| |numeric",
      "Inventory| |Notebook > 14;Pen > 120;Desk lamp > 5| |random",
      "Inventory| |Notebook > 14;Pen > 120;Desk lamp > 5| |center",
      "Inventory| |Notebook > 14;Pen > 120;Desk lamp > 5| |rotated"
    ]
  ],
  [
    "layout-8",
    "On a small screen, preserve access to important metrics.",
    "metrics",
    [
      "Overview|This month|Revenue > $4,280;Orders > 128;Returns > 3| |tiny",
      "Overview|This month|Revenue > $4,280;Orders > 128;Returns > 3| |clipped",
      "Overview|This month|Revenue > $4,280;Orders > 128;Returns > 3| |dense",
      "Overview|This month|Revenue > $4,280;Orders > 128;Returns > 3| |metrics"
    ]
  ],
  [
    "layout-9",
    "A filter should remain identifiable without relying on color alone.",
    "filters",
    [
      "Orders|Filter by status|All;Paid ✓;Pending;Refunded|Apply|selected",
      "Orders|Filter by status|All;Paid;Pending;Refunded|Apply|color-only",
      "Orders|Filter by status|All;Paid;Pending;Refunded|Apply|list",
      "Orders|Filter by status|All;Paid;Pending;Refunded|Apply|random"
    ]
  ],
  [
    "components-1",
    "The irreversible action must name the item and consequence.",
    "dialog",
    [
      "Files|Quarterly report.pdf|File removed| |error",
      "Refreshing…| | | |loading",
      "Delete Quarterly report.pdf?|This cannot be undone.|Cancel|Delete file|danger",
      "Done!| | | |success"
    ]
  ],
  [
    "components-2",
    "Use a control that visibly represents an on/off preference.",
    "settings",
    [
      "Notifications|Updates from your projects|Email updates > On| |switch",
      "Notifications|Choose one|Email;Weekly;Never;Blue| |radio",
      "Notifications|Type your preference|Email updates > Enter text| |form",
      "Notifications| |Email updates > 50%| |progress"
    ]
  ],
  [
    "components-3",
    "No matches should preserve the search and offer recovery.",
    "search",
    [
      "|Search: winter coat| | |blank",
      "Searching…|winter coat| | |loading",
      "Error E-20|winter coat| | |error",
      "No matches|winter coat · Size M · Blue|Try removing filters|Clear filters|screen"
    ]
  ],
  [
    "components-4",
    "The final action should say exactly what it does.",
    "receipt",
    [
      "Order summary|Total $24.00|Subtotal > $22.00;Shipping > $2.00|Go|details",
      "Order summary|Total $24.00|Subtotal > $22.00;Shipping > $2.00|Pay $24.00|details",
      "Order summary|Total $24.00|Subtotal > $22.00;Shipping > $2.00|Continue maybe|details",
      "Order summary|Total $24.00|Subtotal > $22.00;Shipping > $2.00|Next thing|details"
    ]
  ],
  [
    "components-5",
    "Keep the user's input and locate the fix near the invalid field.",
    "form",
    [
      "Create account|Email address|Email > alex@;Password > ••••••;Footer: Invalid input|Continue|form",
      "Create account|Email address|Email > alex@;Password > ••••••|Continue|form",
      "Create account|Email address|Email > alex@;Enter a complete email address;Password > ••••••|Continue|form-error",
      "Create account|Email address|Email > ;Password > ••••••|Continue|form"
    ]
  ],
  [
    "components-8",
    "A reversible action benefits from an immediate undo.",
    "toast",
    [
      "Archive conversation?|Review all details|Step 1 of 5;Step 2;Step 3|Continue|dialog",
      "Inbox|All conversations|Weekly update;Design review;Archived conversation|Undo|toast",
      "Inbox|All conversations|Weekly update;Design review| |list",
      "Inbox|All conversations|Network alert|Dismiss|warning"
    ]
  ],
  [
    "components-9",
    "A file uploader needs recoverable states, not only a happy path.",
    "upload",
    [
      "Upload complete|portrait.png|100%|Done|success",
      "Upload file|Drop a file|Choose photo|Choose file|list",
      "Upload paused|portrait.png · 65%|Connection interrupted;Your file is retained|Retry · Cancel|progress",
      "Uploading…|portrait.png| | |loading"
    ]
  ],
  [
    "components-10",
    "Show the path from parent to the current page.",
    "navigation",
    [
      "Project files|Home › Projects › Studio|Design assets;Review notes| |nav",
      "Project files|Storage|50%| |progress",
      "Project files|Path|Enter a value| |form",
      "Project files|Owner|AM| |hero"
    ]
  ],
  [
    "accessibility-4",
    "The field needs a persistent name that survives typing.",
    "form",
    [
      "Sign in| | > alex@example.com|Continue|form",
      "Sign in| |✉ > alex@example.com|Continue|form",
      "Sign in|✧ ✧ ✧| > alex@example.com|Continue|form",
      "Sign in| |Email address > alex@example.com|Continue|form"
    ]
  ],
  [
    "accessibility-8",
    "The values and labels must survive monochrome display.",
    "chart",
    [
      "Weekly sales| | > 18; > 12; > 8| |rainbow",
      "Weekly sales| | > 18; > 12; > 8| |chart",
      "Weekly sales| |Mon;Tue;Wed| |chart",
      "Weekly sales| |Mon > 18;Tue > 12;Wed > 8|View data|chart"
    ]
  ],
  [
    "accessibility-9",
    "Large text should wrap rather than lose meaning.",
    "paragraph",
    [
      "Your appointment|Please arrive 15 minutes before your 10:00 appointment and bring your ID.| |Confirm|clipped",
      "Your appointment|Please arrive 15 minutes before your 10:00 appointment and bring your ID.| |Confirm|large-text",
      " |Please arrive 15 minutes before your 10:00 appointment and bring your ID.| |Confirm|large-text",
      "Your appointment|Please arrive 15 minutes before your 10:00 appointment and bring your ID.| |Confirm|tiny"
    ]
  ],
  [
    "accessibility-10",
    "Communicate both the problem and how to fix it.",
    "form",
    [
      "Payment|Card details|Card number > 4111 11|Pay|form-error",
      "Payment|Card details|Card number > 4111 11;⚡|Pay|form",
      "Payment|Card details|Card number > 4111 11;Enter all 16 digits|Pay|form-error",
      "Payment|Card details|Card number > 4111 11;⚠|Pay|form"
    ]
  ],
  [
    "flows-2",
    "Show the full cost before the commitment.",
    "receipt",
    [
      "Review order|Total $24.00|Item > $20.00;Shipping > $4.00|Pay $24.00|details",
      "Payment complete|Total $24.00|Item > $20.00;Shipping > $4.00|Done|success",
      "Review order|Total $20.00|Item > $20.00|Pay|details",
      "Free delivery*|Offer|Conditions apply|Shop now|hero"
    ]
  ],
  [
    "flows-3",
    "Protect the draft when a request fails.",
    "screen",
    [
      "New note| | | |blank",
      "Saved ✓|Meeting notes|No connection|Done|success",
      "Not synced|Meeting notes|Draft saved on this device;You're offline|Retry sync|warning",
      "App closed| | | |blank"
    ]
  ],
  [
    "flows-4",
    "Returning from detail should preserve the work already done.",
    "search",
    [
      "Search|Search products|All items;No filters| |list",
      "Search: desk lamp|Price $30–60 · In stock|Arc lamp;Studio lamp|Edit filters|screen",
      "Saved items|Nothing saved| | |blank",
      "Sign in|Your session ended| |Log in|screen"
    ]
  ]
].map(([id,hint,kind,versions])=>[id,{hint,kind,versions:versions.map(decode)}]));
export function renderVisualCase(id,value,escape){
 const entry=visualCases[id];if(!entry)return '';
 const model=entry.versions[value];
 if(!model)return '<div class="academy-specimen academy-placeholder"><p>Choose a version to compare.</p></div>';
 const {title,detail,items,action,mode}=model,kind=entry.kind;
 const e=escape;
 const rows=items.map((item,i)=>{
  const [label,amount]=item.split(' > ');
  const field=kind==='form'||mode==='form'||mode==='form-error';
  if(field&&amount!==undefined)return '<div class="av-field"><span>'+e(label)+'</span><span class="av-input">'+e(amount)+'</span></div>';
  if(field&&amount===undefined)return '<small class="av-message">'+e(label)+'</small>';
  if(kind==='chart')return '<div class="av-chart-row"><span>'+e(label)+'</span><i style="--bar:'+Math.min(100,Math.max(12,(Number(amount)||10)*5))+'%"></i><span>'+e(amount||'')+'</span></div>';
  return '<div class="av-row"><span>'+e(label)+'</span>'+(amount!==undefined?'<strong>'+e(amount)+'</strong>':'')+'</div>';
 }).join('');
 const special=mode==='loading'?'<div class="av-progress"><i></i></div>':mode==='progress'?'<div class="av-progress"><i style="width:65%"></i></div>':mode==='switch'?'<span class="av-switch" aria-hidden="true"><i></i></span>':'';
 return '<div class="academy-specimen academy-visual" data-visual-kind="'+e(kind)+'" data-visual-mode="'+e(mode)+'"><div class="av-window"><div class="av-window-head"><span></span><span></span><span></span><small>Example '+String.fromCharCode(65+value)+'</small></div><div class="av-content">'+(title.trim()?'<strong class="av-title">'+e(title)+'</strong>':'')+(detail.trim()?'<p class="av-detail">'+e(detail)+'</p>':'')+special+(rows?'<div class="av-rows">'+rows+'</div>':'')+(action.trim()?'<span class="av-action">'+e(action)+'</span>':'')+'</div></div><small class="av-caption">Design specimen · compare the versions</small></div>';
}
