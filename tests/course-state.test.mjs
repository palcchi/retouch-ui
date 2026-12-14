import test from 'node:test';
import assert from 'node:assert/strict';
import {courseInfo,courseLessons,courseModelDefaults,courseEvidenceKeys,getCourseLesson,createInitialModel,evaluateExercise,isValidCourseModel} from '../src/course-data.js';
import {COURSE_PROGRESS_KEY,createCourseProgress,sanitizeCourseProgress,readCourseProgress,saveCourseProgress,getLessonProgress,sanitizeModel,updateCourseDraft,recordEvaluation,getNextLessonId} from '../src/course-state.js';

const modes=['practice','challenge'];
const proof=Object.fromEntries(courseEvidenceKeys.map(key=>[key,true]));
const copy=value=>structuredClone(value);
const example=(id,mode='practice')=>copy(getCourseLesson(id)[mode].example);
function check(progress,id,mode='practice',model=example(id,mode),evidence=proof,hints=0){
  return recordEvaluation(progress,id,mode,evaluateExercise(id,mode,model,evidence),model,evidence,hints);
}
function storage(){
  const values=new Map();
  return {getItem:key=>values.get(key)||null,setItem:(key,value)=>values.set(key,value),values};
}

test('nine authored lessons provide distinct practice and transfer starts, useful hints, and valid worked examples',()=>{
  assert.deepEqual(courseLessons.map(item=>item.id),['hierarchy','spacing','typography','contrast','responsive','states','motion','composition','capstone']);
  assert.equal(courseInfo.lessonCount,9);
  assert.match(courseInfo.timingNote,/estimates/);
  for(const lesson of courseLessons){
    assert.notEqual(lesson.practice.title,lesson.challenge.title,lesson.id+' transfers to changed content');
    assert.notDeepEqual(lesson.practice.initial,lesson.challenge.initial,lesson.id+' has a changed starting model');
    assert.ok(lesson.focus.every(key=>Object.hasOwn(courseModelDefaults,key)));
    for(const mode of modes){
      const activity=lesson[mode],initial=createInitialModel(lesson.id,mode);
      assert.equal(activity.details.length,2);
      assert.ok(activity.hints.length>=2&&activity.hints.length<=3);
      assert.ok(activity.task&&activity.intro&&activity.note);
      assert.ok(isValidCourseModel(initial));
      assert.equal(evaluateExercise(lesson.id,mode,initial,proof).passed,false,lesson.id+' '+mode+' has something to repair');
      const result=evaluateExercise(lesson.id,mode,activity.example,proof);
      assert.equal(result.passed,true,lesson.id+' '+mode+' example meets the brief');
      assert.equal(new Set(result.checks.map(item=>item.id)).size,result.checks.length);
      assert.ok(result.checks.every(item=>item.label&&item.detail&&typeof item.passed==='boolean'));
    }
  }
});

test('criteria accept different valid solutions instead of matching the worked example',()=>{
  for(const answer of [
    {titleSize:30,bodySize:18,primaryStyle:'solid'},
    {titleSize:40,bodySize:20,primaryStyle:'solid'}
  ])assert.equal(evaluateExercise('hierarchy','practice',{...example('hierarchy'),...answer}).passed,true);
  for(const answer of [
    {padding:24,groupGap:8,sectionGap:20},
    {padding:32,groupGap:12,sectionGap:36}
  ])assert.equal(evaluateExercise('spacing','practice',{...example('spacing'),...answer}).passed,true);
  for(const ink of ['#171717','#525252'])for(const primaryStyle of ['solid','outline'])assert.equal(evaluateExercise('contrast','practice',{...example('contrast'),ink,primaryStyle}).passed,true);
  for(const order of [['intro','details','note','booking'],['intro','note','details','booking']])assert.equal(evaluateExercise('composition','challenge',{...example('composition','challenge'),order}).passed,true);
});

