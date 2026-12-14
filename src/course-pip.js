import {pipMarkup,bindPip,reactPip} from './playground-mascot.js';

const moods=new Set(['idle','happy','curious','speaking','celebrate','blink']);
const compactActions={select:'Show me',mode:'Try it',viewport:'Phone',check:'Check'};
let instructorSequence=0;

/** Authored lesson guidance. The course owns examples, hints, and completion. */
export function mountCoursePip(host,{lessonTitle='',message='',shortMessage='',dockHost,onOpen,onAction,onExample,onHint,onTipsChange}={}) {
  const document=host?.ownerDocument,view=document?.defaultView;
  if(!view)throw new TypeError('Course Pip needs a host element.');
  const abort=new view.AbortController(),headingId='course-pip-title-'+(++instructorSequence),quickId='course-pip-quick-'+instructorSequence;
  let disposed=false,reactionVersion=0;
  const state={lessonTitle:'',message:'',shortMessage:'',hintLabel:'Give me a hint',hintDisabled:false,exampleActive:false,comparisonActive:false,action:null,tipsEnabled:true,guideActive:false};
  const panel=document.createElement('aside');
  panel.className='course-pip';panel.setAttribute('aria-labelledby',headingId);
  panel.innerHTML='<div class="course-pip-head">'+pipMarkup({className:'course-pip-avatar'})+
    '<div class="course-pip-identity"><h2 id="'+headingId+'">Pip · your instructor</h2><p class="course-pip-lesson"></p></div></div>'+
    '<p class="course-pip-message" role="status" aria-live="polite" aria-atomic="true"></p>'+
    '<details class="course-pip-explanation" hidden><summary>Why?</summary><p class="course-pip-detail"></p></details>'+
    '<button type="button" class="course-pip-next-action" hidden></button>'+
    '<div class="course-pip-actions"><button type="button" class="course-pip-example" aria-pressed="false">Show an example</button>'+
    '<button type="button" class="course-pip-hint">Give me a hint</button></div>'+
    '<button type="button" class="course-pip-tips" aria-pressed="true" hidden>Live tips on</button>';
  const face=panel.querySelector('.pip-face'),lesson=panel.querySelector('.course-pip-lesson'),guidance=panel.querySelector('.course-pip-message');
  const explanation=panel.querySelector('.course-pip-explanation'),detail=panel.querySelector('.course-pip-detail');
  const example=panel.querySelector('.course-pip-example'),hint=panel.querySelector('.course-pip-hint');
  const action=panel.querySelector('.course-pip-next-action'),tips=panel.querySelector('.course-pip-tips');
  host.append(panel);
  let coach,coachMessage,coachFace,ask,quick,quickHint,quickExample,quickTask,coachAction;
  if(dockHost){
    coach=document.createElement('aside');coach.className='course-pip-coach';coach.setAttribute('aria-label','Pip’s live guidance');
    coach.innerHTML='<button type="button" class="course-pip-ask" aria-label="Ask Pip" aria-expanded="false" aria-controls="'+quickId+'">'+pipMarkup({className:'course-pip-coach-avatar'})+'</button>'+
      '<div class="course-pip-coach-copy"><span>Pip</span><p class="course-pip-coach-message" role="status" aria-live="polite" aria-atomic="true"></p></div>'+
      '<button type="button" class="course-pip-coach-action" hidden></button>'+
      '<div class="course-pip-quick" id="'+quickId+'" role="group" aria-label="Ask Pip" hidden>'+
      '<button type="button" data-pip-quick="hint">Hint</button>'+
      '<button type="button" data-pip-quick="example" aria-label="Show an example" aria-pressed="false">Example</button>'+
      '<button type="button" data-pip-quick="task" aria-label="Open the task with Pip">Task</button></div>';
    coachMessage=coach.querySelector('.course-pip-coach-message');coachFace=coach.querySelector('.pip-face');dockHost.append(coach);
    ask=coach.querySelector('.course-pip-ask');quick=coach.querySelector('.course-pip-quick');coachAction=coach.querySelector('.course-pip-coach-action');
    quickHint=quick.querySelector('[data-pip-quick="hint"]');quickExample=quick.querySelector('[data-pip-quick="example"]');quickTask=quick.querySelector('[data-pip-quick="task"]');
    tips.hidden=false;
    ask.addEventListener('click',()=>{
      if(disposed||state.guideActive||!state.tipsEnabled)return;
      const version=++reactionVersion;
      setQuickOpen(quick.hidden);
      // Apply after the hidden-row observer so reduced motion retains the
      // static greeting. bindPip owns its single brief animation when allowed.
      view.queueMicrotask(()=>{if(!disposed&&state.tipsEnabled&&!state.guideActive&&version===reactionVersion)reactPip(coachFace,'happy');});
    },{signal:abort.signal});
    quickHint.addEventListener('click',()=>runQuick(onHint),{signal:abort.signal});
    quickExample.addEventListener('click',()=>runQuick(()=>onExample?.(!state.exampleActive)),{signal:abort.signal});
    quickTask.addEventListener('click',()=>runQuick(onOpen),{signal:abort.signal});
    coachAction.addEventListener('click',()=>{
      if(disposed||state.guideActive||!state.tipsEnabled||state.comparisonActive||!state.action)return;
      runQuick(()=>onAction?.(state.action),false);
    },{signal:abort.signal});
    document.addEventListener('keydown',event=>{
      if(disposed||event.key!=='Escape'||quick.hidden)return;
      event.preventDefault();event.stopPropagation();
      const ownsFocus=quick.contains(document.activeElement);
      setQuickOpen(false);
      if(ownsFocus)ask.focus({preventScroll:true});
    },{capture:true,signal:abort.signal});
    // Focus changes on pointerdown. Keep the dock stable until the external
    // target has received its click, then dismiss without taking focus back.
    document.addEventListener('click',event=>{
      if(!disposed&&!quick.hidden&&!coach.contains(event.target))setQuickOpen(false);
    },{signal:abort.signal});
  }

  function setQuickOpen(open) {
    if(!quick)return;
    if(quick.hidden===open)quick.hidden=!open;
    coach.dataset.quickOpen=String(open);ask.setAttribute('aria-expanded',String(open));
  }
  function runQuick(callback,requireOpen=true) {
    if(disposed||(requireOpen&&quick.hidden)||state.guideActive||!state.tipsEnabled||typeof callback!=='function')return;
    const ownedFocus=quick.contains(document.activeElement);
    setQuickOpen(false);
    try{callback();}finally{
      // A course callback may move focus to the task or a selected slider. Only
      // repair focus left behind in the shortcut row that just closed.
      if(!disposed&&ownedFocus&&!state.guideActive&&state.tipsEnabled&&
        (quick.contains(document.activeElement)||document.activeElement===document.body))ask.focus({preventScroll:true});
    }
  }

  // bindPip owns face animation, timers, and media-query changes. Mirror only
  // ancestor motion attributes so its scoped observer also sees host settings.
  function syncMotion() {
    if(disposed)return;
    if(panel.parentElement?.closest('[data-motion="reduce"]'))panel.dataset.motion='reduce';
    else delete panel.dataset.motion;
    if(coach){if(panel.dataset.motion==='reduce')coach.dataset.motion='reduce';else delete coach.dataset.motion;}
  }
  syncMotion();
  const stopPip=bindPip(panel,{signal:abort.signal});
  const stopCoach=coach?bindPip(coach,{signal:abort.signal}):()=>{};
  const motionObserver=view.MutationObserver?new view.MutationObserver(records=>{
    if(records.some(record=>record.target!==panel&&record.target.contains(panel)))syncMotion();
  }):null;
  motionObserver?.observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['data-motion']});

  example.addEventListener('click',()=>{
    if(!disposed&&typeof onExample==='function')onExample(!state.exampleActive);
  },{signal:abort.signal});
  hint.addEventListener('click',()=>{
    if(!disposed&&!hint.disabled&&typeof onHint==='function')onHint();
  },{signal:abort.signal});
  action.addEventListener('click',()=>{if(!disposed&&!state.comparisonActive&&state.action)onAction?.(state.action);},{signal:abort.signal});
  tips.addEventListener('click',()=>{
    if(disposed)return;
    update({tipsEnabled:!state.tipsEnabled});onTipsChange?.(state.tipsEnabled);
  },{signal:abort.signal});

  function update(next={}) {
    if(disposed)return;
    let contentChanged=false,guidanceChanged=false;
    for(const key of ['lessonTitle','message']){
      if(next[key]===undefined)continue;
      const value=String(next[key]??'');
      if(value!==state[key]){state[key]=value;contentChanged=true;if(key==='message')guidanceChanged=true;}
    }
    // A new full instruction cannot accidentally keep the preceding summary.
    if(next.shortMessage!==undefined||guidanceChanged){
      const value=String(next.shortMessage??'');
      if(value!==state.shortMessage){state.shortMessage=value;contentChanged=true;guidanceChanged=true;}
    }
    if(next.hintLabel!==undefined)state.hintLabel=String(next.hintLabel??'').trim()||'Give me a hint';
    if(next.hintDisabled!==undefined)state.hintDisabled=Boolean(next.hintDisabled);
    if(next.exampleActive!==undefined)state.exampleActive=Boolean(next.exampleActive);
    if(next.comparisonActive!==undefined)state.comparisonActive=Boolean(next.comparisonActive);
    if(next.action!==undefined)state.action=next.action;
    if(next.tipsEnabled!==undefined)state.tipsEnabled=Boolean(next.tipsEnabled);
    if(next.guideActive!==undefined)state.guideActive=Boolean(next.guideActive);
    // Set announcement ownership before replacing either copy's text.
    const live=state.guideActive||(coach&&state.tipsEnabled)?'off':'polite';
    if(guidance.getAttribute('aria-live')!==live)guidance.setAttribute('aria-live',live);
    if(lesson.textContent!==state.lessonTitle)lesson.textContent=state.lessonTitle;
    lesson.hidden=!state.lessonTitle.trim();
    const concise=state.shortMessage.trim()?state.shortMessage:state.message;
    if(guidance.textContent!==concise)guidance.textContent=concise;
    guidance.hidden=!concise.trim();
    const hasExplanation=Boolean(state.message.trim()&&state.message!==concise);
    if(detail.textContent!==state.message)detail.textContent=state.message;
    if(guidanceChanged||!hasExplanation)explanation.open=false;
    if(!hasExplanation&&explanation.contains(document.activeElement))example.focus({preventScroll:true});
    explanation.hidden=!hasExplanation;
    const hasAction=Boolean(state.action&&typeof onAction==='function'&&!state.comparisonActive);
    const actionLabel=String(state.action?.label||'Show me');
    action.hidden=!hasAction;
    if(action.textContent!==actionLabel)action.textContent=actionLabel;
    if(coach){
      const coachHadFocus=coach.contains(document.activeElement);
      if(!state.tipsEnabled||state.guideActive)setQuickOpen(false);
      coach.hidden=!state.tipsEnabled;
      const live=state.guideActive||!state.tipsEnabled?'off':'polite';
      if(coachMessage.getAttribute('aria-live')!==live)coachMessage.setAttribute('aria-live',live);
      if(coachMessage.textContent!==concise)coachMessage.textContent=concise;
      ask.disabled=state.guideActive;
      quickHint.disabled=state.guideActive||state.hintDisabled||typeof onHint!=='function';
      quickHint.setAttribute('aria-label',state.hintLabel);
      quickExample.disabled=state.guideActive||typeof onExample!=='function';
      quickExample.setAttribute('aria-pressed',String(state.exampleActive));
      quickTask.disabled=state.guideActive||typeof onOpen!=='function';
      if(!hasAction&&document.activeElement===coachAction)ask.focus({preventScroll:true});
      coachAction.hidden=!hasAction;coachAction.disabled=state.guideActive;
      const compactLabel=compactActions[state.action?.type]||actionLabel;
      if(coachAction.textContent!==compactLabel)coachAction.textContent=compactLabel;
      const context=state.action?.type==='select'?actionLabel.replace(/^(?:show|select)\s+/i,''):actionLabel;
      const accessibleLabel=actionLabel.toLowerCase().includes(compactLabel.toLowerCase())?actionLabel:compactLabel+': '+context;
      coachAction.setAttribute('aria-label',accessibleLabel);
      const tipsLabel=state.tipsEnabled?'Pause live tips':'Resume live tips';
      if(tips.textContent!==tipsLabel)tips.textContent=tipsLabel;
      tips.setAttribute('aria-pressed',String(state.tipsEnabled));
      if(!state.tipsEnabled&&coachHadFocus&&!state.guideActive)tips.focus({preventScroll:true});
    }
    example.setAttribute('aria-pressed',String(state.exampleActive));
    example.disabled=typeof onExample!=='function';
    if(hint.textContent!==state.hintLabel)hint.textContent=state.hintLabel;
    hint.disabled=state.hintDisabled||typeof onHint!=='function';
    // A new instruction must not inherit a previous lesson's celebration.
    // The caller explicitly requests reactions after the actual result exists.
    const mood=state.guideActive?'idle':moods.has(next.mood)?next.mood:contentChanged?'idle':null;
    if(mood){
      const version=++reactionVersion;
      // Let bindPip observe updated text before applying static reduced-motion
      // feedback. A later instruction supersedes a queued older reaction.
      view.queueMicrotask(()=>{if(!disposed&&version===reactionVersion){reactPip(face,mood);if(coachFace)reactPip(coachFace,mood);}});
    }
  }

  function destroy() {
    if(disposed)return;
    disposed=true;stopPip();stopCoach();abort.abort();motionObserver?.disconnect();panel.remove();coach?.remove();
  }
  update({lessonTitle,message,shortMessage});
  return {update,get tipsEnabled(){return state.tipsEnabled;},destroy};
}
