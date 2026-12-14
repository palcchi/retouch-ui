import {courseInfo, courseLessons, getCourseLesson, createInitialModel, evaluateExercise} from './course-data.js';
import {readCourseProgress, saveCourseProgress, getLessonProgress, updateCourseDraft, recordEvaluation, getNextLessonId} from './course-state.js';
import {mountCourseExercise} from './course-exercise.js';
import {mountCoursePip} from './course-pip.js';
import {mountCourseMobile} from './course-mobile.js';
import {mountCourseGuide} from './course-guide.js';
import {getCourseBrief,getCourseGuidance} from './course-coaching.js';
import {pipMarkup, bindPip} from './playground-mascot.js';
import {icon} from './icons.js';
import {byId} from './catalog.js';

const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
const clone = value => JSON.parse(JSON.stringify(value));
const sameModel = (left,right) => Object.keys(left).length===Object.keys(right).length && Object.keys(left).every(key=>JSON.stringify(left[key])===JSON.stringify(right[key]));
const sessions = new WeakMap();
const lessonLink = (id, stage='practice') => '#/learn/' + id + (stage === 'challenge' ? '?stage=challenge' : '');
const compactLessonTitles = {hierarchy:'Hierarchy',spacing:'Spacing',typography:'Typography',contrast:'Contrast',responsive:'Responsive',states:'Recovery',motion:'Motion',composition:'Composition',capstone:'Final project'};
const criterionTargets = {
  titleSize:{key:'titleSize',label:'Heading'},'type-ratio':{key:'titleSize',label:'Heading'},
  bodySize:{key:'bodySize',label:'Text'},lineHeight:{key:'lineHeight',label:'Text'},measure:{key:'measure',label:'Text'},contrast:{key:'ink',label:'Text'},
  padding:{key:'padding',label:'Spacing'},groupGap:{key:'groupGap',label:'Spacing'},sectionGap:{key:'sectionGap',label:'Spacing'},
  primaryStyle:{key:'primaryStyle',label:'Button'},buttonHeight:{key:'buttonHeight',label:'Button'},layout:{key:'layout',label:'Layout'},
  inlineError:{key:'inlineError',label:'Form'},preserveInput:{key:'preserveInput',label:'Form'},recovery:{key:'recovery',label:'Form'},
  motionStyle:{key:'motionStyle',label:'Motion'},duration:{key:'duration',label:'Motion'},respectReduced:{key:'respectReduced',label:'Motion'},
  'intro-first':{key:'order',label:'Sections'},'conditions-before-booking':{key:'order',label:'Sections'},
  viewedPhone:{key:'layout',label:'Layout',viewport:'phone',action:'Open the phone preview'},
  testedFailure:{key:'inlineError',label:'Form',mode:'try',action:'Try the form'},
  testedRetry:{key:'recovery',label:'Form',mode:'try',action:'Try the form'},
  playedMotion:{key:'motionStyle',label:'Motion',mode:'try',action:'Try the motion'},
  testedReduced:{key:'respectReduced',label:'Motion',mode:'try',action:'Try reduced motion'}
};

function sessionFor(document) {
  if (!sessions.has(document)) {
    let storage;
    try { storage = document.defaultView.localStorage; } catch {}
    sessions.set(document, {storage, progress:readCourseProgress(storage), saved:null, warned:false});
  }
  return sessions.get(document);
}

function completion(progress) {
  return courseLessons.filter(lesson => {
    const state = getLessonProgress(progress, lesson.id);
    return state.practice.passed && state.challenge.passed;
  }).length;
}

function footer() {
  return '<footer class="course-footer"><span>Built with <a href="#/credits">Retouch UI</a></span><span>Explore the <a href="#/explore">full library</a> or the <a href="#/handbook">design handbook</a>.</span></footer>';
}