test('checks target the named brief and transfer constraints, with specific feedback on the remaining issue',()=>{
  const broad={...example('hierarchy'),layout:'fixed',recovery:false};
  assert.equal(evaluateExercise('hierarchy','practice',broad).passed,true,'the first lesson does not grade an unintroduced recovery setting');
  const tooWide={...example('typography'),measure:58};
  assert.equal(evaluateExercise('typography','practice',tooWide).passed,true);
  const transfer=evaluateExercise('typography','challenge',tooWide);
  assert.equal(transfer.passed,false);
  assert.match(transfer.checks.find(item=>item.id==='measure').detail,/38–54 ch/);
  const lowContrast=evaluateExercise('contrast','practice',{...example('contrast'),ink:'#a3a3a3'});
  assert.equal(lowContrast.checks.find(item=>item.id==='contrast').passed,false);
  assert.match(lowContrast.checks.find(item=>item.id==='contrast').detail,/4.5:1/);
});

test('phone, recovery and motion exercises require actual recorded tests as well as valid settings',()=>{
  for(const id of ['responsive','states','motion','capstone']){
    for(const mode of modes){
      assert.equal(evaluateExercise(id,mode,example(id,mode),{}).passed,false,id+' needs interaction evidence');
      assert.equal(evaluateExercise(id,mode,example(id,mode),proof).passed,true);
      assert.equal(evaluateExercise(id,mode,createInitialModel(id,mode),proof).passed,false,id+' cannot be completed with evidence alone');
    }
  }
  assert.equal(evaluateExercise('states','practice',example('states'),{testedRetry:true}).passed,false,'Retry alone cannot establish a failure/recovery path');
  assert.equal(evaluateExercise('motion','practice',example('motion'),{playedMotion:true,testedReduced:'true'}).passed,false);
  assert.equal(evaluateExercise('responsive','practice',example('responsive'),{viewedPhone:1}).passed,false);
});

test('invalid exercises and malformed model values never become passing answers',()=>{
  for(const invalid of [null,{}, {...example('hierarchy'),titleSize:NaN},{...example('hierarchy'),titleSize:'32'}, {...example('hierarchy'),titleSize:Infinity}, {...example('hierarchy'),order:['intro','intro','note','booking']}, {...example('hierarchy'),primaryStyle:'bright'}]){
    const result=evaluateExercise('hierarchy','practice',invalid,proof);
    assert.equal(result.passed,false);
    assert.equal(result.checks[0].id,'model');
  }
  assert.equal(evaluateExercise('missing','practice',example('hierarchy')).passed,false);
  assert.equal(evaluateExercise('hierarchy','missing',example('hierarchy')).passed,false);
});

test('initial models and sanitized drafts own their arrays and retain only supported fields',()=>{
  const first=createInitialModel('composition','practice'),second=createInitialModel('composition','practice');
  first.order.reverse();assert.notDeepEqual(first.order,second.order);
  assert.deepEqual(second.order,getCourseLesson('composition').practice.initial.order);
  const repaired=sanitizeModel({titleSize:'999',bodySize:17,order:['booking'],unknown:'ignored',ink:'red',preserveInput:'yes'},createInitialModel('hierarchy'));
  assert.equal(repaired.titleSize,20);assert.equal(repaired.bodySize,17);
  assert.equal(repaired.ink,'#171717');assert.equal(repaired.preserveInput,true);
  assert.equal(Object.hasOwn(repaired,'unknown'),false);
  assert.ok(isValidCourseModel(repaired));
});

test('progress hydration handles unavailable, malformed, outdated and unknown data without losing valid known drafts',()=>{
  const empty=createCourseProgress();
  for(const value of ['{broken','null','[]',JSON.stringify({version:99})])assert.deepEqual(readCourseProgress({getItem:()=>value}),empty);
  assert.deepEqual(readCourseProgress({getItem(){throw new Error('blocked');}}),empty);
  assert.deepEqual(readCourseProgress(),empty);
  const raw=createCourseProgress();raw.currentLesson='missing';raw.extra='ignore';raw.lessons.unknown={passed:true};
  raw.lessons.spacing.practice.draft.padding=30;
  raw.lessons.spacing.practice.draft.groupGap='wrong';
  raw.lessons.spacing.practice.attempts=-3;
  raw.lessons.spacing.practice.hintsUsed=2.5;
  raw.lessons.spacing.reflection='A'.repeat(1200);
  const read=sanitizeCourseProgress(raw);
  assert.equal(read.currentLesson,'hierarchy');assert.equal(Object.hasOwn(read,'extra'),false);assert.equal(Object.hasOwn(read.lessons,'unknown'),false);
  assert.equal(read.lessons.spacing.practice.draft.padding,30);
  assert.equal(read.lessons.spacing.practice.draft.groupGap,24,'a malformed field falls back to the exercise start');
  assert.equal(read.lessons.spacing.practice.attempts,0);assert.equal(read.lessons.spacing.practice.hintsUsed,0);
  assert.equal(read.lessons.spacing.reflection.length,1000);
});

