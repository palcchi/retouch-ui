// Retouch UI original material. See LICENSE and ATTRIBUTION.md.
// Authored, event-driven teaching. This module never edits or awards progress.
import {getCourseLesson,isValidCourseModel,evaluateExercise,courseEvidenceKeys} from './course-data.js';

const fieldInfo = {
  titleSize:{component:'Heading',label:'Heading size',observation:'Read the title beside the description. Does the invitation lead without crowding the card?'},
  bodySize:{component:'Text',label:'Body size',observation:'Read a complete sentence, then compare its emphasis with the heading.'},
  lineHeight:{component:'Text',label:'Line spacing',observation:'Follow one line into the next. Look for crowding or gaps that break the paragraph.'},
  measure:{component:'Text',label:'Text width',observation:'Read the longer sentences and watch where they wrap at this width.'},
  padding:{component:'Spacing',label:'Outer padding',observation:'Look at the room inside the card’s edges without losing space for its words and controls.'},
  groupGap:{component:'Spacing',label:'Within a group',observation:'Look at the date and location. Do they read as related details?'},
  sectionGap:{component:'Spacing',label:'Between sections',observation:'Compare these pauses with the smaller gaps inside each section.'},
  ink:{component:'Text',label:'Text color',observation:'Compare the smallest useful words against the white card.'},
  primaryStyle:{component:'Button',label:'Button style',observation:'Find the next action at a glance and compare its boundary with the surrounding text.'},
  layout:{component:'Layout',label:'Small-screen layout',observation:'Open Phone and inspect how the fields and event details fit.'},
  buttonHeight:{component:'Button',label:'Button height',observation:'Look at the action in Phone view and consider the space available to tap it.'},
  inlineError:{component:'Form',label:'Show specific inline feedback',observation:'Use Test failure in Try it to see what the person is told.'},
  preserveInput:{component:'Form',label:'Keep entered details',observation:'Use Test failure, then inspect the name and email fields before continuing.'},
  recovery:{component:'Form',label:'Offer a retry action',observation:'After a failure, look for a way to continue without starting the form over.'},
  motionStyle:{component:'Motion',label:'Confirmation movement',observation:'Replay the confirmation and notice whether the movement helps you find the result.'},
  duration:{component:'Motion',label:'Duration',observation:'Replay the confirmation after this adjustment to observe its timing.'},
  respectReduced:{component:'Motion',label:'Respect reduced motion',observation:'Run Test reduced motion in Try it and compare the final confirmation.'},
  order:{component:'Sections',label:'Reading order',observation:'Read from the top. The invitation and useful conditions should come before the commitment.'}
};