/** An authored, browser-local course. Learner and comparison workspaces never share an instance. */
export function mountCourse(container, {lessonId, stage='practice', notify=()=>{}}={}) {
  const document = container.ownerDocument, view = document.defaultView;
  const session = sessionFor(document);
  const abort = new view.AbortController();
  const $ = selector => container.querySelector(selector);
  const all = selector => [...container.querySelectorAll(selector)];
  const on = (node, type, callback) => node?.addEventListener(type, callback, {signal:abort.signal});
  let progress = session.progress;
  let exerciseController, comparisonController, instructor, unbindPip, mobileWorkspace, guide;
  let disposed = false;
  container.classList.add('course-page');

  function save(next) {
    progress = next;
    session.progress = next;
    session.saved = saveCourseProgress(session.storage, next);
    if (!session.saved && !session.warned) {
      session.warned = true;
      notify('Browser storage is unavailable. Your work stays in this open session.');
    }
    const note = $('[data-course-storage]');
    if (note) note.textContent = session.saved ? 'Saved in this browser' : 'Session only · storage unavailable';
  }

  function storageLabel() {
    return session.saved === false ? 'Session only · storage unavailable' : session.saved ? 'Saved in this browser' : 'Progress stays in this browser';
  }

  const lesson = getCourseLesson(lessonId);
  if (!lesson) {
    const completed = completion(progress), nextId = getNextLessonId(progress) || courseLessons[0].id;
    const nextState = getLessonProgress(progress, nextId);
    const nextMode = nextState.practice.passed && !nextState.challenge.passed ? 'challenge' : 'practice';
    const started = courseLessons.some(item => {
      const state = getLessonProgress(progress, item.id);
      return state.practice.attempts || state.challenge.attempts || !sameModel(state.practice.draft,createInitialModel(item.id,'practice'));
    });
    container.innerHTML = '<section class="course-home" aria-labelledby="course-home-title">'+
      '<div class="course-home-intro"><div><p class="course-kicker">LEARN WITH PIP / 01</p><h1 id="course-home-title">Learn UI<br>by changing it.</h1><p class="course-home-deck">Pick a component. Move a slider. See what changes. Learn to make clearer interfaces with Pip beside you.</p><div class="course-home-actions"><a class="course-button course-button-primary" href="'+lessonLink(nextId,nextMode)+'">'+(completed===courseLessons.length?'Revisit the course':started?'Continue learning':'Start learning')+icon('arrow')+'</a><span>No code. No setup.</span></div></div>'+
      '<div class="course-welcome"><div class="course-welcome-pip">'+pipMarkup({className:'course-hero-pip',mood:'curious'})+'</div><p class="course-welcome-title">A little change.<br>A clearer interface.</p><p>“I’ll show you what to look for.<br>You make the design decisions.”</p><span>Pip · your instructor</span></div></div>'+
      '<div class="course-overview"><div><span class="course-kicker">YOUR FIRST COURSE</span><h2>'+escape(courseInfo.title)+'</h2><p>8 focused lessons + a final project. Every lesson has a guided exercise and a fresh challenge.</p></div><div class="course-overview-progress"><span><strong>'+completed+'</strong> / '+courseLessons.length+' completed</span><progress max="'+courseLessons.length+'" value="'+completed+'" aria-label="Completed lessons"></progress><small data-course-storage>'+storageLabel()+'</small></div></div>'+
      (completed===courseLessons.length?'<section class="course-finished"><span>'+icon('check')+'</span><div><h2>You’ve completed UI Foundations.</h2><p>You checked your work in all 18 exercises. Revisit a lesson, compare your decisions, or find another pattern in the library.</p></div><a class="course-button" href="#/explore">Explore the library '+icon('arrow')+'</a></section>':'')+
      '<ol class="course-curriculum">'+courseLessons.map(item=>{
        const state=getLessonProgress(progress,item.id), done=state.practice.passed&&state.challenge.passed;
        const mode=state.practice.passed&&!state.challenge.passed?'challenge':'practice';
        const assisted=state.practice.hintsUsed+state.challenge.hintsUsed>0;
        const status=done?(assisted?'Completed with help':'Completed independently'):state.practice.passed?'Challenge ready':state.practice.attempts?'In progress':'Ready to start';
        return '<li><a href="'+lessonLink(item.id,mode)+'"'+(done?' data-complete':'')+'><span class="course-row-number">'+(done?icon('check'):String(item.number).padStart(2,'0'))+'</span><span class="course-row-content"><span class="course-row-title">'+escape(item.title)+(item.id==='capstone'?'<span class="course-project-label">Final project</span>':'')+'</span><span class="course-row-summary">'+escape(item.summary)+'</span></span><span class="course-row-status">'+status+'</span>'+icon('arrow')+'</a></li>';
      }).join('')+'</ol>'+
      '<div class="course-method"><div><span>01 / SELECT</span><h3>Pick a component.</h3><p>Tap a heading, a button, or a section in the preview. Pip shows you where to begin.</p></div><div><span>02 / CHANGE</span><h3>Slide and explore.</h3><p>Drag a slider and watch your design change. Pick a button style or rearrange sections when the task calls for it.</p></div><div><span>03 / CHECK</span><h3>Ask Pip to check.</h3><p>Get one clear next step, make an adjustment, and try again. Your work stays with you.</p></div></div>'+
      '<p class="course-scope">Pip’s lessons and hints are authored. Checks cover the exercise criteria; they do not rate the beauty of a design. Your progress is local to this browser.</p></section>'+footer();
    unbindPip = bindPip(container,{signal:abort.signal});
    return {title:courseInfo.title, updateSettings(){}, destroy};
  }

  let mode = stage==='challenge' && getLessonProgress(progress,lesson.id).practice.passed ? 'challenge' : 'practice';
  if (stage==='challenge' && mode!=='challenge') view.history.replaceState(null,'',lessonLink(lesson.id));
  const exercise = lesson[mode];
  const brief = getCourseBrief(lesson.id,mode);
  const index = courseLessons.findIndex(item=>item.id===lesson.id);
  let display = 'work', viewport='desktop', history=[];
  let model = clone(getLessonProgress(progress,lesson.id)[mode].draft);
  let result = getLessonProgress(progress,lesson.id)[mode].passed ? evaluateExercise(lesson.id,mode,model,getLessonProgress(progress,lesson.id)[mode].evidence) : null;
  let hintIndex = 0, selectionInstruction = '', selectedKey = null, messageKind = 'intro', lastGuidanceId = '';
  let settledModel = clone(model), guideContext = null;
  document.documentElement.classList.add('course-focus-active');
  container.dataset.courseFocus='true';
  container.dataset.courseDisplay='work';
  save({...progress,currentLesson:lesson.id});

  container.innerHTML = '<header class="course-lesson-head"><a class="course-back" href="#/learn">'+icon('arrowleft')+' All lessons</a><div class="course-lesson-heading"><div><p class="course-kicker">UI FOUNDATIONS / '+(lesson.id==='capstone'?'FINAL PROJECT':'LESSON '+String(lesson.number).padStart(2,'0'))+'</p><h1><span class="course-title-full">'+escape(lesson.title)+'</span><span class="course-title-compact">'+String(lesson.number).padStart(2,'0')+' · '+escape(compactLessonTitles[lesson.id])+'</span></h1></div><label class="course-jump"><span>Jump to lesson</span><select aria-label="Jump to lesson">'+courseLessons.map(item=>'<option value="'+item.id+'"'+(item.id===lesson.id?' selected':'')+'>'+String(item.number).padStart(2,'0')+' · '+escape(item.title)+'</option>').join('')+'</select></label></div><div class="course-lesson-tools"><span class="course-lesson-step">'+(mode==='challenge'?'Challenge':'Guided practice')+'</span><button type="button" data-course-guide>Guide</button></div><div class="course-lesson-meta"><div class="course-stage-switch" aria-label="Exercise stage"><button type="button" data-course-stage="practice" aria-pressed="'+(mode==='practice')+'">1. Guided exercise</button><button type="button" data-course-stage="challenge" aria-pressed="'+(mode==='challenge')+'"'+(!getLessonProgress(progress,lesson.id).practice.passed?' disabled':'')+'>2. Your challenge</button></div><span data-course-storage>'+storageLabel()+'</span></div></header><div data-course-coach></div>'+
    '<div class="course-workspace"><section class="course-instruction" aria-label="Lesson brief"><div data-course-pip></div><div class="course-brief"><p class="course-task-goal"><span>Goal</span>'+escape(brief.shortGoal)+'</p><details class="course-criteria"><summary>Task details <span data-course-check-count></span></summary><section class="course-case" aria-labelledby="course-case-title"><h3 id="course-case-title">The case</h3><p>'+escape(brief.case)+'</p><h3>Your goal</h3><p>'+escape(brief.goal)+'</p></section><p>'+escape(exercise.task)+'</p><ul data-course-criteria></ul><a class="course-edit-jump" href="#course-editor">Edit design '+icon('arrow')+'</a></details></div><details class="course-lesson-options"><summary>Settings</summary><div data-course-options></div></details></section>'+
    '<section class="course-canvas" aria-label="Design workspace"><div class="course-preview-toolbar"><div class="course-view-switch" aria-label="Compare your design"><button type="button" data-course-view="work" aria-pressed="true">My work</button><button type="button" data-course-view="before" aria-pressed="false">Before</button><button type="button" data-course-view="example" aria-pressed="false">Pip’s example</button></div><label class="course-view-picker"><span class="sr-only">Design view</span><select data-course-view-select aria-label="Design view"><option value="work">My work</option><option value="before">Before</option><option value="example">Pip’s example</option></select></label><label class="course-device"><span class="sr-only">Preview size</span><select aria-label="Preview size"><option value="desktop">Desktop</option><option value="tablet">Tablet</option><option value="phone">Phone</option></select></label></div><p class="course-comparison-note" data-course-comparison-note hidden></p><div data-course-preview></div><div data-course-comparison hidden></div><div class="course-canvas-footer"><div><button type="button" data-course-undo disabled>'+icon('arrowleft')+' Undo</button><button type="button" data-course-reset>'+icon('refresh')+' Reset</button></div><button type="button" class="course-inline-check" data-course-check-inline>Check with Pip '+icon('check')+'</button></div></section>'+
    '<section class="course-properties" id="course-properties" tabindex="-1" aria-labelledby="course-properties-title"><div class="course-properties-head"><h2 id="course-properties-title">Choose a component.</h2><p>Click the preview or pick one here.</p></div><div data-course-controls></div><p data-course-readonly hidden>Return to <button type="button" data-course-return>My work</button> to edit your design.</p></section>'+
    '<section class="course-review" aria-labelledby="course-review-title"><div class="course-review-top"><div><span class="course-kicker">CHECKPOINT</span><h2 id="course-review-title">Let’s look together.</h2><p data-course-review-intro>Try your changes, then ask Pip what to work on next.</p></div><div class="course-review-actions"><button type="button" class="course-button course-button-primary" data-course-check>Check my work '+icon('check')+'</button><a class="course-button" data-course-next hidden></a></div></div><div data-course-feedback hidden tabindex="-1"></div><div class="course-reflection" data-course-reflection hidden><label for="course-reflection">What would you keep, and what would you change for another audience? <span>Optional</span></label><textarea id="course-reflection" rows="3" maxlength="1000" placeholder="A short note to your future self…"></textarea></div><div class="course-principle"><span>TAKE IT WITH YOU</span><p>'+escape(lesson.principle)+'</p></div><div class="course-related"><span>Explore the idea</span>'+(lesson.related||[]).filter(id=>byId.has(id)).slice(0,3).map(id=>'<a href="#/example/'+id+'">'+escape(byId.get(id).shortTitle||byId.get(id).title)+icon('arrow')+'</a>').join('')+'</div></section></div><div data-course-comparison-controls hidden></div><div class="sr-only" role="status" aria-live="polite" data-course-status></div>'+footer();

  const stageState = () => getLessonProgress(progress,lesson.id)[mode];
  const announce = message => { $('[data-course-status]').textContent=message; };
  function setHintCount() {
    const entry=getLessonProgress(progress,lesson.id);
    save({...progress,lessons:{...progress.lessons,[lesson.id]:{...entry,[mode]:{...entry[mode],hintsUsed:entry[mode].hintsUsed+1}}}});
  }
  function remember(previous) {
    history.push(clone(previous));
    if(history.length>40)history.shift();
    $('[data-course-undo]').disabled=false;
  }
  function teach(event,{previousModel,previousEvidence,explicit=false}={}) {
    if(disposed||guide?.active||display!=='work'||(!explicit&&!instructor?.tipsEnabled))return;
    const guidance=getCourseGuidance({lessonId:lesson.id,stage:mode,event,model,previousModel,evidence:stageState().evidence,previousEvidence,result});
    if(!guidance||(!explicit&&guidance.id===lastGuidanceId))return;
    lastGuidanceId=guidance.id;messageKind=event.type;
    instructor.update({message:guidance.message,shortMessage:guidance.shortMessage,mood:guidance.mood,action:guidance.action});
  }
  function settledEdit(next,detail={}) {
    const previous=settledModel;settledModel=clone(next);
    if(sameModel(previous,next))return;
    teach({type:'edit',key:detail.key,keys:detail.keys||Object.keys(next).filter(key=>JSON.stringify(previous[key])!==JSON.stringify(next[key]))},{previousModel:previous});
  }
  function setDraft(next,{undo=false,evidence={}}={}) {
    if(disposed)return;
    if(!undo && !sameModel(next,model))remember(model);
    model=clone(next);
    save(updateCourseDraft(progress,lesson.id,mode,model,evidence));
    result=null;
    updateReview();
    if(['check','evidence'].includes(messageKind)) {
      messageKind='editing';lastGuidanceId='';
      instructor.update({message:'Your design changed. Try the updated interaction before checking again.',shortMessage:'Design changed. Try it again, then check.',mood:'curious',action:null});
    }
  }
  function captureEvidence(partial) {
    if(disposed || display!=='work')return;
    const previousEvidence=stageState().evidence,evidence={...previousEvidence,...partial};
    if(JSON.stringify(evidence)===JSON.stringify(previousEvidence)){
      // A completed repeat trial can still teach. It does not rewrite an
      // already-earned proof or count as another Check.
      teach({type:'evidence',keys:Object.keys(partial).filter(key=>partial[key]&&(key!=='viewedPhone'||sameModel(model,settledModel)))});
      return;
    }
    save(updateCourseDraft(progress,lesson.id,mode,model,evidence));
    result=null;
    updateReview();
    const keys=Object.keys(partial).filter(key=>partial[key]&&!previousEvidence[key]&&(key!=='viewedPhone'||sameModel(model,settledModel)));
    if(keys.length)teach({type:'evidence',keys},{previousEvidence});
  }
  function showView(next) {
    if(!['work','before','example'].includes(next))return;
    if(next==='example' && display!=='example')setHintCount();
    display=next;
    container.dataset.courseDisplay=next;
    $('[data-course-view-select]').value=next;
    const comparing=next!=='work';
    $('[data-course-preview]').hidden=comparing;
    $('[data-course-comparison]').hidden=!comparing;
    $('[data-course-controls]').hidden=comparing;
    $('[data-course-readonly]').hidden=!comparing;
    $('[data-course-comparison-note]').hidden=!comparing;
    $('[data-course-comparison-note]').textContent=next==='example'?'Pip’s example is one possible solution. Your own work is safely kept in My work.':'The starting design. Your changes are kept separately in My work.';
    all('[data-course-view]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.courseView===next)));
    all('[data-course-check],[data-course-check-inline]').forEach(button=>button.disabled=comparing);
    $('[data-course-reset]').disabled=comparing;
    $('[data-course-undo]').disabled=comparing||!history.length;
    instructor.update({exampleActive:next==='example',comparisonActive:next!=='work'});
    mobileWorkspace?.syncComparison();
    if(comparing)mobileWorkspace?.setPanel('none');
    if(comparing) {
      const compareModel=next==='example'?exercise.example:createInitialModel(lesson.id,mode);
      if(!comparisonController)comparisonController=mountCourseExercise($('[data-course-comparison]'),$('[data-course-comparison-controls]'),{lesson,exercise,model:clone(compareModel),readOnly:true,notify});
      else comparisonController.update({model:clone(compareModel),exercise,readOnly:true});
      comparisonController.setViewport(viewport);
    }
    announce(next==='work'?'Back to your editable design.':next==='example'?'Showing Pip’s example. Your work is preserved.':'Showing the starting design. Your work is preserved.');
  }
  function updateReview() {
    const state=stageState(), checks=(result||evaluateExercise(lesson.id,mode,model,state.evidence)).checks;
    $('[data-course-criteria]').innerHTML=checks.map(check=>'<li><strong>'+escape(check.label)+'</strong><span>'+escape(check.detail)+'</span></li>').join('');
    $('[data-course-check-count]').textContent=checks.length+' criteria';
    const feedback=$('[data-course-feedback]');
    feedback.hidden=!result;
    if(result) {
      feedback.dataset.passed=String(result.passed);
      const nextCheck=result.checks.find(check=>!check.passed),target=criterionTargets[nextCheck?.id];
      feedback.innerHTML='<div class="course-feedback-heading">'+(result.passed?icon('check'):icon('search'))+'<h3>'+(result.passed?'The brief is met.':'Try this next.')+'</h3><span>'+result.checks.filter(item=>item.passed).length+' / '+result.checks.length+' criteria</span></div>'+
        (nextCheck?'<div class="course-next-adjustment"><div><strong>'+escape(nextCheck.label)+'</strong><p>'+escape(nextCheck.detail)+'</p></div>'+(target?'<button type="button" class="course-button" data-course-fix="'+escape(nextCheck.id)+'">'+escape(target.action||'Show me '+target.label.toLowerCase())+icon('arrow')+'</button>':'')+'</div>':'<p class="course-passed-note">Your changes meet this brief. You can try the next challenge when you’re ready.</p>')+
        '<details class="course-result-details"><summary>See all '+result.checks.length+' checks</summary><ul class="course-check-list">'+result.checks.map(check=>'<li data-passed="'+check.passed+'"><span class="course-check-mark" aria-label="'+(check.passed?'Met':'Needs work')+'">'+(check.passed?icon('check'):'—')+'</span><div><strong>'+escape(check.label)+'</strong><p>'+escape(check.detail)+'</p></div></li>').join('')+'</ul></details>';
    }
    $('[data-course-review-intro]').textContent=state.passed?(mode==='practice'?'You’ve met this brief. Try the fresh challenge to apply the idea yourself.':'Your challenge is complete'+(state.hintsUsed?' with help from Pip.':'.')+' Keep exploring or continue when you’re ready.'):'Try your changes, then ask Pip what to work on next.';
    $('[data-course-check]').innerHTML=(state.passed?'Check again':'Check my work')+' '+icon('check');
    const next=$('[data-course-next]');
    next.hidden=!state.passed;
    if(state.passed) {
      next.href=mode==='practice'?lessonLink(lesson.id,'challenge'):index<courseLessons.length-1?lessonLink(courseLessons[index+1].id):'#/learn';
      next.innerHTML=(mode==='practice'?'Try the challenge':index<courseLessons.length-1?'Next lesson':'Back to the course')+' '+icon('arrow');
    }
    $('[data-course-stage="challenge"]').disabled=!getLessonProgress(progress,lesson.id).practice.passed;
    $('[data-course-reflection]').hidden=!(mode==='challenge'&&state.passed);
  }

  // Native DOM controls keep one owner when their layout changes at phone widths.
  const editor=document.createElement('div');
  editor.className='course-editor';editor.id='course-editor';editor.setAttribute('aria-label','Visual editor');
  $('.course-canvas').before(editor);
  editor.append($('.course-canvas'),$('.course-properties'));
  $('.course-edit-jump').textContent='Edit design';
  $('.course-edit-jump').href='#course-editor';

  instructor=mountCoursePip($('[data-course-pip]'),{message:brief.firstActionText,shortMessage:brief.shortFirstAction,dockHost:$('[data-course-coach]'),onOpen:()=>{
    const task=$('.course-criteria'),summary=task.querySelector('summary'),panel=$('.course-instruction');
    task.open=true;
    mobileWorkspace?.setPanel('pip');
    summary.focus({preventScroll:true});
    const bounds=summary.getBoundingClientRect(),port=panel.getBoundingClientRect();
    panel.scrollTop+=bounds.top-port.top-10;
  },onAction:followGuidance,onTipsChange:enabled=>{
    if(enabled){lastGuidanceId='';teach({type:'select',key:selectedKey||brief.firstAction.key});}
  },onExample:active=>showView(active?'example':'work'),onHint:()=>{
    if(hintIndex>=exercise.hints.length)return;
    setHintCount();
    messageKind='hint';lastGuidanceId='';
    instructor.update({message:exercise.hints[hintIndex],shortMessage:brief.shortHints[hintIndex],mood:'curious',action:null,hintLabel:hintIndex===exercise.hints.length-1?'All hints shown':'Next hint',hintDisabled:hintIndex===exercise.hints.length-1});
    hintIndex++;
  }});
  instructor.update({action:{type:'select',key:brief.firstAction.key,mode:'edit',label:brief.firstAction.label}});
  exerciseController=mountCourseExercise($('[data-course-preview]'),$('[data-course-controls]'),{lesson,exercise,model:clone(model),onChange:next=>setDraft(next),onCommit:settledEdit,onEvidence:captureEvidence,notify,onModeChange:next=>{
    mobileWorkspace?.setPanel(next==='try'?'none':'edit');
    if(!guide?.active&&instructor.tipsEnabled){
      messageKind='mode';lastGuidanceId='';
      instructor.update({message:next==='try'?'You’re trying the interface now. Use the preview as a visitor would; switch back to Edit to adjust the design.':selectionInstruction||brief.firstActionText,shortMessage:next==='try'?'Try the form. Switch to Edit to change it.':'Tap a component to open its controls.',mood:'curious',action:null});
    }
  },onSelection:selection=>{
    selectionInstruction=selection?.instruction||'';
    if(selection?.key!==selectedKey){selectedKey=selection?.key;teach({type:'select',key:selectedKey});}
    if(selection?.mode==='edit')mobileWorkspace?.setPanel('edit');
  }});
  exerciseController.setViewport(viewport);
  mobileWorkspace=mountCourseMobile(container,{onEdit:()=>{
    if(display!=='work')showView('work');
    exerciseController.setMode('edit');
  }});
  let replayingGuide=false;
  guide=mountCourseGuide(container,{
    guideId:'focus-v1:'+lesson.id+':'+mode,storage:session.storage,
    steps:[
      {id:'case',title:mode==='challenge'?'Your next task':'Your task',body:brief.shortCase+'\n\nGoal: '+brief.shortGoal,target:()=>null},
      {id:'preview',title:'Tap the preview',body:()=>display==='work'?'Tap a part to edit. Your changes appear here.':'This comparison is read-only. Return to My work to edit.',target:()=>$(display==='work'?'[data-course-preview]':'[data-course-comparison]')},
      {id:'components',title:'Make a change',body:()=>display==='work'?brief.shortFirstAction+' Undo is below.':'Return to My work to open the controls.',target:()=>$(display==='work'?'.course-properties':'.course-preview-toolbar')},
      {id:'try',title:'Try or compare',body:'Try it tests the form. Before and Example let you compare.',target:()=>$('.course-preview-toolbar')},
      {id:'check',title:'Ask Pip',body:'Tap Pip for help. Check reviews your work. Guide replays this tour.',target:()=>$('.course-mobile-actions')}
    ],
    onOpen(){
      guideContext={panel:mobileWorkspace.panel,focus:document.activeElement};
      container.dataset.courseGuideActive='true';instructor.update({guideActive:true});
    },
    prepareStep(step){
      if(step.id==='components')mobileWorkspace.setPanel(display==='work'?'edit':'none');
      else if(step.id!=='case')mobileWorkspace.setPanel('none');
    },
    onClose({reason}){
      delete container.dataset.courseGuideActive;instructor.update({guideActive:false});
      mobileWorkspace.setPanel(guideContext?.panel||'none');
      if(!replayingGuide&&reason==='finish'){
        mobileWorkspace.setPanel('edit');exerciseController.select(brief.firstAction.key,{reveal:true,focus:true});
        lastGuidanceId='';teach({type:'select',key:brief.firstAction.key});
      }
    },
    returnFocus({reason}){
      if(!replayingGuide&&reason==='finish')return $('[data-course-controls] [data-model-key="'+brief.firstAction.key+'"]')||$('[data-course-guide]');
      const previous=guideContext?.focus;
      return previous?.isConnected&&!previous.closest('[hidden]')&&previous!==container?previous:$('[data-course-guide]');
    }
  });
  const replayGuide=()=>{replayingGuide=true;return guide.start({replay:true});};
  on($('[data-course-guide]'),'click',replayGuide);
  // app.js gives the route its initial focus synchronously. Start after that handoff.
  view.queueMicrotask(()=>{if(!disposed)guide.start();});
  const reflection=$('#course-reflection');
  reflection.value=getLessonProgress(progress,lesson.id).reflection||'';
  on(reflection,'input',()=>{
    const entry=getLessonProgress(progress,lesson.id);
    save({...progress,lessons:{...progress.lessons,[lesson.id]:{...entry,reflection:reflection.value.slice(0,1000)}}});
  });
  on($('.course-jump select'),'change',event=>{view.location.hash=lessonLink(event.target.value);});
  on($('.course-device select'),'change',event=>{
    viewport=event.target.value;
    exerciseController.setViewport(viewport);
    comparisonController?.setViewport(viewport);
  });
  all('[data-course-stage]').forEach(button=>on(button,'click',()=>{if(button.dataset.courseStage!==mode)view.location.hash=lessonLink(lesson.id,button.dataset.courseStage);}));
  all('[data-course-view]').forEach(button=>on(button,'click',()=>showView(button.dataset.courseView)));
  on($('[data-course-view-select]'),'change',event=>showView(event.target.value));
  on($('[data-course-return]'),'click',()=>{showView('work');$('[data-course-controls] input, [data-course-controls] select, [data-course-controls] button')?.focus();});
  on($('.course-edit-jump'),'click',event=>{event.preventDefault();if(display!=='work')showView('work');if(mobileWorkspace.active)mobileWorkspace.setPanel('edit');else editor.scrollIntoView({block:'start',behavior:'instant'});exerciseController.setMode('edit');exerciseController.select(lesson.focus[0],{reveal:true,focus:true});});
  on($('[data-course-undo]'),'click',()=>{
    if(!history.length)return;
    setDraft(history.pop(),{undo:true});
    exerciseController.update({model:clone(model)});
    settledModel=clone(model);lastGuidanceId='';messageKind='edit';
    instructor.update({message:'Your previous design is back. Compare the change in the preview, then check when you’re ready.',shortMessage:'Previous design restored. Ready to check again?',mood:'curious',action:null});
    $('[data-course-undo]').disabled=!history.length;
    if(!instructor.tipsEnabled)announce('Last design change undone. Check again when you’re ready.');
  });
  on($('[data-course-reset]'),'click',()=>{
    remember(model);
    setDraft(createInitialModel(lesson.id,mode),{undo:true});
    exerciseController.update({model:clone(model)});
    settledModel=clone(model);lastGuidanceId='';messageKind='intro';
    instructor.update({message:'This exercise is reset. Undo can restore your design. '+brief.firstActionText,shortMessage:'Exercise reset. '+brief.shortFirstAction,mood:'curious',action:{type:'select',key:brief.firstAction.key,mode:'edit',label:brief.firstAction.label}});
    if(!instructor.tipsEnabled)announce('This exercise is reset. Undo can restore your design.');
  });
  const checkWork=()=>{
    if(display!=='work')return;
    result=evaluateExercise(lesson.id,mode,model,stageState().evidence);
    save(recordEvaluation(progress,lesson.id,mode,result,model,stageState().evidence,stageState().hintsUsed));
    updateReview();
    teach({type:'check'},{explicit:true});
    if(mobileWorkspace.active) {
      mobileWorkspace.setPanel('review');
      $('.course-review').scrollTop=0;
    } else $('[data-course-feedback]').scrollIntoView({block:'nearest',behavior:'instant'});
    $('[data-course-feedback]').focus({preventScroll:true});
  };
  function followGuidance(action) {
    if(disposed||guide?.active||!action)return;
    if(display!=='work')showView('work');
    if(action.type==='check'){checkWork();return;}
    if(action.type==='viewport'){
      viewport=action.viewport;$('.course-device select').value=viewport;
      mobileWorkspace.setPanel('none');exerciseController.setViewport(viewport);comparisonController?.setViewport(viewport);
      $('.course-preview-toolbar .ce-mode-button[aria-pressed="true"]')?.focus({preventScroll:true});return;
    }
    const nextMode=action.mode||'edit';
    exerciseController.setMode(nextMode);mobileWorkspace.setPanel(nextMode==='try'?'none':'edit');
    if(action.key)exerciseController.select(action.key,{reveal:true,focus:true});
    else $('.course-preview-toolbar .ce-mode-button[data-mode="'+nextMode+'"]')?.focus({preventScroll:true});
  }
  all('[data-course-check],[data-course-check-inline]').forEach(button=>on(button,'click',checkWork));
  on($('[data-course-feedback]'),'click',event=>{
    const button=event.target.closest('[data-course-fix]');
    if(!button)return;
    const target=criterionTargets[button.dataset.courseFix];
    if(!target)return;
    if(display!=='work')showView('work');
    if(mobileWorkspace.active)mobileWorkspace.setPanel(target.mode==='try'?'none':'edit');
    else editor.scrollIntoView({block:'start',behavior:'instant'});
    exerciseController.setMode(target.mode||'edit');
    exerciseController.select(target.key,{reveal:true,focus:true});
    if(target.viewport){
      viewport=target.viewport;$('.course-device select').value=viewport;
      exerciseController.setViewport(viewport);comparisonController?.setViewport(viewport);
    }
    if(!instructor.tipsEnabled)announce(target.mode==='try'?'Try the interaction in the preview, then check again.':target.label+' selected. Try a different option, then check again.');
  });
  updateReview();

  function destroy() {
    if(disposed)return;
    disposed=true;
    abort.abort();
    guide?.destroy();
    mobileWorkspace?.destroy();
    exerciseController?.destroy();
    comparisonController?.destroy();
    instructor?.destroy();
    unbindPip?.();
    container.classList.remove('course-page');
    document.documentElement.classList.remove('course-focus-active');
    delete container.dataset.courseDisplay;
    delete container.dataset.courseFocus;
    delete container.dataset.courseGuideActive;
  }
  return {title:lesson.title+' · '+courseInfo.title,focused:true,get guideActive(){return Boolean(guide?.active);},replayGuide,updateSettings(){},destroy};
}
