// Retouch UI original material. See LICENSE and ATTRIBUTION.md.
// Authored exercises and deterministic checks. These checks do not grade visual beauty.

export const courseModelDefaults = Object.freeze({
  titleSize:32,bodySize:16,lineHeight:1.55,measure:48,padding:24,groupGap:8,sectionGap:24,
  ink:'#171717',primaryStyle:'solid',layout:'adaptive',buttonHeight:48,
  inlineError:true,preserveInput:true,recovery:true,motionStyle:'fade',duration:180,
  respectReduced:true,order:Object.freeze(['intro','details','note','booking'])
});
export const courseModelLimits = Object.freeze({
  titleSize:[16,48],bodySize:[11,20],lineHeight:[1.1,1.9],measure:[24,80],
  padding:[8,40],groupGap:[4,28],sectionGap:[8,48],buttonHeight:[28,56],duration:[0,1600]
});
export const courseModelChoices = Object.freeze({
  ink:['#171717','#525252','#a3a3a3'],primaryStyle:['solid','outline','text'],
  layout:['adaptive','fixed'],motionStyle:['fade','slide','bounce']
});
export const courseEvidenceKeys = Object.freeze(['testedFailure','testedRetry','playedMotion','testedReduced','viewedPhone']);
const booleanKeys=['inlineError','preserveInput','recovery','respectReduced'];
const sectionIds=['intro','details','note','booking'];
const model = changes => ({...courseModelDefaults,...changes,order:[...(changes?.order||courseModelDefaults.order)]});
const workshop = {
  eyebrow:'STUDIO SESSION · RSVP',title:'Design a calmer everyday screen',
  description:'A two-hour workshop on clearer hierarchy, useful spacing, and thoughtful feedback. Bring one screen you would like to improve.',
  details:['Saturday · 10:00–12:00','Studio 04 · 18 places'],
  note:'Your place is reserved after confirmation. If plans change, cancel by Friday so someone else can join.'
};
const transfer = {
  eyebrow:'NEXT STUDIO SESSION · RSVP',title:'Make a busy dashboard easier to scan',
  description:'Bring a dashboard with several competing priorities. Together we will make its most useful information easier to find, read, and act on.',
  details:['Sunday · 14:00–16:00','Community studio · 12 places'],
  note:'Bring a laptop or a printed screen. You can cancel until Saturday; confirmation is required before your place is held.'
};
function exercise(content,task,intro,initial,example,hints){
  return {...content,details:[...content.details],task,intro,initial:model(initial),example:model(example),hints:[...hints]};
}

