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

// Compact copy is authored for the visible cue; the complete teaching remains
// available above and in each exercise's original hints. Arrays stay private.
const compactBriefs = {
  hierarchy:{
    practice:[
      'A studio’s workshop invitation starts with competing text and a reservation action that visitors can easily miss while scanning.',
      'Make the invitation, explanation, and next action easy to distinguish.',
      'Select Heading, then compare its size with the description.',
      ['Move Heading size and compare its emphasis with the paragraph.',
        'Adjust Body size in Text, then choose Solid in Button.',
        'Keep Heading clearly larger than Text; check this brief’s size ranges.']
    ],
    challenge:[
      'A longer dashboard workshop invitation starts with a title that barely stands out, making the main message harder to find.',
      'Give the longer invitation a clear first read and action.',
      'Select Heading and watch the longer title as you resize.',
      ['Compare the longer heading with the paragraph as you resize.',
        'Adjust Body size, then choose Solid to distinguish the next action.',
        'Check this brief’s size ranges while keeping the longer heading clear.']
    ]
  },
  spacing:{
    practice:[
      'The workshop’s starting card separates its date and location while leaving little space between sections, confusing a visitor’s first scan.',
      'Group related details and leave a clear pause between sections.',
      'Select Spacing and compare gaps within and between the groups.',
      ['Reduce Within a group so the event details read together.',
        'Increase Between sections, then inspect Outer padding around the content.',
        'Check this brief’s ranges; give sections at least twice the group gap.']
    ],
    challenge:[
      'A compact workshop invitation starts with wide empty edges and competing gaps, leaving less room for its useful words and controls.',
      'Keep the card compact while making its groups easy to follow.',
      'Select Spacing and adjust Outer padding around the content.',
      ['Keep related details close, with a stronger gap around each section.',
        'Reduce Outer padding, then compare it with both gap sliders.',
        'Check this brief’s ranges; give sections at least twice the group gap.']
    ]
  },
  typography:{
    practice:[
      'A visitor needs to read the workshop description, but its starting paragraph has small text, tight lines, and a wide column.',
      'Make a full paragraph easy to read from start to finish.',
      'Select Text and read a sentence while adjusting Body size.',
      ['Increase Body size a little, then read one complete sentence.',
        'Adjust Line spacing and Text width separately while reading the paragraph.',
        'Check this brief’s ranges for Body size, Line spacing, and Text width.']
    ],
    challenge:[
      'A dashboard workshop needs a longer explanation, but its starting paragraph uses compact type and a column that stretches too wide.',
      'Make the longer description readable with balanced width and line spacing.',
      'Select Text and watch the longer sentences as you adjust width.',
      ['Narrow Text width, then read the longer paragraph once more.',
        'Adjust Body size and Line spacing after choosing the width.',
        'Compare the longer paragraph with this brief’s size, spacing, and width ranges.']
    ]
  },
  contrast:{
    practice:[
      'The starting workshop card uses light text and a text-only reservation action, making useful details and the next step easy to miss.',
      'Keep essential words readable and give the reservation action a boundary.',
      'Select Text and compare its ink against the white card.',
      ['Compare each ink on the description and smaller event details.',
        'Try either darker ink, then compare Solid and Outline in Button.',
        'Choose either darker ink and a Solid or Outline button.']
    ],
    challenge:[
      'An access note helps visitors decide whether to attend, but the starting invitation uses light ink that makes this information harder to read.',
      'Make the access note and reservation action easy to find.',
      'Select the access note and compare its ink with the description.',
      ['Compare each ink on both the access note and description.',
        'Choose either darker ink, then compare Solid and Outline in Button.',
        'Choose either darker ink with a Solid or Outline button.']
    ]
  },
  responsive:{
    practice:[
      'A phone visitor needs to reserve a workshop place, but the starting card has fixed columns, wide padding, and a short button.',
      'Keep the details, form, and reservation action usable on a phone.',
      'Select Layout, open Phone, and compare how the fields fit.',
      ['Open Phone, inspect the fit, and choose Adaptive in Layout.',
        'Adjust Outer padding and Text width, then inspect Button height.',
        'Check the brief’s slider ranges, then reopen Phone after your last edit.']
    ],
    challenge:[
      'A phone visitor needs longer arrival details, but the starting invitation keeps fixed columns that leave little room for useful content.',
      'Fit the longer details and reservation action into the phone view.',
      'Select Layout, open Phone, and inspect the longer arrival details.',
      ['In Phone, read the longer details and find the reservation action.',
        'Balance Outer padding and Text width while keeping Button height usable.',
        'Keep Adaptive selected, check this brief’s ranges, and reopen Phone.']
    ]
  },
  states:{
    practice:[
      'A reservation request fails after a visitor enters their details; the starting form clears their input and offers no useful recovery.',
      'Explain the failure, keep entered details, and provide a retry.',
      'Select Form, review its choices, then try Test failure.',
      ['Enable specific feedback, then use Test failure to inspect the message.',
        'Enable Keep entered details and Offer a retry action in Form.',
        'Use Test failure, then complete Try again after your last edit.']
    ],
    challenge:[
      'The starting form already explains a failed reservation, but it clears the visitor’s details and leaves them without a retry action.',
      'Let visitors retry a failed reservation without entering their details again.',
      'Select Form and inspect how it handles entered details after failure.',
      ['Use Test failure, then inspect the name and email fields.',
        'Keep specific feedback on; enable kept details and a retry action.',
        'Enable all Form recovery settings, then test failure and Try again.']
    ]
  },
  motion:{
    practice:[
      'The starting reservation confirmation uses a slow, large bounce with reduced-motion handling off, making the result harder for visitors to follow.',
      'Keep confirmation brief and available when less motion is preferred.',
      'Select Motion, adjust Duration, then replay the confirmation to compare.',
      ['Adjust Duration and replay to see how quickly the result settles.',
        'Compare Fade and Small slide; keep Respect reduced motion enabled.',
        'Check Duration against this brief, then replay and test reduced motion.']
    ],
    challenge:[
      'This longer invitation starts with an extended bounce that competes with reading the result after a successful reservation.',
      'Keep the result clear in ordinary and reduced-motion playback.',
      'Select Motion and compare the timing before changing the movement.',
      ['Adjust Duration, then watch when the confirmation becomes easy to read.',
        'Compare Fade or Small slide with Respect reduced motion enabled.',
        'Check this brief’s Duration range, then replay and test reduced motion.']
    ]
  },
  composition:{
    practice:[
      'The starting workshop card asks visitors to reserve before explaining the event, then presents its details and conditions in an awkward order.',
      'Explain the invitation and conditions before asking someone to reserve.',
      'Select Sections and read the order before moving a block.',
      ['Read the order: what should visitors know before reaching Booking?',
        'Place Intro first and Booking last, with Details and Note between.',
        'Compare Solid or Outline, then give sections a stronger gap.']
    ],
    challenge:[
      'An arrival condition matters to workshop visitors, but the starting card asks them to reserve before showing that condition or the invitation.',
      'Place the purpose and arrival conditions before the reservation form.',
      'Select Sections and find the arrival note before moving blocks.',
      ['Read from the top: does the arrival condition appear before Booking?',
        'Place Intro first, then keep Details and Note before Booking.',
        'Compare Solid or Outline, then inspect Between sections in Spacing.']
    ]
  },
  capstone:{
    practice:[
      'A photo-walk invitation starts with competing text, misplaced sections, fixed columns, and unhelpful failures, making it harder for visitors to reserve.',
      'Make the invitation readable, usable on phones, and easy to recover.',
      'Select Heading, then work through the other components one at a time.',
      ['Start with Heading and Text; place Intro first and Booking last.',
        'Inspect Spacing, Button height, ink, Layout, Form recovery, and Motion.',
        'Use Check, then revisit Phone and complete failure and retry tests.']
    ],
    challenge:[
      'An evening riverside photo walk needs clear weather and arrival information, but the starting invitation makes these conditions compete with reserving.',
      'Clarify the evening conditions, phone layout, and reservation recovery.',
      'Select Text and check the longer description as you adjust width.',
      ['Adjust Text width and Body size, then compare Heading size.',
        'Place evening conditions before Booking; inspect spacing, layout, and form recovery.',
        'Use Check, then recheck Phone, failure, and Try again after editing.']
    ]
  }
};

