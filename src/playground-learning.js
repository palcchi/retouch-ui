/**
 * Learning content for the UI-pattern Playground.
 * The host owns routes, focus, progress, and completion matching.
 * A matching result unlocks Next; the learner chooses when to advance.
 */
export const playgroundLessons = [
  {
    id: 'open-morph',
    title: 'Let a control make room',
    titleShort: 'Morph',
    message: 'Open the morphing control. Watch it become a panel with room for the next action.',
    widgetId: 'study-morph',
    targetSelector: '[data-widget-id="study-morph"] [data-tour="morph-open"]',
    completion: { type: 'widget', action: 'morph-open' },
    success: 'One object, a new purpose. Its changing shape connects the action to the space it reveals.',
  },
  {
    id: 'release-spring',
    title: 'Give motion a little character',
    titleShort: 'Spring',
    message: 'Release the spring. Notice how the object settles instead of moving at a constant speed.',
    widgetId: 'study-spring',
    targetSelector: '[data-widget-id="study-spring"] [data-tour="spring-release"]',
    completion: { type: 'widget', action: 'spring-release' },
    success: 'The object carries momentum into its resting position. A spring makes that settling behavior explicit.',
  },
  {
    id: 'change-layout',
    title: 'Keep the content, change the rhythm',
    titleShort: 'Layout',
    message: 'Change the layout. Keep your eye on one item as the composition rearranges.',
    widgetId: 'study-layout',
    targetSelector: '[data-widget-id="study-layout"] [data-tour="layout-change"]',
    completion: { type: 'widget', action: 'layout-change' },
    success: 'The same content can suggest a different priority when its spacing and arrangement change.',
  },
  {
    id: 'inspect-glass',
    title: 'Look closer',
    titleShort: 'Inspect',
    message: 'Open the glass study to explore its preview, reusable source, and design choices in one shared view.',
    widgetId: 'study-glass',
    targetSelector: '[data-inspect-widget="study-glass"]',
    completion: { type: 'inspector' },
    success: 'The study stays recognizable while the blurred board keeps your place in the background.',
  },
  {
    id: 'read-pattern-code',
    title: 'See the working parts',
    titleShort: 'Code',
    message: 'Choose Get component to find the runnable example and copy or download it.',
    widgetId: 'study-glass',
    targetSelector: '[data-inspector-tab="code"]',
    completion: { type: 'tab', tab: 'code' },
    success: 'Useful source matches the interaction you just tried, including its state and recovery paths.',
  },
  {
    id: 'read-pattern-guide',
    title: 'Find the reason for each choice',
    titleShort: 'Design',
    message: 'Choose Design guide to learn what the parts do, when the pattern helps, and what to adapt.',
    widgetId: 'study-glass',
    targetSelector: '[data-inspector-tab="guide"]',
    completion: { type: 'tab', tab: 'guide' },
    success: 'A pattern becomes reusable when its purpose and tradeoffs are as clear as its appearance.',
  },
  {
    id: 'return-to-pattern-board',
    title: 'Return with your place intact',
    titleShort: 'Board',
    message: 'Close the shared view. The study returns to the board with its current state intact.',
    widgetId: 'study-glass',
    targetSelector: '[data-inspector-close]',
    completion: { type: 'close', action: 'inspector-close' },
    success: 'Back where you started. Inspecting a component should preserve the work you have already done.',
  },
  {
    id: 'choose-cobalt',
    title: 'Change one value, connect the result',
    titleShort: 'Tokens',
    message: 'Choose Cobalt. Watch the shared color roles update the controls that use them.',
    widgetId: 'study-tokens',
    targetSelector: '[data-widget-id="study-tokens"] [data-tour="token-change"][data-token="cobalt"]',
    completion: { type: 'widget', action: 'token-change' },
    success: 'One token choice connects several details. Shared roles help a component stay consistent as it changes.',
  },
  {
    id: 'finish-pattern-tour',
    title: 'Make the next discovery yours',
    titleShort: 'Finish',
    message: 'You have tried motion, changed a layout, and looked inside a pattern. Finish with Pip and explore the other studies.',
    widgetId: 'study-tokens',
    targetSelector: '[data-tour-finish]',
    completion: { type: 'close', action: 'finish' },
    success: 'Tour complete. Keep trying the patterns, opening their source, and adapting what you learn.',
  },
];