export const courseLessons = [
  {
    id:'hierarchy',number:1,title:'Give the page a clear first read',summary:'Make the invitation, explanation, and main action easy to distinguish.',minutes:6,
    focus:['titleSize','bodySize','primaryStyle'],
    principle:'Hierarchy helps someone understand what this is, why it matters, and what they can do next.',
    related:['type-scale','button-family'],
    practice:exercise(workshop,
      'Click or tap Heading, then drag Heading size until the title leads. Adjust Body size in Text and choose Solid for Button.',
      'In Edit design, click or tap the heading. Drag Heading size and watch the title change beside the body text.',
      {titleSize:20,bodySize:18,primaryStyle:'text'},
      {titleSize:32,bodySize:18,primaryStyle:'solid'},
      ['Drag Heading size a little at a time. Does the title now catch your eye before the paragraph?','Select Text and drag Body size to keep the explanation comfortable to read. Give Button a Solid style.','Use the sliders for a 28–40 px heading and 16–20 px body. Keep the heading at least 1.5 times the body size.']),
    challenge:exercise(transfer,
      'Click or tap Heading and drag Heading size for this longer title. Adjust Body size in Text, then make Button Solid.',
      'Click or tap the heading in Edit design. Move its size slider in both directions and compare where the longer title wraps.',
      {titleSize:22,bodySize:20,primaryStyle:'outline'},
      {titleSize:30,bodySize:18,primaryStyle:'solid'},
      ['Compare the heading with the paragraph while you drag the slider. The title should lead without crowding the card.','Select Text to adjust Body size, then choose Solid in Button. Check that the invitation and next step are easy to distinguish.','Use the sliders for a 26–36 px heading and 16–20 px body. Keep the heading at least 1.4 times the body size.'])
  },
  {
    id:'spacing',number:2,title:'Make space show relationships',summary:'Use smaller gaps within a group and larger gaps between groups.',minutes:6,
    focus:['padding','groupGap','sectionGap'],
    principle:'Proximity explains which details belong together. Space between sections should be stronger than space inside a section.',
    related:['spacing-grid','gestalt-lab'],
    practice:exercise(workshop,
      'Click or tap Spacing. Drag the gap sliders so related details sit close together and sections have a larger pause.',
      'Click or tap Spacing in Edit design. Drag Within a group and watch the event details move before adjusting Between sections.',
      {padding:12,groupGap:24,sectionGap:12},
      {padding:28,groupGap:10,sectionGap:28},
      ['Drag Within a group down until the event details read as one group.','Give Between sections a larger value, then use Outer padding to leave room inside the card.','Use the sliders for padding of 24–32 px, group gaps of 8–12 px, and section gaps of 20–36 px. Keep section gaps at least twice the group gap.']),
    challenge:exercise(transfer,
      'Click or tap Spacing and drag Outer padding to make this card more compact. Keep more space between sections than within groups.',
      'Click or tap Spacing, then drag Outer padding. Watch the space around the content change while keeping the card readable.',
      {padding:36,groupGap:20,sectionGap:12},
      {padding:20,groupGap:8,sectionGap:24},
      ['Move Within a group until related details sit close together. Leave a stronger gap around each section.','Drag Outer padding down, then compare it with the gaps controlled by Within a group and Between sections.','Use the sliders for padding of 16–24 px, group gaps of 8–12 px, and section gaps of 20–32 px. Keep section gaps at least twice the group gap.'])
  },
  {
    id:'typography',number:3,title:'Make the invitation comfortable to read',summary:'Balance body size, line spacing, and line length.',minutes:7,
    focus:['bodySize','lineHeight','measure'],
    principle:'Comfortable reading depends on the relationship between type size, line spacing, and line length.',
    related:['type-scale','study-type'],
    practice:exercise(workshop,
      'Click or tap Text, then drag Body size, Line spacing, and Text width until the paragraph is comfortable to read.',
      'Click or tap the description in Edit design. Drag Body size and watch the paragraph change before adjusting its line spacing.',
      {bodySize:12,lineHeight:1.1,measure:78},
      {bodySize:18,lineHeight:1.6,measure:50},
      ['Drag Body size a little larger, then read a whole sentence. Can you follow one line to the next without losing your place?','Move Line spacing and Text width separately. Look for a paragraph that feels open without making each line too long.','Use the sliders for a body size of 16–20 px, line spacing of 1.45–1.75, and text width of 42–60 ch.']),
    challenge:exercise(transfer,
      'Click or tap Text, then drag Text width to shape the longer paragraph. Balance its body size and line spacing.',
      'Click or tap the description in Edit design. Drag Text width and watch how the longer sentences wrap.',
      {bodySize:14,lineHeight:1.2,measure:70},
      {bodySize:17,lineHeight:1.65,measure:46},
      ['Move Text width toward a narrower column, then read the paragraph again. Do its lines feel easier to follow?','Adjust Body size and Line spacing after choosing the width. Give the longer description room without making it feel loose.','Use the sliders for a body size of 16–18 px, line spacing of 1.5–1.8, and text width of 38–54 ch.'])
  },
  {
    id:'contrast',number:4,title:'Keep the essential words readable',summary:'Choose readable ink and a clear action boundary.',minutes:5,
    focus:['ink','primaryStyle'],
    principle:'Essential text needs enough contrast against its surface. An action also needs a visible shape or boundary.',
    related:['contrast-lab','semantic-colors'],
    practice:exercise(workshop,
      'Click or tap Text and compare the ink choices. Choose readable words on white, then give Button a Solid or Outline style.',
      'Click or tap the description in Edit design. Select an ink and watch how clearly the same words stand out against the white card.',
      {ink:'#a3a3a3',primaryStyle:'text'},
      {ink:'#525252',primaryStyle:'outline'},
      ['Compare each ink while reading the description and event details. Which makes the smaller words easier to see?','Try Medium gray or Near black in Text. Then select Button and compare Solid with Outline.','The two darker inks meet the 4.5:1 target on white. Choose either, and keep a Solid or Outline button.']),
    challenge:exercise({...transfer,note:'Access is step-free. Tell us about any access needs when you reserve; we will confirm the arrangements with you.'},
      'Click or tap Text and compare inks while reading the access note. Give Button a clear Solid or Outline boundary.',
      'Click or tap the access note in Edit design. Change its ink and watch whether the important conditions become easier to read.',
      {ink:'#a3a3a3',primaryStyle:'text',bodySize:17},
      {ink:'#171717',primaryStyle:'solid',bodySize:17},
      ['Try each ink on the access note as well as the description. Both carry information someone needs before booking.','Choose Medium gray or Near black in Text, then select Button to compare its Solid and Outline styles.','Both darker inks meet 4.5:1 on this white card. Choose either, with a Solid or Outline button.'])
  },
  {
    id:'responsive',number:5,title:'Make the same form work on a phone',summary:'Adapt the layout and keep its controls usable at a narrow width.',minutes:7,
    focus:['layout','padding','measure','buttonHeight'],
    principle:'A responsive composition preserves the task when space changes. Check the narrow result rather than assuming it fits.',
    related:['responsive-lab','target-size-lab'],
    practice:exercise(workshop,
      'Click or tap Layout and choose Adaptive. In Phone view, adjust the Outer padding, Text width, and Button height sliders in their component panels.',
      'Click or tap Layout in Edit design and choose Adaptive. Open Phone, then select Spacing and drag Outer padding while watching the fit.',
      {layout:'fixed',padding:40,measure:76,buttonHeight:32},
      {layout:'adaptive',padding:20,measure:48,buttonHeight:48},
      ['Look for cut-off text or a card wider than Phone view. Keep Adaptive selected in Layout.','Drag Outer padding in Spacing and Text width in Text. Then drag Button height until the action is easy to tap.','Use the sliders for padding of 16–28 px, text width of 40–60 ch, and button height of 44–56 px. Recheck Phone after your last change.']),
    challenge:exercise({...transfer,details:['Sunday · 14:00–16:00, doors open at 13:45','Community studio, west entrance · 12 places']},
      'Click or tap Layout and choose Adaptive. Drag the padding, text-width, and button-height sliders to fit the longer details in Phone view.',
      'Click or tap Layout in Edit design, choose Adaptive, and open Phone. Watch the longer details wrap as you adjust Text width.',
      {layout:'fixed',padding:36,measure:68,buttonHeight:28},
      {layout:'adaptive',padding:18,measure:44,buttonHeight:48},
      ['In Phone view, read the longer details and find the reservation action. The card should fit without needing a wide layout.','Drag Outer padding in Spacing and Text width in Text to leave room for the content. Keep Button height comfortably tall.','Use the sliders for padding of 16–24 px, text width of 36–52 ch, and button height of 44–56 px. Keep Adaptive selected and recheck Phone.'])
  },
  {
    id:'states',number:6,title:'Help people recover without starting over',summary:'Explain a failure, preserve the draft, and provide a working retry.',minutes:8,
    focus:['inlineError','preserveInput','recovery'],
    principle:'An error should explain what happened, retain useful work, and offer the next action.',
    related:['validation-recovery','system-recovery','async-states'],
    practice:exercise(workshop,
      'Click or tap Form and turn on clear feedback, kept details, and retry. Switch to Try it, test a failure, then complete a successful retry.',
      'Click or tap the form in Edit design. Change its recovery toggles, then switch to Try it to see what happens to a reservation.',
      {inlineError:false,preserveInput:false,recovery:false},
      {inlineError:true,preserveInput:true,recovery:true},
      ['Turn on Show specific inline feedback and trigger Test failure. Can you tell what happened?','Enable Keep entered details and Offer a retry action. After a failure, the name and email should remain, with Try again available.','After your final change, use Try it. Enter sample details or choose Test failure, then complete Try again.']),
    challenge:exercise({...transfer,note:'A confirmation means your place is held. A failed request should keep your details so you can try again.'},
      'Click or tap Form and use its toggles to preserve entered details and explain a failed request. Test failure and Try again in Try it.',
      'Click or tap the form in Edit design. Change its recovery options, then test whether the name and email survive a failure.',
      {inlineError:true,preserveInput:false,recovery:false},
      {inlineError:true,preserveInput:true,recovery:true},
      ['Use Test failure after setting the form behavior. Did the name and email stay in their fields?','Keep Show specific inline feedback on. Enable Keep entered details and Offer a retry action.','Enable all three Form recovery toggles. After your last edit, use Try it to test failure and complete Try again.'])
  },
  {
    id:'motion',number:7,title:'Let motion explain a change',summary:'Keep feedback brief and provide a reduced-motion result.',minutes:6,
    focus:['motionStyle','duration','respectReduced'],
    principle:'Motion can connect a change to its result. Its meaning must remain available with reduced motion.',
    related:['reduced-motion','easing-lab','micro-feedback'],
    practice:exercise(workshop,
      'Click or tap Motion, choose Fade or Small slide, and drag Duration for a brief transition. Replay it and test reduced motion in Try it.',
      'Click or tap Motion in Edit design. Drag Duration, then use Replay confirmation to see how the new timing feels.',
      {motionStyle:'bounce',duration:760,respectReduced:false},
      {motionStyle:'fade',duration:180,respectReduced:true},
      ['Move Duration and replay after each change. Does the movement help you notice the result, or delay it?','Compare Fade and Small slide at a shorter duration. Keep Respect reduced motion enabled.','Set the Duration slider to 120–240 ms. After your last edit, use Replay confirmation and Test reduced motion in Try it.']),
    challenge:exercise(transfer,
      'Click or tap Motion and drag Duration to keep this confirmation brief. Compare Fade or Small slide, then test both playback modes in Try it.',
      'Click or tap Motion in Edit design. Move Duration, replay the confirmation, and watch how quickly it settles.',
      {motionStyle:'bounce',duration:920,respectReduced:false},
      {motionStyle:'slide',duration:160,respectReduced:true},
      ['A confirmation should settle quickly so the result is easy to read. Watch it after moving Duration.','Try Fade or Small slide with a short duration. Leave Respect reduced motion enabled and compare its result.','Set the Duration slider to 100–220 ms. In Try it, use Replay confirmation and Test reduced motion after your last change.'])
  },
  {
    id:'composition',number:8,title:'Put the story in a useful order',summary:'Place the purpose and important conditions before the commitment.',minutes:7,
    focus:['order','primaryStyle','sectionGap'],
    principle:'A useful reading order explains the invitation and its conditions before asking someone to commit.',
    related:['editorial-layout','onboarding-flow','form-fields'],
    practice:exercise(workshop,
      'Click or tap Sections and drag the blocks, or use their arrows, so the invitation comes before Booking. Then adjust Between sections in Spacing.',
      'Click or tap Sections in Edit design. Move Intro to the top, then select Spacing and drag Between sections to see the gaps change.',
      {order:['booking','note','details','intro'],primaryStyle:'text',sectionGap:8},
      {order:['intro','details','note','booking'],primaryStyle:'solid',sectionGap:24},
      ['Look at the reading order before moving a block. What should someone know before reaching Booking?','Keep Intro first and Booking last. Drag Details and Note between them, in either order, or use the move arrows.','Choose a Solid or Outline button. Drag Between sections in Spacing to 16–36 px, at least twice the group gap.']),
    challenge:exercise({...transfer,note:'This session uses a shared studio. Please arrive before the start; late entry interrupts the group. Your booking is confirmed after the form succeeds.'},
      'Click or tap Sections and move the arrival note before Booking. Drag the blocks or use their arrows, then adjust the section-gap slider in Spacing.',
      'Click or tap Sections in Edit design. Move Note before Booking, then drag Between sections in Spacing and watch the space between blocks change.',
      {order:['details','booking','intro','note'],primaryStyle:'text',sectionGap:12},
      {order:['intro','note','details','booking'],primaryStyle:'outline',sectionGap:24},
      ['Follow the card from the top. Would someone notice the arrival condition before reaching Booking?','Put Intro first. Keep Details and Note before Booking; either middle order works. Use each block’s handle or move arrows.','Choose a Solid or Outline button. Drag Between sections in Spacing to 16–36 px, at least twice the group gap.'])
  },
  {
    id:'capstone',number:9,title:'Build the photo-walk invitation',summary:'Bring the principles together in a new reservation task.',minutes:12,
    focus:Object.keys(courseModelDefaults),
    principle:'A complete interface connects readable content, a useful order, adaptable layout, and dependable behavior.',
    related:['form-fields','responsive-lab','validation-recovery','visual-qa'],
    practice:exercise({
      eyebrow:'PHOTO WALK · RSVP',title:'A slow photo walk through the old town',
      description:'Spend the morning noticing light, texture, and small everyday scenes. Bring any camera or a phone; we will walk slowly and compare what we see.',
      details:['Saturday · 08:00–10:00','Meet at the old clock tower · 12 places'],
      note:'The route includes uneven paving. Bring comfortable shoes and water. If heavy rain is forecast, we will contact confirmed participants with a new date.'
    },
      'Click or tap each component and drag its sliders to shape the invitation. Arrange Sections, check Phone, then test failure and Try again in Try it.',
      'Start by clicking or tapping Heading in Edit design. Drag Heading size and watch the title change; use Sections to put the invitation before Booking.',
      {titleSize:20,bodySize:18,lineHeight:1.15,measure:74,padding:12,groupGap:24,sectionGap:12,ink:'#a3a3a3',primaryStyle:'text',layout:'fixed',buttonHeight:32,inlineError:false,preserveInput:false,recovery:false,motionStyle:'bounce',duration:640,respectReduced:false,order:['booking','note','intro','details']},
      {titleSize:34,bodySize:18,lineHeight:1.6,measure:48,padding:24,groupGap:10,sectionGap:24,ink:'#171717',primaryStyle:'solid',layout:'adaptive',buttonHeight:48,motionStyle:'fade',duration:180,respectReduced:true,order:['intro','details','note','booking']},
      ['Use Heading size, Body size, Line spacing, and Text width to make the invitation readable. In Sections, put Intro first and Booking last.','Drag the Spacing and Button height sliders while watching the card. Choose readable ink, an Adaptive layout, clear form recovery, and brief motion.','Use Check to find the next adjustment and move that component’s slider or setting. After your last edit, check Phone, test failure, and complete Try again.']),
    challenge:exercise({
      eyebrow:'EVENING PHOTO WALK · RSVP',title:'Blue-hour photo walk by the river',
      description:'Follow the changing evening light along the riverside and practice composing reflections, silhouettes, and quiet street scenes. Bring a camera or phone with enough battery for the whole walk.',
      details:['Sunday · 17:30–19:30, meet ten minutes early','Riverside café, north entrance · 10 places'],
      note:'The route is step-free but becomes dim after sunset. Bring a small light and a warm layer. Weather changes will be sent to confirmed participants before the walk.'
    },
      'Click or tap Text and drag its sliders to shape the longer invitation. Arrange Sections, check Phone, then test failure and Try again in Try it.',
      'Click or tap Text in Edit design. Drag Text width and Line spacing while reading the longer invitation, then adjust the other components.',
      {titleSize:18,bodySize:18,lineHeight:1.2,measure:78,padding:36,groupGap:20,sectionGap:8,ink:'#a3a3a3',primaryStyle:'text',layout:'fixed',buttonHeight:28,inlineError:false,preserveInput:false,recovery:false,motionStyle:'bounce',duration:840,respectReduced:false,order:['note','booking','details','intro']},
      {titleSize:30,bodySize:17,lineHeight:1.65,measure:44,padding:20,groupGap:8,sectionGap:24,ink:'#525252',primaryStyle:'outline',layout:'adaptive',buttonHeight:48,motionStyle:'slide',duration:160,respectReduced:true,order:['intro','note','details','booking']},
      ['Move Text width and Body size until the longer description reads comfortably. Adjust Heading size to keep a clear first read.','Use Sections to place the evening conditions before Booking. Then adjust Spacing, Button height, Layout, and the Form recovery toggles.','Use Check to find the next adjustment and move that component’s slider or setting. Recheck Phone, failure, and Try again after your last edit.'])
  }
];