// Each stage has its own case. Problems describe the authored starting design,
// not a judgment about a learner's restored or already edited draft.
const briefs = {
  hierarchy:{
    practice:[
      'You’re helping a studio invite people to a design workshop. In the starting card, the title and description compete, and the reservation action is easy to miss.',
      'Make the session, its purpose, and the next step easy to distinguish.',
      'titleSize','Select the heading. Move Heading size a little and compare it with the description.'
    ],
    challenge:[
      'The next studio session has a longer invitation about dashboard design. Its starting title barely leads the description, so a visitor has to work to find the main message.',
      'Give the longer invitation a clear first read while keeping the explanation and reservation action useful.',
      'titleSize','Select the heading. Move its size slider in both directions and watch where the longer title wraps.'
    ]
  },
  spacing:{
    practice:[
      'A visitor is scanning the workshop’s date and location before deciding. The starting card spreads related details apart while separate sections sit close together.',
      'Use space to show which details belong together and where a new section begins.',
      'groupGap','Select Spacing. Move Within a group and watch the session details before adjusting the larger gaps.'
    ],
    challenge:[
      'This second invitation needs a more compact frame. The starting card leaves wide empty edges around its content while its group and section gaps compete.',
      'Keep the invitation compact while making the relationships between its groups easy to follow.',
      'padding','Select Spacing. Move Outer padding and compare how much room remains for the content.'
    ]
  },
  typography:{
    practice:[
      'A visitor needs to read the workshop description before reserving. The starting paragraph uses small text, tight lines, and a generous line-width limit.',
      'Make a complete paragraph comfortable to read through a balance of size, line spacing, and width.',
      'bodySize','Select Text. Start with Body size and read one full sentence before moving the other sliders.'
    ],
    challenge:[
      'The dashboard workshop has a longer description. Its starting text is compact and its line-width limit is wide, making the paragraph a useful reading test.',
      'Shape the longer description into a readable column with enough space between its lines.',
      'measure','Select Text. Move Text width and watch the longer sentences wrap, then compare their line spacing.'
    ]
  },
  contrast:{
    practice:[
      'Visitors need the workshop details and a recognizable way to reserve. The starting card uses light ink and a text-only reservation action on white.',
      'Keep the essential words readable and give the reservation action a visible boundary.',
      'ink','Select Text. Compare the ink choices against the white card before inspecting Button.'
    ],
    challenge:[
      'This invitation includes an access note that people need before deciding to attend. The starting card gives that note the same light ink as the rest of the copy.',
      'Keep the access information readable and make the reservation action easy to identify.',
      'ink','Select the access note. Compare its ink with the description, then look at the button’s boundary.'
    ]
  },
  responsive:{
    practice:[
      'Someone is reserving a workshop place from a phone. The starting card keeps two fixed columns, generous padding, and a short reservation button.',
      'Keep the details, fields, and main action usable when the available width becomes narrow.',
      'layout','Select Layout and open Phone. Compare how the two layouts handle the fields before adjusting the spacing.'
    ],
    challenge:[
      'A phone user needs to read longer arrival and location details. The starting card still has a fixed layout and leaves little room for the content.',
      'Fit the longer details into the narrow view while keeping the reservation action within reach.',
      'layout','Select Layout and open Phone. Read the longer event details as you compare the available layouts.'
    ]
  },
  states:{
    practice:[
      'A visitor has entered a name and email, but the reservation request fails. The starting behavior gives generic feedback, clears the details, and offers no retry action.',
      'Explain the failure, keep useful input, and provide a working way to recover.',
      'inlineError','Select Form. Inspect its recovery choices, then use Test failure in Try it to see the result.'
    ],
    challenge:[
      'The next form already explains a failed request. Its starting behavior still clears the entered details and leaves the visitor without a retry action.',
      'Let someone recover from a failed reservation without re-entering the same details.',
      'preserveInput','Select Form. Look at what happens to the entered details before testing the full recovery sequence.'
    ]
  },
  motion:{
    practice:[
      'A visitor needs to notice the reservation confirmation. The starting transition makes a large, slow bounce, and its reduced-motion exercise setting is off.',
      'Make the change easy to follow while keeping the final result available in the reduced-motion test.',
      'duration','Select Motion. Move Duration, then replay the confirmation to observe the timing.'
    ],
    challenge:[
      'This longer invitation still needs a clear confirmation. Its starting transition has an extended bounce that can compete with reading the result.',
      'Keep confirmation feedback brief and compare its ordinary and reduced-motion results.',
      'duration','Select Motion. Adjust Duration and replay the result before comparing a different movement.'
    ]
  },
  composition:{
    practice:[
      'The starting card asks for a reservation before introducing the workshop. Its useful details and conditions arrive in an order that makes the decision harder to follow.',
      'Explain the invitation and its conditions before asking someone to commit.',
      'order','Select Sections. Read the blocks in order, then move one with its handle or the arrow buttons.'
    ],
    challenge:[
      'This workshop has an arrival condition that matters to the group. In the starting card, the visitor reaches Booking before seeing that condition or the invitation.',
      'Put the purpose and arrival information where someone can read them before reserving.',
      'order','Select Sections. Find the arrival note and consider where it belongs before moving any blocks.'
    ]
  },
  capstone:{
    practice:[
      'You’re preparing a photo-walk invitation for people using a camera or phone. The starting design mixes weak hierarchy, an awkward order, a fixed layout, and unhelpful failure behavior.',
      'Create a readable invitation that explains the walk, fits a phone, and supports recovery from a failed reservation.',
      'titleSize','Select Heading to establish a first read. Then use the component chooser to work through the rest of the invitation.'
    ],
    challenge:[
      'An evening riverside photo walk has a longer description and conditions about darkness, warmth, and weather. The starting design makes those details compete with the reservation task.',
      'Make the evening conditions easy to understand, keep the narrow layout usable, and complete a dependable reservation recovery.',
      'measure','Select Text. Read the longer description as you adjust its width, then inspect the other components.'
    ]
  }
};