test('a claimed result cannot award a pass and a challenge cannot finish before its practice',()=>{
  const start=createCourseProgress(),wrong=createInitialModel('hierarchy');
  let value=recordEvaluation(start,'hierarchy','practice',{passed:true},wrong,proof);
  assert.equal(value.lessons.hierarchy.practice.passed,false);
  assert.equal(value.lessons.hierarchy.practice.attempts,1);
  value=check(value,'hierarchy','challenge');
  assert.equal(value.lessons.hierarchy.challenge.passed,false);
  assert.equal(value.lessons.hierarchy.completedAt,null);
  value=check(value,'hierarchy','practice');value=check(value,'hierarchy','challenge');
  assert.equal(value.lessons.hierarchy.practice.passed,true);assert.equal(value.lessons.hierarchy.challenge.passed,true);
  assert.ok(Number.isFinite(Date.parse(value.lessons.hierarchy.completedAt)));
  assert.equal(start.lessons.hierarchy.practice.attempts,0,'operations are immutable');
});

test('stored passes are re-evaluated, and corrupt drafts or evidence cannot be repaired into completion',()=>{
  let value=check(check(createCourseProgress(),'states'),'states','challenge');
  assert.equal(sanitizeCourseProgress(value).lessons.states.challenge.passed,true);
  const conditions=[
    p=>{p.lessons.states.practice.draft.preserveInput=false;},
    p=>{p.lessons.states.practice.draft.preserveInput='true';},
    p=>{delete p.lessons.states.practice.draft.duration;},
    p=>{p.lessons.states.practice.evidence.testedRetry='true';},
    p=>{p.lessons.states.practice.evidence.testedFailure=false;},
    p=>{p.lessons.states.practice.attempts=0;}
  ];
  for(const corrupt of conditions){
    const raw=copy(value);corrupt(raw);raw.lessons.states.practice.passed=true;
    const restored=sanitizeCourseProgress(raw).lessons.states;
    assert.equal(restored.practice.passed,false);assert.equal(restored.challenge.passed,false);assert.equal(restored.completedAt,null);
  }
});

test('every design edit invalidates Check while retaining draft work, attempts, hints and reflection',()=>{
  let before=check(createCourseProgress(),'hierarchy','practice',example('hierarchy'),{},3);
  before=check(before,'hierarchy','challenge',example('hierarchy','challenge'),{},1);
  before.lessons.hierarchy.reflection='I gave the title a clear lead.';
  const edited={...before.lessons.hierarchy.practice.draft,titleSize:34};
  assert.equal(evaluateExercise('hierarchy','practice',edited).passed,true,'the edited answer itself is still valid');
  const after=updateCourseDraft(before,'hierarchy','practice',edited);
  assert.equal(after.lessons.hierarchy.practice.passed,false);assert.equal(after.lessons.hierarchy.challenge.passed,false);assert.equal(after.lessons.hierarchy.completedAt,null);
  assert.equal(after.lessons.hierarchy.practice.attempts,1);assert.equal(after.lessons.hierarchy.practice.hintsUsed,3);
  assert.equal(after.lessons.hierarchy.reflection,before.lessons.hierarchy.reflection);
  assert.deepEqual(after.lessons.hierarchy.challenge.draft,before.lessons.hierarchy.challenge.draft);
  assert.equal(before.lessons.hierarchy.practice.passed,true);
  const checked=check(after,'hierarchy','practice',edited,{});
  assert.equal(checked.lessons.hierarchy.practice.passed,true);
  assert.equal(checked.lessons.hierarchy.challenge.passed,false,'challenge needs a new explicit Check');
});

