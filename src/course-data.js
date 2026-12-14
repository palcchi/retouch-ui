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
      'Give the title a clear lead while keeping the description readable. Make Reserve a place the strongest action.',
      'I’m Pip. Start by looking for the first thing your eye notices. Make the invitation lead, then let its explanation support it.',
      {titleSize:20,bodySize:18,primaryStyle:'text'},
      {titleSize:32,bodySize:18,primaryStyle:'solid'},
      ['Which words explain the purpose before someone reaches the form?','Increase the difference between the title and body, then give the main action a filled treatment.','Try a title from 28–40 px and body text from 16–20 px. The title should be at least 1.5 times the body size.']),
    challenge:exercise(transfer,
      'Give this longer title a clear lead without making it dominate the card. Keep the body readable and the reservation action strong.',
      'The content is longer now. Use the same hierarchy principle with a slightly more restrained heading.',
      {titleSize:22,bodySize:20,primaryStyle:'outline'},
      {titleSize:30,bodySize:18,primaryStyle:'solid'},
      ['Read the title and first sentence as a pair. Which one should lead?','The main action can stay strong even when the title becomes slightly smaller.','Use a 26–36 px title with 16–20 px body text and a title-to-body ratio of at least 1.4.'])
  },
  {
    id:'spacing',number:2,title:'Make space show relationships',summary:'Use smaller gaps within a group and larger gaps between groups.',minutes:6,
    focus:['padding','groupGap','sectionGap'],
    principle:'Proximity explains which details belong together. Space between sections should be stronger than space inside a section.',
    related:['spacing-grid','gestalt-lab'],
    practice:exercise(workshop,
      'Give the card comfortable edges, keep each group compact, and make the separation between sections clear.',
      'I’ve made the gaps compete with one another. Give related details a closer relationship than separate sections.',
      {padding:12,groupGap:24,sectionGap:12},
      {padding:28,groupGap:10,sectionGap:28},
      ['Compare the gaps inside the event details with the gaps around the whole section.','Bring related items closer together before increasing every gap.','Use 24–32 px of padding, 8–12 px within groups, and 20–36 px between sections. Section gaps should be at least twice the group gap.']),
    challenge:exercise(transfer,
      'Make a denser invitation feel organized. Keep useful space between groups while using less outer padding.',
      'This version needs a more compact frame. Compact can still mean clearly grouped.',
      {padding:36,groupGap:20,sectionGap:12},
      {padding:20,groupGap:8,sectionGap:24},
      ['Find one group whose members should be read together.','Reduce the outside padding without making section gaps and group gaps equal.','Use 16–24 px of padding, 8–12 px within groups, and 20–32 px between sections, with at least a two-to-one gap relationship.'])
  },
  {
    id:'typography',number:3,title:'Make the invitation comfortable to read',summary:'Balance body size, line spacing, and line length.',minutes:7,
    focus:['bodySize','lineHeight','measure'],
    principle:'Comfortable reading depends on the relationship between type size, line spacing, and line length.',
    related:['type-scale','study-type'],
    practice:exercise(workshop,
      'Make the workshop description easy to read across several lines without turning it into a very wide paragraph.',
      'Read the description as a sentence. Adjust its rhythm as well as the size of its letters.',
      {bodySize:12,lineHeight:1.1,measure:78},
      {bodySize:18,lineHeight:1.6,measure:50},
      ['If your eye loses the next line, examine both the line gap and the width.','Increase the body size, open the line spacing, and shorten the measure.','For this card, use 16–20 px body text, 1.45–1.75 line height, and a 42–60 ch measure.']),
    challenge:exercise(transfer,
      'Make the longer explanation readable in a more compact text column.',
      'The new description has more to say. Keep its line length controlled while giving each line enough room.',
      {bodySize:14,lineHeight:1.2,measure:70},
      {bodySize:17,lineHeight:1.65,measure:46},
      ['Check whether the longer copy feels crowded or stretched.','A slightly narrower column can help the longer description stay together.','Use 16–18 px body text, 1.5–1.8 line height, and a 38–54 ch measure for this version.'])
  },
  {
    id:'contrast',number:4,title:'Keep the essential words readable',summary:'Choose readable ink and a clear action boundary.',minutes:5,
    focus:['ink','primaryStyle'],
    principle:'Essential text needs enough contrast against its surface. An action also needs a visible shape or boundary.',
    related:['contrast-lab','semantic-colors'],
    practice:exercise(workshop,
      'Choose ink that reaches at least 4.5:1 against this white card. Keep a visible filled or outlined reservation button.',
      'Quiet text can still be readable. Compare the ink choices, then give the main action a clear boundary.',
      {ink:'#a3a3a3',primaryStyle:'text'},
      {ink:'#525252',primaryStyle:'outline'},
      ['Start with the small description and the event details. Can you read them comfortably?','The two darker ink choices both work on this white surface.','The measured target here is 4.5:1. A filled or outlined button is accepted; its color alone does not need to carry the action.']),
    challenge:exercise({...transfer,note:'Access is step-free. Tell us about any access needs when you reserve; we will confirm the arrangements with you.'},
      'Keep the longer explanation and access note readable. Make the reservation action easy to identify.',
      'The note now carries useful access information. It deserves the same readable ink as the rest of the invitation.',
      {ink:'#a3a3a3',primaryStyle:'text',bodySize:17},
      {ink:'#171717',primaryStyle:'solid',bodySize:17},
      ['Read the access note before changing the button.','A softer dark gray is valid if it still meets the measured contrast target.','Choose either darker ink and give the action a solid or outline treatment. These checks concern this white specimen, not an entire product’s accessibility.'])
  },
  {
    id:'responsive',number:5,title:'Make the same form work on a phone',summary:'Adapt the layout and keep its controls usable at a narrow width.',minutes:7,
    focus:['layout','padding','measure','buttonHeight'],
    principle:'A responsive composition preserves the task when space changes. Check the narrow result rather than assuming it fits.',
    related:['responsive-lab','target-size-lab'],
    practice:exercise(workshop,
      'Use an adaptive layout, retain comfortable text and controls, and open the phone preview before checking your work.',
      'The content should belong to the available space. Adjust the card, then inspect the phone view yourself.',
      {layout:'fixed',padding:40,measure:76,buttonHeight:32},
      {layout:'adaptive',padding:20,measure:48,buttonHeight:48},
      ['Does the card respond to the viewport, or keep asking for the same width?','Choose Adaptive, then reduce excess padding and give the button a comfortable height.','Use 16–28 px padding, a 40–60 ch measure, and a 44–56 px button. Open Phone after your latest change.']),
    challenge:exercise({...transfer,details:['Sunday · 14:00–16:00, doors open at 13:45','Community studio, west entrance · 12 places']},
      'Fit the longer event details into the phone composition while preserving the complete reservation flow.',
      'Longer details are a useful stress test. Check the actual phone view after choosing the layout and spacing.',
      {layout:'fixed',padding:36,measure:68,buttonHeight:28},
      {layout:'adaptive',padding:18,measure:44,buttonHeight:48},
      ['The event details should remain part of the same reading flow.','Use a narrower measure and a compact outer frame, then inspect Phone again.','Use Adaptive, 16–24 px padding, a 36–52 ch measure, and a 44–56 px button. The phone check is required.'])
  },
  {
    id:'states',number:6,title:'Help people recover without starting over',summary:'Explain a failure, preserve the draft, and provide a working retry.',minutes:8,
    focus:['inlineError','preserveInput','recovery'],
    principle:'An error should explain what happened, retain useful work, and offer the next action.',
    related:['validation-recovery','system-recovery','async-states'],
    practice:exercise(workshop,
      'Keep the reservation details through a simulated failure, explain it beside the form, and complete a successful retry.',
      'Enter a sample name and email, then test the failure. Notice whether the interface helps you continue.',
      {inlineError:false,preserveInput:false,recovery:false},
      {inlineError:true,preserveInput:true,recovery:true},
      ['After a failed reservation, what would you need to know before trying again?','Enable inline feedback, retain the entered values, and give the form a retry action.','Test failure after your latest design change, then retry successfully. Enabling the three settings alone does not finish this exercise.']),
    challenge:exercise({...transfer,note:'A confirmation means your place is held. A failed request should keep your details so you can try again.'},
      'Repair this reservation’s failure path and demonstrate that a person can retry with their entered details intact.',
      'The invitation has changed, but the recovery promise is the same: preserve the work and make the next action clear.',
      {inlineError:true,preserveInput:false,recovery:false},
      {inlineError:true,preserveInput:true,recovery:true},
      ['A visible error is only one part of recovery. Check what happened to the entered details.','Make retry available without forcing the person to fill out the form again.','Enable all three recovery settings, trigger a failure, then complete Retry. Evidence from before a design edit must be tested again.'])
  },
  {
    id:'motion',number:7,title:'Let motion explain a change',summary:'Keep feedback brief and provide a reduced-motion result.',minutes:6,
    focus:['motionStyle','duration','respectReduced'],
    principle:'Motion can connect a change to its result. Its meaning must remain available with reduced motion.',
    related:['reduced-motion','easing-lab','micro-feedback'],
    practice:exercise(workshop,
      'Give the reservation feedback a brief fade or slide. Play it once, then test its reduced-motion result.',
      'Watch the result, not just the movement. Choose a transition that helps you recognize the changed state.',
      {motionStyle:'bounce',duration:760,respectReduced:false},
      {motionStyle:'fade',duration:180,respectReduced:true},
      ['Does the motion acknowledge the reservation or compete with it?','Choose Fade or Slide, shorten its duration, and respect reduced motion.','Use 120–240 ms for this feedback. Play the motion and test Reduced after your latest change.']),
    challenge:exercise(transfer,
      'Keep the longer invitation’s feedback restrained. Verify both its normal and reduced-motion presentation.',
      'Try a different valid transition if you like. The result should stay clear in both presentations.',
      {motionStyle:'bounce',duration:920,respectReduced:false},
      {motionStyle:'slide',duration:160,respectReduced:true},
      ['A longer description does not require a longer animation.','Keep the result stable and reduce unnecessary travel for reduced motion.','Choose Fade or Slide at 100–220 ms, enable reduced-motion support, and run both tests.'])
  },
  {
    id:'composition',number:8,title:'Put the story in a useful order',summary:'Place the purpose and important conditions before the commitment.',minutes:7,
    focus:['order','primaryStyle','sectionGap'],
    principle:'A useful reading order explains the invitation and its conditions before asking someone to commit.',
    related:['editorial-layout','onboarding-flow','form-fields'],
    practice:exercise(workshop,
      'Lead with the invitation. Put the details and cancellation note before the booking form, with clear section separation.',
      'Imagine arriving here for the first time. Arrange the sections so the invitation answers questions before asking for a reservation.',
      {order:['booking','note','details','intro'],primaryStyle:'text',sectionGap:8},
      {order:['intro','details','note','booking'],primaryStyle:'solid',sectionGap:24},
      ['What must someone understand before they can make a useful decision?','Keep Intro first and Booking last. Details and Note can swap if both remain before the form.','A solid or outlined action and 16–36 px section gaps are accepted. Keep section gaps at least twice the group gap.']),
    challenge:exercise({...transfer,note:'This session uses a shared studio. Please arrive before the start; late entry interrupts the group. Your booking is confirmed after the form succeeds.'},
      'Arrange the longer invitation so timing and arrival conditions are understood before the reservation action.',
      'The important note changed. Place it where someone can use it to decide, and keep the form’s purpose clear.',
      {order:['details','booking','intro','note'],primaryStyle:'text',sectionGap:12},
      {order:['intro','note','details','booking'],primaryStyle:'outline',sectionGap:24},
      ['The arrival note changes someone’s decision. Where should it appear?','Lead with the purpose and keep both supporting sections ahead of Booking.','Both middle-section orders are valid. Use a visible action boundary and 16–36 px section gaps, at least twice the group gap.'])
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
      'Build a readable, well-grouped invitation with an adaptive phone layout and a dependable reservation flow. Test Phone, failure, and Retry.',
      'This is a new task. Use the principles together, then test the places where the experience could break.',
      {titleSize:20,bodySize:18,lineHeight:1.15,measure:74,padding:12,groupGap:24,sectionGap:12,ink:'#a3a3a3',primaryStyle:'text',layout:'fixed',buttonHeight:32,inlineError:false,preserveInput:false,recovery:false,motionStyle:'bounce',duration:640,respectReduced:false,order:['booking','note','intro','details']},
      {titleSize:34,bodySize:18,lineHeight:1.6,measure:48,padding:24,groupGap:10,sectionGap:24,ink:'#171717',primaryStyle:'solid',layout:'adaptive',buttonHeight:48,motionStyle:'fade',duration:180,respectReduced:true,order:['intro','details','note','booking']},
      ['Start with the reading order and hierarchy, then refine spacing and type.','Check the quieter details: readable ink, useful button size, and the rain and access note before Booking.','Use the checklist as evidence. After your final edits, open Phone, trigger failure, and complete Retry. Several visual combinations can meet the brief.']),
    challenge:exercise({
      eyebrow:'EVENING PHOTO WALK · RSVP',title:'Blue-hour photo walk by the river',
      description:'Follow the changing evening light along the riverside and practice composing reflections, silhouettes, and quiet street scenes. Bring a camera or phone with enough battery for the whole walk.',
      details:['Sunday · 17:30–19:30, meet ten minutes early','Riverside café, north entrance · 10 places'],
      note:'The route is step-free but becomes dim after sunset. Bring a small light and a warm layer. Weather changes will be sent to confirmed participants before the walk.'
    },
      'Adapt your design to the longer evening invitation. Keep its conditions before Booking and demonstrate the phone and failure-recovery paths.',
      'Use what you learned on a different invitation. Check the actual result and explain one decision when you finish.',
      {titleSize:18,bodySize:18,lineHeight:1.2,measure:78,padding:36,groupGap:20,sectionGap:8,ink:'#a3a3a3',primaryStyle:'text',layout:'fixed',buttonHeight:28,inlineError:false,preserveInput:false,recovery:false,motionStyle:'bounce',duration:840,respectReduced:false,order:['note','booking','details','intro']},
      {titleSize:30,bodySize:17,lineHeight:1.65,measure:44,padding:20,groupGap:8,sectionGap:24,ink:'#525252',primaryStyle:'outline',layout:'adaptive',buttonHeight:48,motionStyle:'slide',duration:160,respectReduced:true,order:['intro','note','details','booking']},
      ['Treat the longer copy and evening conditions as new constraints, not a reason to abandon the structure.','A slightly smaller title or narrower measure can work well. Keep the important note ahead of the form.','Check each criterion, then retest Phone, failure, and Retry after your last design change. Your explanation can describe why you chose one valid solution.'])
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