const relatedChecks = {
  titleSize:['titleSize','type-ratio'],bodySize:['bodySize','type-ratio'],lineHeight:['lineHeight'],measure:['measure'],
  padding:['padding'],groupGap:['groupGap','sectionGap'],sectionGap:['sectionGap'],ink:['contrast'],
  primaryStyle:['primaryStyle'],layout:['layout'],buttonHeight:['buttonHeight'],inlineError:['inlineError'],
  preserveInput:['preserveInput'],recovery:['recovery'],motionStyle:['motionStyle'],duration:['duration'],
  respectReduced:['respectReduced'],order:['intro-first','conditions-before-booking']
};
const criterionKeys = {'type-ratio':'titleSize',contrast:'ink','intro-first':'order','conditions-before-booking':'order'};
const checkAdvice = {
  titleSize:'The title size is outside this brief’s range. Adjust Heading size while comparing it with the description.',
  'type-ratio':'The title does not yet lead the body text strongly enough for this brief. Compare Heading and Text before checking again.',
  bodySize:'The supporting copy is outside this brief’s size range. Move Body size in Text and read a complete sentence.',
  lineHeight:'The line spacing is outside this brief’s range. Move Line spacing and follow one line into the next.',
  measure:'The text-width limit is outside this brief’s range. Move Text width and compare where the longer sentences wrap.',
  padding:'The outer padding is outside this brief’s range. Compare the room inside the edges with the room left for content.',
  groupGap:'The gap within a group is outside this brief’s range. Look at which event details should stay together.',
  sectionGap:'The spacing relationship needs another look. Compare Between sections with Within a group so each section has a clear pause.',
  contrast:'The essential text does not yet meet this brief’s contrast target on white. Compare the ink choices in Text.',
  primaryStyle:'The current button style does not meet this brief. Compare its emphasis and boundary with the other choices.',
  layout:'The form is still set to a fixed layout. In Phone, compare how the available layouts handle the fields and details.',
  buttonHeight:'The button height is outside this brief’s range. Adjust Button height and inspect the usable area in Phone view.',
  inlineError:'The form still uses generic failure feedback. Review its feedback choice before testing the failed request again.',
  preserveInput:'The current form setting clears entered details after failure. Review Keep entered details before repeating the test.',
  recovery:'The current form setting has no retry action. Review Offer a retry action, then test the complete recovery sequence.',
  motionStyle:'The current movement does not meet this brief. Compare a smaller transition and replay the confirmation.',
  duration:'The duration is outside this brief’s range. Move Duration and replay the confirmation to compare its timing.',
  respectReduced:'Respect reduced motion is off. Review that setting, then compare the reduced-motion result.',
  'intro-first':'The invitation does not yet introduce the task first. Read the card from the top and reconsider its opening section.',
  'conditions-before-booking':'Booking appears before useful details or conditions. Move that information before the form so a visitor can decide first.',
  viewedPhone:'The current design still needs a Phone check. Open Phone after your latest edit, then read the details and find the reservation button.',
  testedFailure:'The current recovery settings still need a failure test. Use Test failure in Try it and inspect the message and entered details.',
  testedRetry:'The recovery sequence is not complete for this design. After a failed request, use Try again and wait for confirmation.',
  playedMotion:'The current transition still needs a replay. Use Replay confirmation in Try it to observe the result.',
  testedReduced:'The current transition still needs its reduced-motion test. Use Test reduced motion and compare the final confirmation.'
};
const valueNames = {
  ink:{'#171717':'Near black','#525252':'Medium gray','#a3a3a3':'Light gray'},
  primaryStyle:{solid:'Solid',outline:'Outline',text:'Text only'},
  layout:{adaptive:'Adaptive',fixed:'Keep two fixed columns'},
  motionStyle:{fade:'Fade',slide:'Small slide',bounce:'Large bounce'}
};
const sameValue=(left,right)=>Array.isArray(left)&&Array.isArray(right)
  ? left.length===right.length&&left.every((value,index)=>value===right[index]) : left===right;
const record=value=>value&&typeof value==='object'&&!Array.isArray(value);

