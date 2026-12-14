import {pipMarkup,bindPip,reactPip} from './playground-mascot.js';

const moods=new Set(['idle','happy','curious','speaking','celebrate','blink']);
let instructorSequence=0;

/** Authored lesson guidance. The course owns examples, hints, and completion. */
export function mountCoursePip(host,{lessonTitle='',message='',dockHost,onOpen,onAction,onExample,onHint,onTipsChange}={}) {
  const document=host?.ownerDocument,view=document?.defaultView;
  if(!view)throw new TypeError('Course Pip needs a host element.');
  const abort=new view.AbortController(),headingId='course-pip-title-'+(++instructorSequence);
  let disposed=false,reactionVersion=0;
  const state={lessonTitle:'',message:'',hintLabel:'Give me a hint',hintDisabled:false,exampleActive:false,action:null,tipsEnabled:true,guideActive:false};
  const panel=document.createElement('aside');
  panel.className='course-pip';panel.setAttribute('aria-labelledby',headingId);
  panel.innerHTML='<div class="course-pip-head">'+pipMarkup({className:'course-pip-avatar'})+
    '<div class="course-pip-identity"><h2 id="'+headingId+'">Pip · your instructor</h2><p class="course-pip-lesson"></p></div></div>'+
    '<p class="course-pip-message" role="status" aria-live="polite" aria-atomic="true"></p>'+
    '<button type="button" class="course-pip-next-action" hidden></button>'+
    '<div class="course-pip-actions"><button type="button" class="course-pip-example" aria-pressed="false">Show an example</button>'+
    '<button type="button" class="course-pip-hint">Give me a hint</button></div>'+
    '<button type="button" class="course-pip-tips" aria-pressed="true" hidden>Live tips on</button>';
  const face=panel.querySelector('.pip-face'),lesson=panel.querySelector('.course-pip-lesson'),guidance=panel.querySelector('.course-pip-message');
  const example=panel.querySelector('.course-pip-example'),hint=panel.querySelector('.course-pip-hint');
  const action=panel.querySelector('.course-pip-next-action'),tips=panel.querySelector('.course-pip-tips');
  host.append(panel);
  let coach,coachMessage,coachFace;
  if(dockHost){
    coach=document.createElement('aside');coach.className='course-pip-coach';coach.setAttribute('aria-label','Pip’s live guidance');
    coach.innerHTML=pipMarkup({className:'course-pip-coach-avatar'})+'<div class="course-pip-coach-copy"><span>Pip’s tip</span><p class="course-pip-coach-message" role="status" aria-live="polite" aria-atomic="true"></p></div><button type="button" class="course-pip-coach-open" aria-label="Open Pip guidance">More</button>';
    coachMessage=coach.querySelector('.course-pip-coach-message');coachFace=coach.querySelector('.pip-face');dockHost.append(coach);
    tips.hidden=false;
    coach.querySelector('button').addEventListener('click',()=>onOpen?.(),{signal:abort.signal});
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
  action.addEventListener('click',()=>{if(!disposed&&state.action)onAction?.(state.action);},{signal:abort.signal});
  tips.addEventListener('click',()=>{
    if(disposed)return;
    update({tipsEnabled:!state.tipsEnabled});onTipsChange?.(state.tipsEnabled);
  },{signal:abort.signal});

  function update(next={}) {
    if(disposed)return;
    let contentChanged=false;
    for(const key of ['lessonTitle','message']){
      if(next[key]===undefined)continue;
      const value=String(next[key]??'');
      if(value!==state[key]){state[key]=value;contentChanged=true;}
    }
    if(next.hintLabel!==undefined)state.hintLabel=String(next.hintLabel??'').trim()||'Give me a hint';
    if(next.hintDisabled!==undefined)state.hintDisabled=Boolean(next.hintDisabled);
    if(next.exampleActive!==undefined)state.exampleActive=Boolean(next.exampleActive);
    if(next.action!==undefined)state.action=next.action;
    if(next.tipsEnabled!==undefined)state.tipsEnabled=Boolean(next.tipsEnabled);
    if(next.guideActive!==undefined)state.guideActive=Boolean(next.guideActive);
    if(lesson.textContent!==state.lessonTitle)lesson.textContent=state.lessonTitle;
    lesson.hidden=!state.lessonTitle.trim();
    if(guidance.textContent!==state.message)guidance.textContent=state.message;
    guidance.hidden=!state.message.trim();
    if(coach){
      coach.hidden=!state.tipsEnabled;
      coachMessage.setAttribute('aria-live',state.guideActive?'off':'polite');
      if(coachMessage.textContent!==state.message)coachMessage.textContent=state.message;
      // Only one instructor live region speaks; the expanded copy stays readable.
      guidance.setAttribute('aria-live',state.tipsEnabled||state.guideActive?'off':'polite');
      tips.textContent=state.tipsEnabled?'Pause live tips':'Resume live tips';
      tips.setAttribute('aria-pressed',String(state.tipsEnabled));
    }
    action.hidden=!state.action||typeof onAction!=='function';
    action.textContent=state.action?.label||'';
    example.setAttribute('aria-pressed',String(state.exampleActive));
    example.disabled=typeof onExample!=='function';
    if(hint.textContent!==state.hintLabel)hint.textContent=state.hintLabel;
    hint.disabled=state.hintDisabled||typeof onHint!=='function';
    // A new instruction must not inherit a previous lesson's celebration.
    // The caller explicitly requests reactions after the actual result exists.
    const mood=moods.has(next.mood)?next.mood:contentChanged?'idle':null;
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
  update({lessonTitle,message});
  return {update,get tipsEnabled(){return state.tipsEnabled;},destroy};
}