test('reset clears earned evidence without erasing attempts, hints or the other stage',()=>{
  let value=check(createCourseProgress(),'motion','practice',example('motion'),proof,4);
  value=updateCourseDraft(value,'motion','challenge',{...example('motion','challenge'),duration:200},{playedMotion:true});
  const after=updateCourseDraft(value,'motion','practice',createInitialModel('motion','practice'),{});
  const stage=after.lessons.motion.practice;
  assert.equal(stage.passed,false);assert.equal(stage.attempts,1);assert.equal(stage.hintsUsed,4);
  assert.ok(Object.values(stage.evidence).every(item=>item===false));
  assert.deepEqual(stage.draft,createInitialModel('motion','practice'));
  assert.equal(after.lessons.motion.challenge.draft.duration,200);
  assert.equal(after.lessons.motion.challenge.evidence.playedMotion,true);
});

test('evidence snapshots are explicit and drafts do not earn a pass before Check',()=>{
  let value=updateCourseDraft(createCourseProgress(),'responsive','practice',example('responsive'),{viewedPhone:true});
  assert.equal(value.lessons.responsive.practice.passed,false);
  value=updateCourseDraft(value,'responsive','practice',example('responsive'),{});
  assert.equal(value.lessons.responsive.practice.evidence.viewedPhone,false);
  value=check(value,'responsive','practice',example('responsive'),{});
  assert.equal(value.lessons.responsive.practice.passed,false);
  value=check(value,'responsive','practice',example('responsive'),{viewedPhone:true});
  assert.equal(value.lessons.responsive.practice.passed,true);
});

test('saving returns a storage result and preserves verified progress, hint counts and reflections',()=>{
  const local=storage();let value=check(check(createCourseProgress(),'contrast'),'contrast','challenge');
  value={...value,currentLesson:'spacing',lessons:{...value.lessons,contrast:{...value.lessons.contrast,reflection:'Both dark choices stay readable.',challenge:{...value.lessons.contrast.challenge,hintsUsed:2}}}};
  assert.equal(saveCourseProgress(local,value),true);assert.ok(local.values.has(COURSE_PROGRESS_KEY));
  const restored=readCourseProgress(local);
  assert.equal(restored.currentLesson,'spacing');assert.equal(restored.lessons.contrast.challenge.passed,true);
  assert.equal(restored.lessons.contrast.challenge.hintsUsed,2);assert.equal(restored.lessons.contrast.reflection,value.lessons.contrast.reflection);
  assert.equal(saveCourseProgress(undefined,value),false);
  assert.equal(saveCourseProgress({setItem(){throw new Error('quota');}},value),false);
  assert.equal(value.lessons.contrast.challenge.passed,true,'storage failure does not mutate in-memory work');
});

test('progression resumes the current unfinished lesson, remains navigable, and ends only after both stages',()=>{
  let value=createCourseProgress();assert.equal(getNextLessonId(value),'hierarchy');
  value=updateCourseDraft(value,'capstone','practice',createInitialModel('capstone'));
  assert.equal(getNextLessonId(value),'capstone','visiting a later lesson is supported');
  value=check(value,'capstone');assert.equal(getNextLessonId(value),'capstone','practice alone is incomplete');
  value=check(value,'capstone','challenge');assert.equal(getNextLessonId(value),'hierarchy');
  for(const lesson of courseLessons)if(lesson.id!=='capstone')for(const mode of modes)value=check(value,lesson.id,mode);
  assert.equal(getNextLessonId(value),null);
  value=updateCourseDraft(value,'spacing','challenge',createInitialModel('spacing','challenge'),{});
  assert.equal(getNextLessonId(value),'spacing');
  assert.equal(getLessonProgress(value,'spacing').practice.passed,true);
  assert.equal(getLessonProgress(value,'unknown'),undefined);
});