function resolveLesson(lessonId,stage) {
  const lesson=getCourseLesson(lessonId);
  return lesson&&['practice','challenge'].includes(stage)&&briefs[lessonId]?.[stage]?lesson:null;
}
function selectAction(key,lesson) {
  if(!lesson.focus.includes(key)||!fieldInfo[key])return null;
  return {type:'select',label:'Select '+fieldInfo[key].component,key,mode:'edit'};
}
const checkAction=()=>({type:'check',label:'Check with Pip'});
function actionFor(check,lesson) {
  if(!check)return checkAction();
  if(check.id==='viewedPhone')return {type:'viewport',label:'Open Phone',viewport:'phone'};
  const trials={testedFailure:['inlineError','Show failure test'],testedRetry:['recovery','Show recovery'],playedMotion:['duration','Show replay controls'],testedReduced:['respectReduced','Show reduced-motion test']};
  if(trials[check.id]){
    const [key,label]=trials[check.id];
    return {type:'mode',label,mode:'try',key};
  }
  return selectAction(criterionKeys[check.id]||check.id,lesson);
}

/** A fresh brief for one authored stage. Locations describe the focus workspace. */
export function getCourseBrief(lessonId,stage='practice',{compact=false}={}) {
  const lesson=resolveLesson(lessonId,stage);
  if(!lesson)return null;
  const [caseText,goal,key,firstActionText]=briefs[lessonId][stage];
  const {type,...firstAction}=selectAction(key,lesson);
  if(lessonId==='responsive')firstAction.viewport='phone';
  return {
    id:lessonId+'/'+stage,case:caseText,goal,firstAction,firstActionText,
    menus:[
      {id:'components',label:'Components',description:(compact?'In the bottom bar':'In the right panel')+', Components opens the selected part’s sliders and choices. You can also select that part directly in the card.'},
      {id:'pip',label:'Pip',description:'Pip explains the case, goal, and next step. Open it again whenever you need the brief or a hint.'},
      {id:'check',label:'Check',description:'Check compares your current work with the brief and explains the next adjustment. It leaves the design decisions to you.'},
      {id:'try',label:'Try it',description:'Try it is above the card. Use it for the form and feedback tests; Edit design returns to selecting components.'}
    ]
  };
}

function selectionMessage(key) {
  const field=fieldInfo[key];
  if(key==='order')return 'Sections selected. Drag a handle or use the move arrows, then read the card from top to bottom.';
  const control=['ink','primaryStyle','layout','motionStyle'].includes(key)?'Compare the choices. '
    : ['inlineError','preserveInput','recovery','respectReduced'].includes(key)?'Inspect '+field.label+'. '
    : 'Move '+field.label+'. ';
  return field.component+' selected. '+control+field.observation;
}
function editObservation(key,model,previousModel,changedKeys) {
  if(changedKeys.length>1)return {tag:'multiple',text:'Several design settings changed together.'};
  if(!previousModel)return {tag:'observe',text:'You’re adjusting '+fieldInfo[key].label+'.'};
  const value=model[key],previous=previousModel[key];
  if(typeof value==='number'){
    const up=value>previous,tag=up?'increase':'decrease';
    const words={
      titleSize:'The heading is '+(up?'larger':'smaller')+' now.',
      bodySize:'The body text is '+(up?'larger':'smaller')+' now.',
      lineHeight:'The lines are '+(up?'farther apart':'closer together')+' now.',
      measure:'The text-width limit is '+(up?'wider':'narrower')+' now.',
      padding:'The outer padding is '+(up?'larger':'smaller')+' now.',
      groupGap:'The gap within each group is '+(up?'larger':'smaller')+' now.',
      sectionGap:'The gaps between sections are '+(up?'larger':'smaller')+' now.',
      buttonHeight:'The button-height setting is '+(up?'larger':'smaller')+' now.',
      duration:'The duration is '+(up?'longer':'shorter')+' now.'
    };
    return {tag,text:words[key]};
  }
  if(typeof value==='boolean')return {tag:value?'on':'off',text:fieldInfo[key].label+' is '+(value?'on':'off')+'.'};
  if(key==='order')return {tag:model.order.join('-'),text:'The sections have a new reading order.'};
  return {tag:value,text:fieldInfo[key].label+' is now '+valueNames[key][value]+'.'};
}

function nextAfterEvidence(key,checks) {
  const priorities={
    testedFailure:['inlineError','preserveInput','recovery','testedRetry'],testedRetry:[],
    viewedPhone:['layout','padding','measure','buttonHeight'],
    playedMotion:['motionStyle','duration','respectReduced','testedReduced'],
    testedReduced:['respectReduced','motionStyle','duration','playedMotion']
  };
  return priorities[key].map(id=>checks.find(check=>check.id===id&&!check.passed)).find(Boolean)
    || checks.find(check=>!check.passed);
}
function evidenceMessage(key,next) {
  const observed={
    testedFailure:'The failure test finished. Inspect the message and entered details.',
    testedRetry:'The retry reached confirmation.',
    viewedPhone:'Phone view was opened for this design.',
    playedMotion:'The replay finished.',
    testedReduced:'The reduced-motion test finished.'
  };
  return observed[key]+' '+(next?checkAdvice[next.id]:'Use Check to review the complete design when you’re ready.');
}

