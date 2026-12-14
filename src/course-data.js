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
      'Click Heading to make the title stand out. Keep Text readable and give Button a strong filled style.',
      'In Edit design, click Heading. Then choose a size that makes the invitation stand out.',
      {titleSize:20,bodySize:18,primaryStyle:'text'},
      {titleSize:32,bodySize:18,primaryStyle:'solid'},
      ['Look at Heading and Text. Which one catches your eye first?','Try a larger Heading and a filled Button. Keep the smaller Text easy to read.','Use Fine-tune if needed: title 28–40 px, body 16–20 px. The title should be at least 1.5 times the body size.']),
    challenge:exercise(transfer,
      'Click Heading and choose a size for this longer title. Keep Text readable and Button easy to find.',
      'Click Heading in Edit design. Compare a few sizes with this longer invitation.',
      {titleSize:22,bodySize:20,primaryStyle:'outline'},
      {titleSize:30,bodySize:18,primaryStyle:'solid'},
      ['Read Heading and Text together. The title should still lead.','A slightly smaller Heading can work here. Give Button a filled style to keep the action clear.','In Fine-tune, use a 26–36 px title and 16–20 px body. The title should be at least 1.4 times the body size.'])
  },
  {
    id:'spacing',number:2,title:'Make space show relationships',summary:'Use smaller gaps within a group and larger gaps between groups.',minutes:6,
    focus:['padding','groupGap','sectionGap'],
    principle:'Proximity explains which details belong together. Space between sections should be stronger than space inside a section.',
    related:['spacing-grid','gestalt-lab'],
    practice:exercise(workshop,
      'Click Spacing. Bring related details closer together and leave larger gaps between sections.',
      'Choose Spacing in Edit design and try a gap size. Watch which details now look like a group.',
      {padding:12,groupGap:24,sectionGap:12},
      {padding:28,groupGap:10,sectionGap:28},
      ['Look at the event details. Their lines should feel like one group.','Choose a smaller gap within groups and a larger gap between sections. Give the card room around its edges.','Fine-tune: padding 24–32 px, group gaps 8–12 px, section gaps 20–36 px. Section gaps should be at least twice the group gap.']),
    challenge:exercise(transfer,
      'Click Spacing and make this card more compact. Keep clear gaps between its groups.',
      'Click Spacing in Edit design. Start by reducing the space around the card’s edges.',
      {padding:36,groupGap:20,sectionGap:12},
      {padding:20,groupGap:8,sectionGap:24},
      ['Which details belong together? Keep their gaps smaller than the gaps around them.','Reduce outer padding, then compare the group and section gap choices.','Fine-tune: padding 16–24 px, group gaps 8–12 px, section gaps 20–32 px. Keep section gaps at least twice as large.'])
  },
  {
    id:'typography',number:3,title:'Make the invitation comfortable to read',summary:'Balance body size, line spacing, and line length.',minutes:7,
    focus:['bodySize','lineHeight','measure'],
    principle:'Comfortable reading depends on the relationship between type size, line spacing, and line length.',
    related:['type-scale','study-type'],
    practice:exercise(workshop,
      'Click Text. Choose a readable size, comfortable line spacing, and a shorter line width.',
      'Click Text in Edit design and try a larger size. Read a sentence, then adjust the space between its lines.',
      {bodySize:12,lineHeight:1.1,measure:78},
      {bodySize:18,lineHeight:1.6,measure:50},
      ['Can you follow one line to the next without losing your place?','Try larger Text, more line spacing, and a narrower text column.','Fine-tune: body 16–20 px, line spacing 1.45–1.75, line width 42–60 ch.']),
    challenge:exercise(transfer,
      'Click Text and make this longer description easy to read in a narrower column.',
      'Click Text in Edit design. Try a narrower line width, then read the longer description.',
      {bodySize:14,lineHeight:1.2,measure:70},
      {bodySize:17,lineHeight:1.65,measure:46},
      ['Does the paragraph feel crowded, or do its lines run too far?','Choose a narrower width and leave enough space between lines.','Fine-tune: body 16–18 px, line spacing 1.5–1.8, line width 38–54 ch.'])
  },
  {
    id:'contrast',number:4,title:'Keep the essential words readable',summary:'Choose readable ink and a clear action boundary.',minutes:5,
    focus:['ink','primaryStyle'],
    principle:'Essential text needs enough contrast against its surface. An action also needs a visible shape or boundary.',
    related:['contrast-lab','semantic-colors'],
    practice:exercise(workshop,
      'Click Text and choose readable ink. Then give Button a visible fill or outline.',
      'Click Text in Edit design and compare the ink choices on the white card.',
      {ink:'#a3a3a3',primaryStyle:'text'},
      {ink:'#525252',primaryStyle:'outline'},
      ['Read the smaller description and event details. Which ink is easiest to see?','Try darker ink for Text. Select Button and compare its filled and outlined styles.','Either darker ink meets the 4.5:1 target on white. A filled or outlined Button also meets this brief.']),
    challenge:exercise({...transfer,note:'Access is step-free. Tell us about any access needs when you reserve; we will confirm the arrangements with you.'},
      'Click Text and make the access note easy to read. Keep Button easy to identify.',
      'Click Text in Edit design. Compare the ink choices while reading the access note.',
      {ink:'#a3a3a3',primaryStyle:'text',bodySize:17},
      {ink:'#171717',primaryStyle:'solid',bodySize:17},
      ['The access note carries useful information. Can you read it as easily as the description?','Try a darker ink, then choose a filled or outlined Button.','Both darker inks meet 4.5:1 on this white card. Choose either, with a solid or outlined Button.'])
  },
  {
    id:'responsive',number:5,title:'Make the same form work on a phone',summary:'Adapt the layout and keep its controls usable at a narrow width.',minutes:7,
    focus:['layout','padding','measure','buttonHeight'],
    principle:'A responsive composition preserves the task when space changes. Check the narrow result rather than assuming it fits.',
    related:['responsive-lab','target-size-lab'],
    practice:exercise(workshop,
      'Click Layout and choose Adaptive. Adjust Spacing, Text, and Button until the card works in Phone view.',
      'Click Layout in Edit design and choose Adaptive. Open Phone to see how the card fits.',
      {layout:'fixed',padding:40,measure:76,buttonHeight:32},
      {layout:'adaptive',padding:20,measure:48,buttonHeight:48},
      ['In Phone view, can you see the complete card and its action?','Reduce extra outer space in Spacing. Choose a narrower Text width and a taller Button.','Fine-tune: padding 16–28 px, text width 40–60 ch, button height 44–56 px. Recheck Phone after your last change.']),
    challenge:exercise({...transfer,details:['Sunday · 14:00–16:00, doors open at 13:45','Community studio, west entrance · 12 places']},
      'Click Layout and fit these longer details into Phone view. Keep the reservation action within reach.',
      'Click Layout in Edit design, choose Adaptive, and open Phone. Look at the longer event details.',
      {layout:'fixed',padding:36,measure:68,buttonHeight:28},
      {layout:'adaptive',padding:18,measure:44,buttonHeight:48},
      ['Can you read the longer details and reach the Button without a wide card?','Try less outer space in Spacing and a narrower width in Text. Keep Button comfortably tall.','Fine-tune: padding 16–24 px, text width 36–52 ch, button height 44–56 px. Keep Adaptive selected and recheck Phone.'])
  },
  {
    id:'states',number:6,title:'Help people recover without starting over',summary:'Explain a failure, preserve the draft, and provide a working retry.',minutes:8,
    focus:['inlineError','preserveInput','recovery'],
    principle:'An error should explain what happened, retain useful work, and offer the next action.',
    related:['validation-recovery','system-recovery','async-states'],
    practice:exercise(workshop,
      'Click Form to improve error recovery. Switch to Try it, enter sample details, test failure, and retry.',
      'Click Form in Edit design to choose what happens after failure. Then use Try it to test a reservation.',
      {inlineError:false,preserveInput:false,recovery:false},
      {inlineError:true,preserveInput:true,recovery:true},
      ['After a failed reservation, can you tell what happened and what to do next?','In Form, show the error, keep the entered details, and offer Retry.','After your final edit, switch to Try it. Enter sample details, trigger failure, then complete Retry.']),
    challenge:exercise({...transfer,note:'A confirmation means your place is held. A failed request should keep your details so you can try again.'},
      'Click Form and keep the entered details when a request fails. Use Try it to complete a successful Retry.',
      'Click Form in Edit design. Check what stays after failure and how someone can try again.',
      {inlineError:true,preserveInput:false,recovery:false},
      {inlineError:true,preserveInput:true,recovery:true},
      ['Try a failure. Did the name and email survive?','Keep the entered details and offer Retry alongside the error message.','Enable all three Form recovery choices. After your last edit, use Try it to test failure and complete Retry again.'])
  },
  {
    id:'motion',number:7,title:'Let motion explain a change',summary:'Keep feedback brief and provide a reduced-motion result.',minutes:6,
    focus:['motionStyle','duration','respectReduced'],
    principle:'Motion can connect a change to its result. Its meaning must remain available with reduced motion.',
    related:['reduced-motion','easing-lab','micro-feedback'],
    practice:exercise(workshop,
      'Click Motion and choose a brief transition. Use Try it to play it and test reduced motion.',
      'Click Motion in Edit design and pick a transition. Switch to Try it to watch your choice.',
      {motionStyle:'bounce',duration:760,respectReduced:false},
      {motionStyle:'fade',duration:180,respectReduced:true},
      ['Does the movement help you notice the confirmation, or distract from it?','Compare Fade and Slide. Choose a shorter duration and enable reduced-motion support.','Use Fine-tune for 120–240 ms. After your last edit, use Try it to play the transition and test Reduced.']),
    challenge:exercise(transfer,
      'Click Motion and keep this confirmation brief. Use Try it to check normal and reduced motion.',
      'Click Motion in Edit design. Try a different transition, then watch both versions in Try it.',
      {motionStyle:'bounce',duration:920,respectReduced:false},
      {motionStyle:'slide',duration:160,respectReduced:true},
      ['The description is longer. Does its confirmation need more movement?','Try Fade or Slide with a short duration. Keep reduced-motion support enabled.','Fine-tune to 100–220 ms. In Try it, play the transition and test Reduced after your last change.'])
  },
  {
    id:'composition',number:8,title:'Put the story in a useful order',summary:'Place the purpose and important conditions before the commitment.',minutes:7,
    focus:['order','primaryStyle','sectionGap'],
    principle:'A useful reading order explains the invitation and its conditions before asking someone to commit.',
    related:['editorial-layout','onboarding-flow','form-fields'],
    practice:exercise(workshop,
      'Click Sections. Drag the blocks so the invitation and its conditions come before Booking, or use the move arrows.',
      'In Edit design, click Sections. Drag Intro to the top, or move it with the arrows.',
      {order:['booking','note','details','intro'],primaryStyle:'text',sectionGap:8},
      {order:['intro','details','note','booking'],primaryStyle:'solid',sectionGap:24},
      ['What should someone know before reaching Booking?','Keep Intro first and Booking last. Drag Details and Note between them, in either order.','Choose a filled or outlined Button. In Spacing → Fine-tune, use 16–36 px section gaps, at least twice the group gap.']),
    challenge:exercise({...transfer,note:'This session uses a shared studio. Please arrive before the start; late entry interrupts the group. Your booking is confirmed after the form succeeds.'},
      'Click Sections and put the arrival note before Booking. Drag the blocks or use the move arrows.',
      'Click Sections in Edit design. Move the arrival note where someone will read it before reserving.',
      {order:['details','booking','intro','note'],primaryStyle:'text',sectionGap:12},
      {order:['intro','note','details','booking'],primaryStyle:'outline',sectionGap:24},
      ['Could someone reach Booking before noticing the arrival condition?','Put Intro first. Keep both Details and Note before Booking; either middle order works.','Choose a filled or outlined Button. Use Spacing → Fine-tune for 16–36 px section gaps, at least twice the group gap.'])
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
      'Click Sections to arrange the invitation. Style each component, check Phone, then test failure and Retry in Try it.',
      'Start with Sections in Edit design. Drag Intro to the top, or use the arrows. Then choose a style for Heading.',
      {titleSize:20,bodySize:18,lineHeight:1.15,measure:74,padding:12,groupGap:24,sectionGap:12,ink:'#a3a3a3',primaryStyle:'text',layout:'fixed',buttonHeight:32,inlineError:false,preserveInput:false,recovery:false,motionStyle:'bounce',duration:640,respectReduced:false,order:['booking','note','intro','details']},
      {titleSize:34,bodySize:18,lineHeight:1.6,measure:48,padding:24,groupGap:10,sectionGap:24,ink:'#171717',primaryStyle:'solid',layout:'adaptive',buttonHeight:48,motionStyle:'fade',duration:180,respectReduced:true,order:['intro','details','note','booking']},
      ['Start with Sections, Heading, and Text. Make the invitation easy to understand before Booking.','Check Spacing and Button next. Keep the access note before Booking and enable the Form recovery choices.','Use Check to find what still needs work, and Fine-tune for precise values. After your last edit, check Phone and use Try it for failure and Retry.']),
    challenge:exercise({
      eyebrow:'EVENING PHOTO WALK · RSVP',title:'Blue-hour photo walk by the river',
      description:'Follow the changing evening light along the riverside and practice composing reflections, silhouettes, and quiet street scenes. Bring a camera or phone with enough battery for the whole walk.',
      details:['Sunday · 17:30–19:30, meet ten minutes early','Riverside café, north entrance · 10 places'],
      note:'The route is step-free but becomes dim after sunset. Bring a small light and a warm layer. Weather changes will be sent to confirmed participants before the walk.'
    },
      'Click Text and style the longer invitation. Arrange Sections, check Phone, then test failure and Retry in Try it.',
      'Click Text in Edit design. Choose a readable style for this longer invitation, then adjust the other components.',
      {titleSize:18,bodySize:18,lineHeight:1.2,measure:78,padding:36,groupGap:20,sectionGap:8,ink:'#a3a3a3',primaryStyle:'text',layout:'fixed',buttonHeight:28,inlineError:false,preserveInput:false,recovery:false,motionStyle:'bounce',duration:840,respectReduced:false,order:['note','booking','details','intro']},
      {titleSize:30,bodySize:17,lineHeight:1.65,measure:44,padding:20,groupGap:8,sectionGap:24,ink:'#525252',primaryStyle:'outline',layout:'adaptive',buttonHeight:48,motionStyle:'slide',duration:160,respectReduced:true,order:['intro','note','details','booking']},
      ['Read the longer Text. Try a narrower line width or a slightly smaller Heading.','Use Sections to keep the evening conditions before Booking. Then check Button, Layout, and Form.','Use Check for the remaining changes and Fine-tune for precise values. Recheck Phone, failure, and Retry after your last edit.'])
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