const shortSelections = {
  titleSize:'Move Heading size and compare the title with the description.',
  bodySize:'Adjust Body size, then read one complete sentence in the preview.',
  lineHeight:'Move Line spacing and follow one line into the next.',
  measure:'Adjust Text width and watch where the longer sentences wrap.',
  padding:'Move Outer padding and compare the space around the content.',
  groupGap:'Adjust Within a group to keep the event details together.',
  sectionGap:'Compare Between sections with the smaller gaps inside each group.',
  ink:'Compare the ink choices against the smallest words on white.',
  primaryStyle:'Choose a button style that makes the next action easy to find.',
  layout:'Compare the layouts in Phone view and inspect the fields.',
  buttonHeight:'Adjust Button height and inspect its tap area in Phone view.',
  inlineError:'Review the feedback choice, then use Test failure in Try it.',
  preserveInput:'Review Keep entered details, then inspect the fields after Test failure.',
  recovery:'Review Offer a retry action, then try recovering from a failure.',
  motionStyle:'Compare the movement choices, then replay the confirmation in Try it.',
  duration:'Move Duration, then replay the confirmation to compare its timing.',
  respectReduced:'Review Respect reduced motion, then compare its test with normal playback.',
  order:'Read the sections, then move one with its handle or arrows.'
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
const shortCheckAdvice = {
  titleSize:'Adjust Heading size to fit this brief, then compare the description.',
  'type-ratio':'Help the heading stand out more clearly from the body text.',
  bodySize:'Adjust Body size for this brief, then read a full sentence.',
  lineHeight:'Adjust Line spacing and check the room between two lines.',
  measure:'Adjust Text width and compare where the longer sentences wrap.',
  padding:'Adjust Outer padding while keeping enough room for the content.',
  groupGap:'Adjust Within a group so related event details stay together.',
  sectionGap:'Give sections a clearer pause than the gaps inside each group.',
  contrast:'Compare text colors to keep the essential words readable on white.',
  primaryStyle:'Compare button styles and choose a clearer boundary for the action.',
  layout:'Compare the layouts in Phone view so the fields can fit.',
  buttonHeight:'Adjust Button height for this brief, then inspect it in Phone.',
  inlineError:'Review specific feedback before trying the form’s failure test again.',
  preserveInput:'Review Keep entered details before testing the failed request again.',
  recovery:'Review Offer a retry action, then try the recovery sequence.',
  motionStyle:'Compare a smaller movement, then replay the confirmation to inspect it.',
  duration:'Adjust Duration, then replay the confirmation to compare its timing.',
  respectReduced:'Review Respect reduced motion, then compare its test with normal playback.',
  'intro-first':'Place the invitation first so visitors understand what they are joining.',
  'conditions-before-booking':'Move useful details and conditions before the reservation form.',
  viewedPhone:'Open Phone and inspect the details, fields, and reservation action.',
  testedFailure:'Use Test failure in Try it, then inspect the feedback.',
  testedRetry:'Use Try again after failure and wait for the confirmation.',
  playedMotion:'Use Replay confirmation in Try it to observe the transition.',
  testedReduced:'Run Test reduced motion and compare the final confirmation.'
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
function selectAction(key,lesson,verb='Select') {
  if(!lesson.focus.includes(key)||!fieldInfo[key])return null;
  return {type:'select',label:verb+' '+fieldInfo[key].component,key,mode:'edit'};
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
  const [shortCase,shortGoal,shortFirstAction,shortHints]=compactBriefs[lessonId][stage];
  const {type,...firstAction}=selectAction(key,lesson);
  if(lessonId==='responsive')firstAction.viewport='phone';
  return {
    id:lessonId+'/'+stage,case:caseText,goal,firstAction,firstActionText,
    shortCase,shortGoal,shortFirstAction,shortHints:[...shortHints],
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

function shortEditMessage(key,model,previousModel,changedKeys,related,next) {
  if(related)return shortCheckAdvice[related.id];
  if(changedKeys.length>1)return next?shortCheckAdvice[next.id]
    :'The settings changed. Compare your design, then use Check when ready.';
  if(!previousModel)return shortSelections[key];
  const value=model[key],direction=value>previousModel[key]?'increased':'decreased';
  if(typeof value==='number')return {
    titleSize:'Heading size '+direction+'. Compare it with the description.',
    bodySize:'Body size '+direction+'. Read a full sentence in the preview.',
    lineHeight:'Line spacing '+direction+'. Follow one line into the next.',
    measure:'Text width '+direction+'. Read the longer sentences as they wrap.',
    padding:'Outer padding '+direction+'. Check the room left for your content.',
    groupGap:'The group gap '+direction+'. Do the event details still belong together?',
    sectionGap:'Section gaps '+direction+'. Compare them with the gaps inside each group.',
    buttonHeight:'Button height '+direction+'. Inspect the tap area in Phone view.',
    duration:'Duration '+direction+'. Replay the confirmation to compare its timing.'
  }[key];
  const state=value?'on':'off';
  if(typeof value==='boolean')return {
    inlineError:'Specific feedback is '+state+'. Use Test failure to inspect the message.',
    preserveInput:'Keep entered details is '+state+'. Test a failure and inspect the fields.',
    recovery:'The retry action is '+state+'. Try the recovery sequence in the preview.',
    respectReduced:'Reduced-motion support is '+state+'. Test it and compare the final result.'
  }[key];
  if(key==='order')return 'Reading order changed. Read the invitation from top to bottom.';
  const name=valueNames[key][value];
  if(key==='ink')return 'Text color is now '+name+'. Check the smallest words.';
  if(key==='primaryStyle')return 'The button is now '+name+'. Can you find the next action?';
  if(key==='layout')return 'Layout is now '+(value==='adaptive'?'Adaptive':'Fixed columns')+'. Open Phone and inspect the fields.';
  return 'Movement is now '+name+'. Replay the confirmation to compare.';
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

function shortEvidenceMessage(key,next) {
  const observed={
    testedFailure:'The failure test finished.',testedRetry:'Retry reached confirmation.',
    viewedPhone:'Phone preview opened.',playedMotion:'Replay finished.',
    testedReduced:'Reduced-motion test finished.'
  };
  const nextCues={
    titleSize:'Review Heading size next.','type-ratio':'Compare Heading with Text next.',
    bodySize:'Review Body size next.',lineHeight:'Review Line spacing next.',
    measure:'Review Text width next.',padding:'Review Outer padding next.',
    groupGap:'Review Within a group next.',sectionGap:'Compare gaps within and between sections.',
    contrast:'Review the text color next.',primaryStyle:'Compare the button styles next.',
    layout:'Review the layout choice next.',buttonHeight:'Review Button height next.',
    inlineError:'Review the form’s feedback setting.',preserveInput:'Review Keep entered details next.',
    recovery:'Review Offer a retry action next.',motionStyle:'Compare the movement choices next.',
    duration:'Review Duration, then replay again.',respectReduced:'Review Respect reduced motion next.',
    'intro-first':'Review the opening section next.',
    'conditions-before-booking':'Move useful details before the form.',
    viewedPhone:'Open Phone to inspect the design.',testedFailure:'Run Test failure and inspect the feedback.',
    testedRetry:'Use Try again to complete recovery.',playedMotion:'Replay the confirmation to compare results.',
    testedReduced:'Run Test reduced motion to compare results.'
  };
  return observed[key]+' '+(next?nextCues[next.id]:'Use Check when you’re ready.');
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
  const guidance=(suffix,message,shortMessage,{mood='curious',action=null}={})=>({id:lessonId+'/'+stage+'/'+suffix,message,shortMessage,mood,action});
  const validKey=key=>typeof key==='string'&&lesson.focus.includes(key)&&Object.hasOwn(fieldInfo,key);
  if(event.type==='select'){
    if(!validKey(event.key))return null;
    return guidance('select/'+event.key,selectionMessage(event.key),shortSelections[event.key],{action:selectAction(event.key,lesson,'Show')});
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
    return guidance('edit/'+key+'/'+observation.tag+'/'+(related?.id||'observe'),message,shortEditMessage(key,model,previous,changed,related,next),{action:actionFor(next,lesson)});
  }
  if(event.type==='evidence'){
    const prior=record(previousEvidence)?previousEvidence:null;
    const requested=Array.isArray(event.keys)?event.keys:event.key?[event.key]:prior?courseEvidenceKeys:[];
    const relevant={viewedPhone:lesson.focus.includes('layout'),testedFailure:lesson.focus.includes('inlineError'),testedRetry:lesson.focus.includes('recovery'),playedMotion:lesson.focus.includes('duration'),testedReduced:lesson.focus.includes('respectReduced')};
    const newlyObserved=requested.filter(key=>courseEvidenceKeys.includes(key)&&relevant[key]&&observed[key]===true&&prior?.[key]!==true);
    const key=['testedRetry','testedReduced','playedMotion','testedFailure','viewedPhone'].find(key=>newlyObserved.includes(key)&&(key!=='testedRetry'||observed.testedFailure===true));
    if(!key)return null;
    const next=nextAfterEvidence(key,current.checks);
    return guidance('evidence/'+key+'/'+(next?.id||'ready'),evidenceMessage(key,next),shortEvidenceMessage(key,next),{mood:key==='testedRetry'?'happy':'curious',action:actionFor(next,lesson)});
  }
  if(event.type==='check'){
    // Never trust a stale passed snapshot supplied by the shell.
    if(current.passed){
      const message=stage==='practice'
        ? 'Your checked design meets this brief. Compare it with Before, then carry the same idea into the challenge.'
        : lessonId==='capstone'
          ? 'Your checked invitation meets this final brief. Compare it with Before and notice how content, layout, and recovery work together.'
          : 'Your checked design meets this brief. Explain which change helped the reader, then continue when you’re ready.';
      const shortMessage=stage==='practice'
        ? 'The brief is met. Try the challenge when you’re ready.'
        : lessonId==='capstone'
          ? 'Final brief met. Compare your invitation with Before.'
          : 'The brief is met. Compare your changes, then continue when ready.';
      return guidance('check/passed',message,shortMessage,{mood:'celebrate'});
    }
    const next=current.checks.find(check=>!check.passed);
    return next?guidance('check/'+next.id,checkAdvice[next.id]||'Review the current design against this brief, then check again.',shortCheckAdvice[next.id]||'Review the current design against this brief, then check again.',{action:actionFor(next,lesson)}):null;
  }
  return null;
}