export const widgetLessons = {
  'app-connectivity': {
    coachTitle:'A connection at a glance.',
    tryThis:'Turn Wi-Fi on, choose a sample network, then compare Signal, Radar, and Panel. Your selection stays connected across all three.',
    eyebrow:'App widgets / Connectivity',
    anatomy:[
      {label:'Connection state',detail:'The signal treatment and readable status reflect the same enabled value.'},
      {label:'Network disclosure',detail:'Secondary choices open within the widget and return focus when dismissed.'},
      {label:'Three compositions',detail:'A signal specimen, a radar treatment, and a settings panel organize the same controls differently.'}
    ],
    challenge:{title:'Change the view, keep the network',body:'Choose Guest, switch versions, then reopen the network list. Confirm that Guest remains selected.'}
  },
  'app-flight': {
    coachTitle:'Give the next moment priority.',
    tryThis:'Board the sample flight, then try Journey and Gate. The route stays the same while each version changes what you notice first.',
    eyebrow:'App widgets / Travel',
    anatomy:[
      {label:'Route identity',detail:'Airport codes, city labels, and departure context identify one journey.'},
      {label:'Current phase',detail:'Boarding state updates the headline, time, and progress together.'},
      {label:'Travel compositions',detail:'Ticket, journey, and gate views prioritize the information useful at different moments.'}
    ],
    challenge:{title:'Follow the flight state',body:'Enter the on-board state and compare the three versions. The layout changes without restarting the journey.'}
  },
  'app-activity': {
    coachTitle:'Make movement easy to read.',
    tryThis:'Start the walk and compare Route, Metrics, and Trail. The elapsed timer continues as the same activity changes presentation.',
    eyebrow:'App widgets / Activity',
    anatomy:[
      {label:'Primary measurement',detail:'Distance and elapsed time stay legible as the most useful activity values.'},
      {label:'Route specimen',detail:'A visual path gives the fixed sample route spatial context.'},
      {label:'Session controls',detail:'The start and pause controls operate one elapsed timer across all versions.'}
    ],
    challenge:{title:'Keep the session alive',body:'Start a walk, change versions, inspect the component, and return. Check the running session before pausing it.'}
  },
  'app-focus': {
    coachTitle:'Make room for one thing.',
    tryThis:'Choose a duration and start a focus session. Dial, Digits, and Session keep the same countdown with different visual priorities.',
    eyebrow:'App widgets / Time',
    anatomy:[
      {label:'Remaining time',detail:'A legible numeric countdown communicates the exact remaining duration.'},
      {label:'Time visualization',detail:'The dial and session treatments show duration through shape and proportion.'},
      {label:'Recovery controls',detail:'Pause, resume, and reset remain explicit and keep a single timer state.'}
    ],
    challenge:{title:'Pause with your place intact',body:'Start a short session, switch to another version, and pause it. Inspect the code and return to the same remaining time.'}
  },
  'app-tasks': {
    coachTitle:'A small win should feel clear.',
    tryThis:'Complete a task, then compare Checklist, Board, and Progress. Each version uses the same completion state.',
    eyebrow:'App widgets / Tasks',
    anatomy:[
      {label:'Actionable rows',detail:'Each named task exposes its completed state through a usable control.'},
      {label:'Completion summary',detail:'The count and progress visualization derive from the checked tasks.'},
      {label:'Alternative hierarchy',detail:'List, board, and progress compositions give different weight to detail and momentum.'}
    ],
    challenge:{title:'Trace the completion',body:'Complete two tasks and change versions. Find the same two completed items and the matching progress result.'}
  },
  'app-meeting': {
    coachTitle:'Bring people into the picture.',
    tryThis:'Join the local room, then try Stage, Tiles, and Room. Mic and camera choices remain yours as the composition changes.',
    eyebrow:'App widgets / Collaboration',
    anatomy:[
      {label:'People',detail:'Licensed avatars and participant names make the room recognizable.'},
      {label:'Room state',detail:'Joining reveals the relevant controls without implying a live call service.'},
      {label:'Media controls',detail:'Named microphone and camera controls expose their local selected state.'}
    ],
    challenge:{title:'Carry your choices across',body:'Join, mute the local microphone control, and compare all three versions. Confirm that your mic state stays muted.'}
  },
  'app-weather': {
    coachTitle:'A forecast with a point of view.',
    tryThis:'Choose another forecast day and change the temperature unit. Compare Landscape, Forecast, and Climate with the same selection.',
    eyebrow:'App widgets / Weather',
    anatomy:[
      {label:'Location and conditions',detail:'A clear place name and condition label anchor the illustrative forecast.'},
      {label:'Forecast selection',detail:'Day controls update one selected forecast with a visible selected state.'},
      {label:'Layered material',detail:'The scenic treatment uses a real licensed landscape while foreground content remains readable.'}
    ],
    challenge:{title:'Keep the unit consistent',body:'Switch to Fahrenheit, choose another day, and change versions. Check that the temperature and unit remain consistent.'}
  },
  'app-calendar': {
    coachTitle:'See the rhythm of your days.',
    tryThis:'Pick a date and mark it complete. Month, Heatmap, and Planner reveal different views of the same activity record.',
    eyebrow:'App widgets / Calendar',
    anatomy:[
      {label:'Date selection',detail:'The calendar exposes the selected day with text, visual state, and keyboard navigation.'},
      {label:'Activity record',detail:'Completion belongs to the selected date and persists while the mounted widget changes views.'},
      {label:'Time patterns',detail:'Calendar, heatmap, and planner compositions reveal detail, rhythm, or the next action.'}
    ],
    challenge:{title:'Find your marked day',body:'Mark a date complete, move to another date, and change versions. Return to your first date and check its recorded state.'}
  },
  'app-music': {
    coachTitle:'Give the sound a shape.',
    tryThis:'Press Play, then compare Vinyl, Studio, and Wave. The same audio keeps playing while its visual arrangement changes.',
    eyebrow:'App widgets / Audio',
    anatomy:[
      {label:'Track identity',detail:'Artwork and a clear title identify the bundled local audio sample.'},
      {label:'Playback controls',detail:'Previous, play/pause, and next control two tracks in the same audio element.'},
      {label:'Visual character',detail:'Record, studio, and wave treatments add a distinct rhythm to the same listening task.'}
    ],
    challenge:{title:'Keep listening',body:'Start playback and switch through all versions. Pause after the change and confirm that the track has retained its position.'}
  },
  'app-team': {
    coachTitle:'People first. Details when needed.',
    tryThis:'Open a teammate’s profile and compare People, List, and Orbit. The selected person remains the same.',
    eyebrow:'App widgets / People',
    anatomy:[
      {label:'Recognizable people',detail:'Names and licensed avatars provide distinct identities.'},
      {label:'Inline profile',detail:'A person’s supporting details appear within the same widget context.'},
      {label:'Roster compositions',detail:'Portraits, rows, and an orbital grouping offer different scan patterns for the same team.'}
    ],
    challenge:{title:'Keep the person in context',body:'Select a teammate, switch versions, and return to the roster. The disclosure should remain predictable.'}
  },
  'app-charging': {
    coachTitle:'Let progress earn its movement.',
    tryThis:'Toggle the charging simulation and compare Gauge, Cells, and Battery. The numeric level is shared across the three views.',
    eyebrow:'App widgets / Energy',
    anatomy:[
      {label:'Numeric level',detail:'A precise percentage communicates the current simulated charge.'},
      {label:'Progress treatment',detail:'The gauge, cells, and battery fill each derive from the same bounded value.'},
      {label:'Charging control',detail:'The named switch controls whether the local simulation progresses.'}
    ],
    challenge:{title:'Compare the same percentage',body:'Pause charging at a visible value and switch versions. Each visualization should represent that same percentage.'}
  },
  'app-notes': {
    coachTitle:'A place to catch the thought.',
    tryThis:'Write a note, then switch between Paper, Journal, and Index. Your unsaved text stays in the same editor until you choose Save.',
    eyebrow:'App widgets / Writing',
    anatomy:[
      {label:'Editable thought',detail:'A real text field keeps the user’s draft as the visual treatment changes.'},
      {label:'Save boundary',detail:'An explicit save action records the local note and provides completion or recovery feedback.'},
      {label:'Writing surfaces',detail:'Paper, journal, and index treatments change emphasis without creating separate copies of the note.'}
    ],
    challenge:{title:'Keep the unfinished sentence',body:'Type a note, change versions before saving, and open the inspector. Finish the same sentence and save it.'}
  },
  'study-morph': {
    coachTitle: "One object, two roles.",
    tryThis: "Press Create. The same surface opens into a draft. Add a title, then create it.",
    eyebrow: 'Motion / Shape and purpose',
    summary: 'Open a compact control into a useful panel and see how shape, hierarchy, and focus work together.',
    anatomy: [
      { label: 'Create capsule', detail: 'A compact action sits beside the draft context; its own surface expands into the form.' },
      { label: 'Draft fields', detail: 'The expanded surface provides a required title and an editable note in the same context.' },
      { label: 'Transition', detail: 'Changing geometry connects the starting control with the opened state.' },
      { label: 'Created receipt', detail: 'The result shows the entered title. Done or Close returns the same surface while the mounted study retains its draft.' },
    ],
    principles: [
      { title: 'Preserve object identity', body: 'Keep enough of the starting shape, position, and content recognizable that the opened panel feels like the result of the same action.' },
      { title: 'Make room for a real task', body: 'A useful morph reveals working content or controls. Its new shape should explain a changed purpose, not merely decorate the original button.' },
    ],
    application: { title: 'Contextual creation and compact tools', body: 'Use this pattern when a small action needs room for a short form. This draft stays in the mounted study; durable storage requires a separate save boundary.' },
    accessibility: [
      'Expose the expanded state and make the revealed controls reachable by keyboard.',
      'Keep a clear dismissal path and restore focus when the opened content is removed.',
    ],
    performance: [
      'Bound the transition and cancel an obsolete animation when the intent changes.',
      'Commit the usable state independently of animation completion.',
    ],
    challenge: { title: 'Create and return', body: 'Open the composer, enter a title and note, and choose Create draft. Reopen it after Done and check the retained values and focus.' },
    related: ['shape-morph', 'shared-element', 'disclosure'],
  },
  'study-spring': {
    coachTitle: "Give motion a destination.",
    tryThis: "Pull the handle, then release it. Compare Soft and Snappy as the position returns to zero.",
    eyebrow: 'Motion / Momentum and rest',
    summary: 'Release an object and feel how a spring carries momentum, overshoots, and settles into its resting position.',
    anatomy: [
      { label: 'Moving object', detail: 'A simple shape makes displacement and settling easy to observe.' },
      { label: 'Displacement ruler', detail: 'Ticks, a center mark, and a measured span make the current distance from rest visible.' },
      { label: 'Pull and release', detail: 'Pointer dragging or arrow keys change displacement; Release or Space returns the object toward rest.' },
      { label: 'Spring presets', detail: 'Soft and Snappy provide two physical responses to compare on the same object.' },
      { label: 'Motion state', detail: 'Ready, Dragging, Settling, and At rest describe the actual response without relying on movement alone.' },
    ],
    principles: [
      { title: 'Model the response honestly', body: 'A physical spring evolves position and velocity. Its overshoot and damping explain a different behavior from a fixed-duration easing curve.' },
      { title: 'Stay responsive to new intent', body: 'Repeated input should retarget or restart the owned motion deliberately. It should not create competing animation loops.' },
    ],
    application: { title: 'Direct manipulation and responsive controls', body: 'Use a spring when momentum and settling clarify an object’s response. Choose restrained parameters and provide an immediate result for reduced motion.' },
    accessibility: [
      'Support arrow-key pulling and Space or the Release button as alternatives to dragging.',
      'Remove unnecessary travel under reduced motion while preserving the resulting state.',
    ],
    performance: [
      'Keep one animation owner and stop it once the object settles.',
      'Update transforms without mixing repeated layout reads and writes.',
    ],
    challenge: { title: 'Try a second release', body: 'Trigger the response again before it finishes. Notice whether the object remains coherent and the interaction stays responsive.' },
    related: ['spring-lab', 'easing-lab', 'reduced-motion'],
  },
  'study-type': {
    coachTitle: "Make type do the work.",
    tryThis: "Choose a pair of letters. Adjust size and weight independently to find their character.",
    eyebrow: 'Foundations / A reading order',
    summary: 'Adjust type size and weight to see how a single specimen changes emphasis without losing its recognizable identity.',
    anatomy: [
      { label: 'Letterform specimen', detail: 'Aa, Ag, and Rr reveal different details while the same size and weight controls remain available.' },
      { label: 'Size control', detail: 'A labeled range adjusts the specimen from 28 to 72 pixels.' },
      { label: 'Weight control', detail: 'A second range adjusts font weight from 300 to 800 independently of size.' },
      { label: 'Value readouts', detail: 'Readable values connect the visual result with the selected type settings.' },
    ],
    principles: [
      { title: 'Compare one variable at a time', body: 'Keep one pair of letterforms selected while size or weight changes. Then compare another pair at the same settings to inspect its shape.' },
      { title: 'Let hierarchy serve reading', body: 'Large text is useful when it establishes priority. Supporting labels and body copy still need a comfortable size and clear contrast.' },
    ],
    application: { title: 'Headings, labels, and editorial components', body: 'Use the specimen to decide a small, coherent type scale. Verify the actual font, longer content, and enlarged text in the intended product.' },
    accessibility: [
      'Keep text as real text and preserve meaningful heading order.',
      'Allow wrapping and text enlargement without clipping essential words.',
    ],
    performance: [
      'Reuse the existing font and avoid loading a separate font for each option.',
      'Apply changes only on interaction; typography needs no idle animation loop.',
    ],
    challenge: { title: 'Separate size from weight', body: 'Hold the size steady while changing weight, then do the reverse. Compare how each choice changes emphasis and letterform detail.' },
    related: ['type-scale', 'editorial-layout', 'kinetic-type'],
  },
  'study-layout': {
    coachTitle: "Same objects. New rhythm.",
    tryThis: "Switch between Grid and List. Follow one item as its position changes.",
    eyebrow: 'Layout / Rhythm and grouping',
    summary: 'Change a small composition and watch the same content establish a different rhythm, grouping, and visual priority.',
    anatomy: [
      { label: 'Shared items', detail: 'Layers, Motion, and Tokens retain their icon, label, and supporting detail as their arrangement changes.' },
      { label: 'Grid and List', detail: 'Two named choices rearrange the same three items for direct comparison.' },
      { label: 'Grid and spacing', detail: 'Alignment, gaps, and proportion explain which items belong together.' },
      { label: 'Rearrangement', detail: 'A bounded transition helps you follow an item into its new position.' },
    ],
    principles: [
      { title: 'Keep identity through rearrangement', body: 'A layout change should not replace content with a disconnected copy. Preserve each item’s state and make its new position understandable.' },
      { title: 'Choose composition for the task', body: 'Different arrangements prioritize scanning, comparison, or sequence. Use spacing and alignment to make that purpose visible.' },
    ],
    application: { title: 'Lists, dashboards, and responsive groups', body: 'Use these comparisons to choose a composition for real content. At narrow widths, preserve reading order and useful controls rather than scaling the entire layout.' },
    accessibility: [
      'Keep visual order aligned with DOM and keyboard order.',
      'Expose the selected layout and retain access to every item as it moves.',
    ],
    performance: [
      'Measure geometry in a bounded pass when a layout transition needs it.',
      'Avoid rebuilding items or leaving old animations active after another choice.',
    ],
    challenge: { title: 'Follow one item', body: 'Choose an item, change the arrangement twice, and follow it. Its content and state should survive both changes.' },
    related: ['bento-grid', 'spacing-grid', 'responsive-lab'],
  },
  'study-feedback': {
    coachTitle: "Make the result visible.",
    tryThis: "Save this local preference, then undo it. Each state tells you what happened.",
    eyebrow: 'Interaction / A result you can read',
    summary: 'Try a local save and see how pending feedback, confirmation, and undo make its result easy to understand.',
    anatomy: [
      { label: 'Preference context', detail: 'A small document cue identifies the local preference before the named Save control is activated.' },
      { label: 'Pending response', detail: 'A short 700-millisecond pending phase makes the in-progress state observable.' },
      { label: 'Save result', detail: 'Confirmation follows a successful storage write; unavailable storage produces an honest error.' },
      { label: 'Undo', detail: 'A clear reverse action lets the learner recover from the completed local save.' },
    ],
    principles: [
      { title: 'Acknowledge, then explain', body: 'Press feedback can acknowledge input immediately. The result should reflect the actual local action and remain understandable after motion ends.' },
      { title: 'Keep feedback proportional', body: 'A routine action needs concise confirmation. Reserve strong interruption or celebration for a result that warrants it.' },
    ],
    application: { title: 'Save actions and small confirmations', body: 'Use feedback to connect an action with its consequence. This study saves in the browser; a production service needs its own real pending, failure, retry, and undo contracts.' },
    accessibility: [
      'Use text or exposed state alongside any color or icon change.',
      'Announce meaningful results without moving focus or repeating every animation frame.',
    ],
    performance: [
      'Own one short pending timer and cancel it when the study is disposed.',
      'Use a small transform or opacity change where it serves the response.',
    ],
    challenge: { title: 'Read it without the motion', body: 'Try the action with reduced motion enabled. The requested action and resulting state should still be clear.' },
    related: ['micro-feedback', 'press-ripple', 'button-family'],
  },
  'study-progress': {
    coachTitle: "Every step counts.",
    tryThis: "Advance through four steps. The ring, number, and step markers share one value.",
    eyebrow: 'States / Progress with a boundary',
    summary: 'Advance a progress ring in deliberate steps and see how its value, shape, and completion state stay connected.',
    anatomy: [
      { label: 'Advance action', detail: 'Each activation adds 25 percentage points to the local value until it reaches 100 percent.' },
      { label: 'Ring and step markers', detail: 'The ring and four markers derive their completion state from the same current value.' },
      { label: 'Status and value', detail: 'Readable text provides precision and explains the current phase.' },
      { label: 'Completed state', detail: 'The ring reaches 100 percent, then the next reset returns it to zero.' },
    ],
    principles: [
      { title: 'Make the boundary visible', body: 'A progress example needs a beginning, an understandable intermediate state, and a stable completion. Do not let a decorative loop imply work that never finishes.' },
      { title: 'Tie the value to its source', body: 'This manually advanced value teaches progress presentation. A real upload or job needs measured progress when available and an honest indeterminate state otherwise.' },
    ],
    application: { title: 'Uploads, jobs, and bounded processes', body: 'Adapt the state model to the actual operation. Preserve context on cancellation or failure, and avoid inventing precise percentages for unmeasured work.' },
    accessibility: [
      'Give determinate progress a name and expose its current value.',
      'Announce meaningful phase changes without flooding a live region with every increment.',
    ],
    performance: [
      'Update on deliberate input; this stepped study needs no timer or background job.',
      'Keep displayed text and visual progress derived from one value.',
    ],
    challenge: { title: 'Reach the end', body: 'Advance the ring to 100 percent, then reset it. Compare the visual ring, numeric value, and status at each step.' },
    related: ['async-states', 'upload-progress', 'rolling-numbers'],
  },
  'study-glass': {
    coachTitle: "Depth you can read.",
    tryThis: "Compare Clear and Frosted, then toggle contrast. Watch the surface and its text.",
    eyebrow: 'Surface / Readable depth',
    summary: 'Compare clear and frosted glass over original shapes, then adjust contrast to keep the component readable and distinct.',
    anatomy: [
      { label: 'Original geometry', detail: 'CSS shapes behind the surface make its filtering and transparency easy to observe.' },
      { label: 'Clear and Frosted', detail: 'Two material choices compare transparency with an actual backdrop-filter treatment.' },
      { label: 'Contrast control', detail: 'A separate contrast setting helps keep the foreground distinct from the background.' },
      { label: 'Edge and foreground', detail: 'A restrained edge and readable content explain the surface as a layer.' },
    ],
    principles: [
      { title: 'Protect reading before the effect', body: 'Transparency and blur must leave the foreground legible over the actual background. Adjust surface opacity rather than expecting blur alone to provide contrast.' },
      { title: 'Use depth to explain a layer', body: 'A glass surface is useful when it clarifies grouping or overlap. Keep the material inside the specimen instead of applying it to every part of the library.' },
    ],
    application: { title: 'Floating controls and contextual surfaces', body: 'Use a translucent layer when background context matters. This study includes a weaker contrast setting for comparison; verify production surfaces against their actual background.' },
    accessibility: [
      'Preserve readable foreground contrast over the least favorable background area.',
      'Keep controls named and usable when blur or transparency is unavailable.',
    ],
    performance: [
      'Bound backdrop filtering to the specimen and avoid animating blur continuously.',
      'Change only the affected surface values when the learner adjusts the material.',
    ],
    challenge: { title: 'Compare the material', body: 'Try the available surface settings, then inspect the source. Identify which values provide separation and which preserve readable content.' },
    related: ['surface-hierarchy', 'contrast-lab', 'visual-language-lab'],
  },
  'study-dock': {
    coachTitle: "A tool with a purpose.",
    tryThis: "Choose a tool to change the canvas preview. Move across the dock to compare focus and selection.",
    eyebrow: 'Navigation / Proximity and attention',
    summary: 'Explore a four-tool dock where proximity guides attention and selection keeps the chosen tool visibly distinct from its neighbors.',
    anatomy: [
      { label: 'Tool choices', detail: 'Select, Frame, Draw, and Style form one compact group with readable names.' },
      { label: 'Proximity response', detail: 'A bounded size change helps identify the item near the pointer or keyboard focus.' },
      { label: 'Canvas preview', detail: 'The selected tool changes the miniature canvas, connecting the control with a visible result.' },
      { label: 'Active treatment', detail: 'The chosen tool is stored locally and remains distinct from temporary hover or focus.' },
    ],
    principles: [
      { title: 'Separate attention from selection', body: 'The item under a pointer is not automatically the selected destination. Give those states different meanings and keep the selected state stable.' },
      { title: 'Offer equivalent discovery', body: 'A proximity effect should respond to keyboard focus as well as a pointer. The navigation remains understandable without magnification.' },
    ],
    application: { title: 'Compact tool palettes', body: 'Use this pattern for a small group of tools. The selected tool changes a miniature canvas preview and stays in browser storage. A production editor must also connect that selection to its editing behavior.' },
    accessibility: [
      'Give every item a name and preserve a visible focus indicator.',
      'Expose selection separately and keep the controls usable at normal size with reduced motion.',
    ],
    performance: [
      'Keep the response within a small area and avoid measuring every item repeatedly per frame.',
      'Stop transient movement when pointer or focus leaves the dock.',
    ],
    challenge: { title: 'Compare pointer and keyboard', body: 'Move across the dock, then focus its items with the keyboard. Check that names and selected state stay understandable in both paths.' },
    related: ['dock-magnification', 'icon-language', 'keyboard-focus'],
  },
  'study-stack': {
    coachTitle: "One idea at a time.",
    tryThis: "Browse the three design notes with Previous or Next. The stack keeps your place.",
    eyebrow: 'Composition / Depth and sequence',
    summary: 'Step through a layered card stack and see how motion makes the active card and next action clear.',
    anatomy: [
      { label: 'Active card', detail: 'The front card carries the main content and strongest visual priority.' },
      { label: 'Following cards', detail: 'Two decorative backing layers suggest the three-note sequence without showing every note at once.' },
      { label: 'Sequence controls', detail: 'Previous and Next move through the notes; left/right keys and horizontal swipes provide the same choices.' },
      { label: 'Position cue', detail: 'A visible cue explains where the current card belongs in the sequence.' },
    ],
    principles: [
      { title: 'Use depth to reveal order', body: 'Offsets and scale can explain which card is current and what follows. Keep enough separation to read that order without excessive perspective.' },
      { title: 'Keep the active content authoritative', body: 'Only the current card should act like the primary object. Avoid leaving invisible or covered controls in the keyboard sequence.' },
    ],
    application: { title: 'Small collections and sequential choices', body: 'Use a stack when the user works with one item at a time. Provide a clearer list or grid when comparison across many items is the main task.' },
    accessibility: [
      'Provide a named button alternative for any gesture-driven advance.',
      'Keep backing layers decorative, the front card keyboard operable, and the current position readable.',
    ],
    performance: [
      'Animate a bounded set of cards and cancel an obsolete transition on repeated input.',
      'Prefer transforms for the depth response while preserving stable content dimensions.',
    ],
    challenge: { title: 'Advance twice', body: 'Move through the stack with the button and repeat before the motion finishes. The active card and position should stay consistent.' },
    related: ['card-stack', 'drag-reorder', 'surface-hierarchy'],
  },
  'study-tokens': {
    coachTitle: "One value, many roles.",
    tryThis: "Choose a color set and apply it. Watch the accent, border, and surface change together.",
    eyebrow: 'Foundations / Shared values',
    summary: 'Choose a semantic color set and watch related controls stay consistent across accents, surfaces, and selected states.',
    anatomy: [
      { label: 'Named choices', detail: 'Graphite, Cobalt, and Lime have readable names alongside their colored swatches.' },
      { label: 'Selected token', detail: 'A visible and exposed state identifies the active choice.' },
      { label: 'Dependent controls', detail: 'A small working interface consumes the chosen accent, foreground, and surface roles.' },
      { label: 'Live specimen', detail: 'Continue becomes Applied; choosing another color set resets that local confirmation.' },
    ],
    principles: [
      { title: 'Name the role, share the value', body: 'A component should request a role such as accent rather than repeating unrelated color literals. One change can then keep the composition consistent.' },
      { title: 'A shared token still needs verification', body: 'Consistency does not guarantee contrast. Check the actual foreground, surface, focus, and selected-state combinations produced by every choice.' },
    ],
    application: { title: 'Component variants and theming', body: 'Use semantic tokens to connect related states across a design system. Preserve the product’s palette and verify each supported theme instead of assuming one value works everywhere.' },
    accessibility: [
      'Name each swatch and expose its selected state without relying on color alone.',
      'Keep focus visible and verify foreground/background contrast for every token choice.',
    ],
    performance: [
      'Update a scoped set of CSS custom properties instead of rewriting each dependent control.',
      'Limit the token to the intended specimen so an experiment does not unexpectedly restyle the whole page.',
    ],
    challenge: { title: 'Trace the shared value', body: 'Choose Cobalt and press Continue, then choose another set. Compare the shared colors and confirm that Applied resets for the new choice.' },
    related: ['semantic-colors', 'theme-system', 'contrast-lab'],
  },
};