/**
 * Call edit after a settled native change, not for every slider input event.
 * Evidence events name newly observed keys; previousEvidence can supply the
 * same delta when keys are omitted. A caller may deduplicate by returned id.
 * result is a caller snapshot only: fresh authored checks remain authoritative.
 * No DOM, timers, storage, model writes, or evidence/progress awards occur here.
 */
export function getCourseGuidance({lessonId,stage='practice',event,model,previousModel,evidence={},previousEvidence,result}={}) {
  const lesson=resolveLesson(lessonId,stage);
  if(!lesson||!record(event)||!isValidCourseModel(model))return null;
  const observed=record(evidence)?evidence:{};
  const current=evaluateExercise(lessonId,stage,model,observed);
  const guidance=(suffix,message,{mood='curious',action=null}={})=>({id:lessonId+'/'+stage+'/'+suffix,message,mood,action});
  const validKey=key=>typeof key==='string'&&lesson.focus.includes(key)&&Object.hasOwn(fieldInfo,key);
  if(event.type==='select'){
    if(!validKey(event.key))return null;
    return guidance('select/'+event.key,selectionMessage(event.key));
  }
  if(event.type==='edit'){
    const previous=isValidCourseModel(previousModel)?previousModel:null;
    const actual=previous?lesson.focus.filter(key=>!sameValue(previous[key],model[key])):[];
    if(previous&&!actual.length)return null;
    const requested=[event.key,...(Array.isArray(event.keys)?event.keys:[])].filter(validKey);
    const changed=previous?actual:requested;
    const key=requested.find(field=>changed.includes(field))||changed[0];
    if(!validKey(key))return null;
    const related=current.checks.find(check=>!check.passed&&relatedChecks[key].includes(check.id));
    const next=related||current.checks.find(check=>!check.passed);
    const observation=editObservation(key,model,previous,changed);
    const message=observation.text+' '+(related?checkAdvice[related.id]:fieldInfo[key].observation);
    return guidance('edit/'+key+'/'+observation.tag+'/'+(related?.id||'observe'),message,{action:actionFor(next,lesson)});
  }
  if(event.type==='evidence'){
    const prior=record(previousEvidence)?previousEvidence:null;
    const requested=Array.isArray(event.keys)?event.keys:event.key?[event.key]:prior?courseEvidenceKeys:[];
    const relevant={viewedPhone:lesson.focus.includes('layout'),testedFailure:lesson.focus.includes('inlineError'),testedRetry:lesson.focus.includes('recovery'),playedMotion:lesson.focus.includes('duration'),testedReduced:lesson.focus.includes('respectReduced')};
    const newlyObserved=requested.filter(key=>courseEvidenceKeys.includes(key)&&relevant[key]&&observed[key]===true&&prior?.[key]!==true);
    const key=['testedRetry','testedReduced','playedMotion','testedFailure','viewedPhone'].find(key=>newlyObserved.includes(key)&&(key!=='testedRetry'||observed.testedFailure===true));
    if(!key)return null;
    const next=nextAfterEvidence(key,current.checks);
    return guidance('evidence/'+key+'/'+(next?.id||'ready'),evidenceMessage(key,next),{mood:key==='testedRetry'?'happy':'curious',action:actionFor(next,lesson)});
  }
  if(event.type==='check'){
    // Never trust a stale passed snapshot supplied by the shell.
    if(current.passed){
      const message=stage==='practice'
        ? 'Your checked design meets this brief. Compare it with Before, then carry the same idea into the challenge.'
        : lessonId==='capstone'
          ? 'Your checked invitation meets this final brief. Compare it with Before and notice how content, layout, and recovery work together.'
          : 'Your checked design meets this brief. Explain which change helped the reader, then continue when you’re ready.';
      return guidance('check/passed',message,{mood:'celebrate'});
    }
    const next=current.checks.find(check=>!check.passed);
    return next?guidance('check/'+next.id,checkAdvice[next.id]||'Review the current design against this brief, then check again.',{action:actionFor(next,lesson)}):null;
  }
  return null;
}