export const courseInfo = Object.freeze({
  id:'ui-with-pip',title:'UI Foundations with Pip',
  summary:'Eight visual lessons and a final project. Make a working invitation clearer, test its behavior, and explain your choices.',
  description:'Pip guides you through practice and a fresh challenge in each lesson. Checks explain the authored criteria they can verify; they do not assign a beauty score or certify a whole product.',
  lessonCount:courseLessons.length,estimatedMinutes:courseLessons.reduce((total,lesson)=>total+lesson.minutes,0),
  timingNote:'Times are authored estimates for practice and challenge. Work at your own pace.'
});
const lessonById=new Map(courseLessons.map(lesson=>[lesson.id,lesson]));
export const getCourseLesson = id => lessonById.get(id);
export function createInitialModel(lessonId,mode='practice'){
  const exercise=getCourseLesson(lessonId)?.[mode];
  return model(exercise?.initial||courseLessons[0].practice.initial);
}
export function isValidCourseModel(value){
  if(!value||typeof value!=='object'||Array.isArray(value))return false;
  if(!Object.entries(courseModelLimits).every(([key,[min,max]])=>typeof value[key]==='number'&&Number.isFinite(value[key])&&value[key]>=min&&value[key]<=max))return false;
  if(!Object.entries(courseModelChoices).every(([key,choices])=>choices.includes(value[key])))return false;
  return booleanKeys.every(key=>typeof value[key]==='boolean')&&Array.isArray(value.order)&&value.order.length===4&&new Set(value.order).size===4&&value.order.every(key=>sectionIds.includes(key));
}
const between=(value,min,max)=>value>=min&&value<=max;
const format=value=>Math.round(value*100)/100;
function whiteContrast(ink){
  const channels=ink.slice(1).match(/../g).map(hex=>parseInt(hex,16)/255).map(value=>value<=.04045?value/12.92:((value+.055)/1.055)**2.4);
  return 1.05/(channels[0]*.2126+channels[1]*.7152+channels[2]*.0722+.05);
}

