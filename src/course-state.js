// Retouch UI original material. See LICENSE and ATTRIBUTION.md.
import {courseLessons,courseModelDefaults,courseModelLimits,courseModelChoices,courseEvidenceKeys,getCourseLesson,createInitialModel,evaluateExercise,isValidCourseModel} from './course-data.js';

export const COURSE_PROGRESS_VERSION=1;
export const COURSE_PROGRESS_KEY='retouch.course.progress.v1';
const modes=['practice','challenge'];
const booleanKeys=['inlineError','preserveInput','recovery','respectReduced'];
const sectionIds=courseModelDefaults.order;
const record=value=>!!value&&typeof value==='object'&&!Array.isArray(value);
const counter=value=>Number.isInteger(value)&&value>=0?Math.min(value,10000):0;
const evidenceFrom=value=>Object.fromEntries(courseEvidenceKeys.map(key=>[key,record(value)&&value[key]===true]));
const validOrder=value=>Array.isArray(value)&&value.length===sectionIds.length&&new Set(value).size===sectionIds.length&&value.every(id=>sectionIds.includes(id));
const complete=lesson=>lesson.practice.passed&&lesson.challenge.passed;

/** Keep only supported values, falling back field by field; always return fresh data. */
export function sanitizeModel(input,fallback=courseModelDefaults){
  const source=record(input)?input:{},base=record(fallback)?fallback:courseModelDefaults,result={};
  for(const [key,[min,max]] of Object.entries(courseModelLimits)){
    const valid=value=>typeof value==='number'&&Number.isFinite(value)&&value>=min&&value<=max;
    result[key]=valid(source[key])?source[key]:valid(base[key])?base[key]:courseModelDefaults[key];
  }
  for(const [key,choices] of Object.entries(courseModelChoices))result[key]=choices.includes(source[key])?source[key]:choices.includes(base[key])?base[key]:courseModelDefaults[key];
  for(const key of booleanKeys)result[key]=typeof source[key]==='boolean'?source[key]:typeof base[key]==='boolean'?base[key]:courseModelDefaults[key];
  result.order=[...(validOrder(source.order)?source.order:validOrder(base.order)?base.order:courseModelDefaults.order)];
  return result;
}
function freshStage(id,mode){return {draft:createInitialModel(id,mode),evidence:evidenceFrom({}),passed:false,attempts:0,hintsUsed:0};}
function freshLesson(id){return {practice:freshStage(id,'practice'),challenge:freshStage(id,'challenge'),completedAt:null,reflection:''};}
export function createCourseProgress(){
  return {version:COURSE_PROGRESS_VERSION,currentLesson:courseLessons[0].id,lessons:Object.fromEntries(courseLessons.map(lesson=>[lesson.id,freshLesson(lesson.id)]))};
}
function sanitizeStage(raw,id,mode){
  const value=record(raw)?raw:{},draft=sanitizeModel(value.draft,createInitialModel(id,mode)),evidence=evidenceFrom(value.evidence);
  const attempts=counter(value.attempts),hintsUsed=counter(value.hintsUsed);
  // Repair a corrupt draft for editing, but never award a pass from repaired values.
  const proofShape=record(value.evidence)&&courseEvidenceKeys.every(key=>typeof value.evidence[key]==='boolean');
  const passed=value.passed===true&&attempts>0&&proofShape&&isValidCourseModel(value.draft)&&evaluateExercise(id,mode,draft,evidence).passed;
  return {draft,evidence,passed,attempts,hintsUsed};
}
function completionDate(value){
  if(typeof value!=='string'||value.length>40||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(value))return null;
  const time=Date.parse(value);
  return Number.isFinite(time)&&new Date(time).toISOString()===value?value:null;
}
/** Recheck saved passes against their model and evidence. A saved boolean is insufficient. */
export function sanitizeCourseProgress(input){
  if(!record(input)||input.version!==COURSE_PROGRESS_VERSION)return createCourseProgress();
  const result=createCourseProgress(),source=record(input.lessons)?input.lessons:{};
  result.currentLesson=getCourseLesson(input.currentLesson)?input.currentLesson:courseLessons[0].id;
  for(const {id} of courseLessons){
    const raw=record(source[id])?source[id]:{},practice=sanitizeStage(raw.practice,id,'practice'),challenge=sanitizeStage(raw.challenge,id,'challenge');
    challenge.passed=practice.passed&&challenge.passed;
    result.lessons[id]={practice,challenge,completedAt:practice.passed&&challenge.passed?completionDate(raw.completedAt):null,reflection:typeof raw.reflection==='string'?raw.reflection.slice(0,1000):''};
  }
  return result;
}
export function readCourseProgress(storage){
  try{return sanitizeCourseProgress(JSON.parse(storage?.getItem(COURSE_PROGRESS_KEY)||'null'));}
  catch{return createCourseProgress();}
}
/** Returns false when storage is unavailable. The caller retains its in-memory progress. */
export function saveCourseProgress(storage,progress){
  try{
    if(typeof storage?.setItem!=='function')return false;
    storage.setItem(COURSE_PROGRESS_KEY,JSON.stringify(sanitizeCourseProgress(progress)));
    return true;
  }catch{return false;}
}
export function getLessonProgress(progress,id){return getCourseLesson(id)?sanitizeCourseProgress(progress).lessons[id]:undefined;}

/**
 * An edit/reset invalidates Check, even when the new values still meet the brief.
 * Evidence is a replacement snapshot, not a patch; merge partial UI evidence first.
 * Keep attempts, hints, reflection, and the other stage's draft.
 */
export function updateCourseDraft(progress,id,mode,model,evidence={}){
  const next=sanitizeCourseProgress(progress);
  if(!getCourseLesson(id)||!modes.includes(mode))return next;
  const lesson=next.lessons[id],stage=lesson[mode];
  stage.draft=sanitizeModel(model,createInitialModel(id,mode));
  stage.evidence=evidenceFrom(evidence);
  stage.passed=false;
  if(mode==='practice')lesson.challenge.passed=false;
  lesson.completedAt=null;
  next.currentLesson=id;
  return next;
}

/**
 * Record one explicit Check. `result` is accepted for the UI call contract, but
 * the authoritative result is recomputed from the supplied model and evidence.
 * A challenge requires that lesson's verified practice pass; navigation stays open.
 */
export function recordEvaluation(progress,id,mode,result,model,evidence={},hintsUsed=0){
  const next=sanitizeCourseProgress(progress);
  if(!getCourseLesson(id)||!modes.includes(mode))return next;
  const lesson=next.lessons[id],previous=lesson[mode],draft=sanitizeModel(model,createInitialModel(id,mode)),proof=evidenceFrom(evidence);
  const evaluated=evaluateExercise(id,mode,model,proof);
  void result;
  lesson[mode]={draft,evidence:proof,passed:isValidCourseModel(model)&&evaluated.passed&&(mode==='practice'||lesson.practice.passed),attempts:Math.min(previous.attempts+1,10000),hintsUsed:Math.max(previous.hintsUsed,counter(hintsUsed))};
  if(mode==='practice'&&!lesson.practice.passed)lesson.challenge.passed=false;
  lesson.completedAt=complete(lesson)?lesson.completedAt||new Date().toISOString():null;
  next.currentLesson=id;
  return next;
}

/** Resume the selected unfinished lesson, otherwise the first unfinished one. */
export function getNextLessonId(progress){
  const value=sanitizeCourseProgress(progress);
  if(!complete(value.lessons[value.currentLesson]))return value.currentLesson;
  return courseLessons.find(lesson=>!complete(value.lessons[lesson.id]))?.id||null;
}