/** Evaluate only the authored brief and supplied interaction evidence, never visual taste. */
export function evaluateExercise(lessonId,mode,model,evidence={}){
  const lesson=getCourseLesson(lessonId);
  if(!lesson||!['practice','challenge'].includes(mode))return {passed:false,checks:[{id:'exercise',label:'Choose an available exercise',passed:false,detail:'This lesson or stage is unavailable. Return to the course and choose an exercise.'}]};
  if(!isValidCourseModel(model))return {passed:false,checks:[{id:'model',label:'Use a complete set of valid controls',passed:false,detail:'Some control values are missing or outside the supported range. Reset this exercise, then try your choices again.'}]};
  const m=model,e=evidence&&typeof evidence==='object'?evidence:{},challenge=mode==='challenge',checks=[];
  const add=(id,label,passed,detail)=>checks.push({id,label,passed:!!passed,detail});
  const range=(key,label,min,max,unit='')=>add(key,label,between(m[key],min,max),`${format(m[key])}${unit}. This brief accepts ${min}–${max}${unit}.`);
  function hierarchy(capstone=false){
    const min=challenge?26:28,max=challenge?(capstone?38:36):40,ratio=challenge?1.4:1.5;
    range('titleSize','The invitation has a useful title size',min,max,' px');
    range('bodySize','The supporting copy remains readable',16,20,' px');
    add('type-ratio','The title has a clear lead',m.titleSize/m.bodySize>=ratio,`The title is ${format(m.titleSize/m.bodySize)} times the body size; this brief asks for at least ${ratio}.`);
  }
  function spacing(capstone=false){
    range('padding','The card has a comfortable outer frame',capstone||challenge?16:24,capstone?28:challenge?24:32,' px');
    range('groupGap','Related details stay close',8,12,' px');
    const max=challenge&&!capstone?32:36;
    add('sectionGap','Separate sections have a stronger gap',between(m.sectionGap,20,max)&&m.sectionGap>=m.groupGap*2,`${m.sectionGap} px between sections and ${m.groupGap} px within groups. Use 20–${max} px section gaps, at least twice the group gap.`);
  }
  function typography(capstone=false){
    range('bodySize','The description uses a readable size',16,challenge&&!capstone?18:20,' px');
    range('lineHeight','Lines have room to breathe',challenge&&!capstone?1.5:1.45,capstone||challenge?1.8:1.75);
    range('measure','The reading width stays controlled',capstone?36:challenge?38:42,capstone?(challenge?56:60):challenge?54:60,' ch');
  }
  function contrast(){const ratio=whiteContrast(m.ink);add('contrast','Essential ink contrasts with the white card',ratio>=4.5,`${format(ratio)}:1 against white. This exercise requires at least 4.5:1 for its essential text.`);}
  function visibleAction(strong=false){add('primaryStyle',strong?'The main action has the strongest treatment':'The main action has a visible boundary',strong?m.primaryStyle==='solid':['solid','outline'].includes(m.primaryStyle),strong?'Use a solid treatment for the reservation action in this hierarchy exercise.':'A solid or outlined reservation button meets this brief.');}
  function phone(compact=false){
    add('layout','The layout adapts to the available width',m.layout==='adaptive','Choose Adaptive so this specimen can follow the available space.');
    range('buttonHeight','The main control has a usable height',44,56,' px');
    if(!compact){range('padding','Phone padding leaves room for content',16,challenge?24:28,' px');range('measure','The text column stays bounded',challenge?36:40,challenge?52:60,' ch');}
    add('viewedPhone','You inspected the phone preview',e.viewedPhone===true,'Open Phone after your latest design change. This records a preview check, not physical-device testing.');
  }
  function states(){
    add('inlineError','Failure has an explanation beside the form',m.inlineError,'Enable the inline error so the person can understand the failed reservation.');
    add('preserveInput','The entered details survive failure',m.preserveInput,'Keep the name and email when a request fails.');
    add('recovery','A retry path is available',m.recovery,'Provide Retry so the person can continue from the failure.');
    add('testedFailure','You exercised the failure path',e.testedFailure===true,'Trigger a simulated failure after your latest design change.');
    add('testedRetry','You completed recovery after failure',e.testedFailure===true&&e.testedRetry===true,'After the failure, complete a successful Retry with the retained details.');
  }
  function motion(requireEvidence=true){
    add('motionStyle','The feedback uses restrained motion',['fade','slide'].includes(m.motionStyle),'A fade or slide connects this feedback to its result without a bounce.');
    range('duration','The transition stays brief',challenge?100:120,challenge&&requireEvidence?220:240,' ms');
    add('respectReduced','The result supports reduced motion',m.respectReduced,'Respect the reduced-motion preference while retaining the resulting feedback.');
    if(requireEvidence){add('playedMotion','You played the normal transition',e.playedMotion===true,'Play the transition after your latest design change.');add('testedReduced','You tried its reduced-motion result',e.testedReduced===true,'Run the Reduced test after your latest design change.');}
  }
  function order(){
    add('intro-first','The invitation introduces the task first',m.order[0]==='intro','Place Intro first so the invitation establishes the purpose.');
    add('conditions-before-booking','Useful details and conditions precede Booking',m.order.indexOf('details')<m.order.indexOf('booking')&&m.order.indexOf('note')<m.order.indexOf('booking'),'Keep Details and Note before Booking. Either order for those two middle sections is valid.');
  }
  switch(lessonId){
    case 'hierarchy':hierarchy();visibleAction(true);break;
    case 'spacing':spacing();break;
    case 'typography':typography();break;
    case 'contrast':contrast();visibleAction();break;
    case 'responsive':phone();break;
    case 'states':states();break;
    case 'motion':motion();break;
    case 'composition':order();visibleAction();add('sectionGap','Sections stay distinct',between(m.sectionGap,16,36)&&m.sectionGap>=m.groupGap*2,`${m.sectionGap} px between sections. Use 16–36 px and at least twice the group gap.`);break;
    case 'capstone':
      hierarchy(true);spacing(true);typography(true);contrast();visibleAction();phone(true);order();states();motion(false);break;
  }
  // A shared property can occur in two groups; present its one identical criterion once.
  const unique=checks.filter((check,index)=>checks.findIndex(item=>item.id===check.id)===index);
  return {passed:unique.length>0&&unique.every(check=>check.passed),checks:unique};
}
