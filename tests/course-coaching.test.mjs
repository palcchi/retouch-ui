import test from 'node:test';
import assert from 'node:assert/strict';
import {courseLessons,courseEvidenceKeys,evaluateExercise} from '../src/course-data.js';
import {getCourseBrief,getCourseGuidance} from '../src/course-coaching.js';

const clone=value=>JSON.parse(JSON.stringify(value));
const evidence=Object.fromEntries(courseEvidenceKeys.map(key=>[key,true]));
const lesson=id=>courseLessons.find(item=>item.id===id);
const initial=(id,stage='practice')=>clone(lesson(id)[stage].initial);
const example=(id,stage='practice')=>clone(lesson(id)[stage].example);
function guidance(id,event,options={}) {
  return getCourseGuidance({lessonId:id,model:initial(id),event,...options});
}
function freeze(value) {
  if(value&&typeof value==='object'){
    Object.values(value).forEach(freeze);Object.freeze(value);
  }
  return value;
}
function assertUsableAction(action,currentLesson) {
  if(!action)return;
  assert.ok(['select','mode','viewport','check'].includes(action.type));
  assert.ok(action.label.trim());
  if(action.key)assert.ok(currentLesson.focus.includes(action.key),action.key+' must be available in '+currentLesson.id);
  if(action.type==='select')assert.equal(action.mode,'edit');
  if(action.type==='mode')assert.equal(action.mode,'try');
  if(action.type==='viewport')assert.equal(action.viewport,'phone');
}
function assertCompactGuidance(value) {
  assert.ok(value,'the event has guidance');
  assert.equal(typeof value.shortMessage,'string',value.id);
  assert.ok(value.shortMessage.trim().length>20,value.id+' has a useful short cue');
  assert.ok(value.shortMessage.length<=90,value.id+' fits the compact Pip bubble');
  assert.equal(/\.\.\.|…|undefined/.test(value.shortMessage),false,value.id+' has complete authored copy');
}

test('all 18 stages have distinct, usable case briefs without prescribing numeric answers',()=>{
  const ids=new Set();
  for(const current of courseLessons){
    const practice=getCourseBrief(current.id,'practice');
    const challenge=getCourseBrief(current.id,'challenge');
    assert.notEqual(practice.case,challenge.case,current.id+' has a different transfer case');
    for(const stage of ['practice','challenge']){
      const brief=getCourseBrief(current.id,stage);
      ids.add(brief.id);assert.equal(brief.id,current.id+'/'+stage);
      for(const field of ['case','goal','firstActionText'])assert.ok(brief[field].length>20,field+' is useful');
      for(const [field,min,max] of [['shortCase',18,24],['shortGoal',8,12],['shortFirstAction',8,12]]){
        const words=brief[field].split(/\s+/).length;
        assert.ok(words>=min&&words<=max,brief.id+' '+field+' stays concise');
      }
      assert.ok(brief.shortCase.length<brief.case.length);
      assert.equal(brief.shortHints.length,current[stage].hints.length);
      for(const hint of brief.shortHints){
        assert.ok(hint.split(/\s+/).length>=8&&hint.split(/\s+/).length<=14);
        assert.ok(hint.length<=90,brief.id+' hint fits a compact bubble');
      }
      assert.ok(current.focus.includes(brief.firstAction.key));
      assert.equal(brief.firstAction.mode,'edit');assert.match(brief.firstAction.label,/^Select /);
      assert.equal(/\b\d+(?:[.–]\d+)?\s*(?:px|ms|ch)\b/.test(brief.goal+' '+brief.firstActionText),false);
      assert.equal(/\b\d+(?:[.–]\d+)?\s*(?:px|ms|ch)\b/.test(brief.shortGoal+' '+brief.shortFirstAction+' '+brief.shortHints.join(' ')),false);
      assert.deepEqual(brief.menus.map(item=>item.id),['components','pip','check','try']);
      assert.ok(brief.menus.every(item=>item.label&&item.description));
    }
  }
  assert.equal(ids.size,18);
  assert.equal(getCourseBrief('responsive').firstAction.viewport,'phone');
});

test('menu locations reflect the workspace and returned briefs do not share mutable state',()=>{
  const desktop=getCourseBrief('hierarchy'),phone=getCourseBrief('hierarchy','practice',{compact:true});
  assert.match(desktop.menus[0].description,/right panel/);assert.match(phone.menus[0].description,/bottom bar/);
  assert.equal(desktop.case,phone.case);assert.equal(desktop.goal,phone.goal);
  assert.equal(desktop.shortCase,phone.shortCase);assert.deepEqual(desktop.shortHints,phone.shortHints);
  phone.firstAction.key='unknown';phone.menus[0].description='changed';phone.menus.pop();phone.shortHints[0]='changed';
  const again=getCourseBrief('hierarchy','practice',{compact:true});
  assert.equal(again.firstAction.key,'titleSize');assert.equal(again.menus.length,4);assert.match(again.menus[0].description,/bottom bar/);
  assert.deepEqual(again.shortHints,desktop.shortHints);
  assert.equal(getCourseBrief('missing'),null);assert.equal(getCourseBrief('hierarchy','other'),null);
});

test('component selection explains only available controls and does not grade an unchanged design',()=>{
  for(const current of courseLessons){
    for(const key of current.focus){
      const value=guidance(current.id,{type:'select',key});
      assert.equal(value.id,current.id+'/practice/select/'+key);
      assert.match(value.message,/selected/);assert.equal(value.mood,'curious');
      assertCompactGuidance(value);assertUsableAction(value.action,current);
      assert.equal(value.action.type,'select');assert.equal(value.action.key,key);
      assert.match(value.action.label,/^Show (Heading|Text|Spacing|Button|Layout|Form|Motion|Sections)$/);
      assert.deepEqual(Object.keys(value.action).sort(),['key','label','mode','type']);
      assert.equal(/meets this brief|correct|well done|passed/i.test(value.message+' '+value.shortMessage),false);
    }
  }
  assert.equal(guidance('contrast',{type:'select',key:'titleSize'}),null);
  assert.equal(guidance('states',{type:'select',key:'duration'}),null);
  assert.match(guidance('states',{type:'select',key:'preserveInput'}).message,/Keep entered details/);
  assert.match(guidance('composition',{type:'select',key:'order'}).message,/handle.*arrow/);
});

test('settled slider guidance describes the actual direction without praising arbitrary edits',()=>{
  const before=initial('hierarchy');
  const larger=guidance('hierarchy',{type:'edit',key:'titleSize'},{previousModel:before,model:{...before,titleSize:21}});
  const smaller=guidance('hierarchy',{type:'edit',key:'titleSize'},{previousModel:before,model:{...before,titleSize:18}});
  assert.match(larger.message,/heading is larger/);assert.match(smaller.message,/heading is smaller/);
  assert.match(larger.message,/outside this brief/);assert.equal(larger.mood,'curious');
  assert.notEqual(larger.id,smaller.id);assert.equal(larger.action.key,'titleSize');
  assert.equal(/correct|improved|well done|meets this brief|passed/i.test(larger.message),false);
  assert.equal(guidance('hierarchy',{type:'edit',key:'titleSize'},{previousModel:before,model:clone(before)}),null);
  assert.equal(guidance('hierarchy',{type:'input',key:'titleSize'},{previousModel:before,model:{...before,titleSize:30}}),null);
});

test('compact edit cues reflect a real direction or the relevant next adjustment',()=>{
  const before=example('hierarchy');
  const larger=guidance('hierarchy',{type:'edit',key:'titleSize'},{previousModel:before,model:{...before,titleSize:35}});
  const smaller=guidance('hierarchy',{type:'edit',key:'titleSize'},{previousModel:before,model:{...before,titleSize:30}});
  assert.match(larger.shortMessage,/Heading size increased/);
  assert.match(smaller.shortMessage,/Heading size decreased/);
  assert.equal(larger.mood,'curious');assert.equal(smaller.mood,'curious');
  const outside=guidance('hierarchy',{type:'edit',key:'titleSize'},{previousModel:before,model:{...before,titleSize:20}});
  assert.match(outside.shortMessage,/Adjust Heading size.*brief/);
  assert.match(outside.message,/heading is smaller.*outside this brief/);
  assert.equal(outside.action.key,'titleSize');
  for(const value of [larger,smaller,outside]){
    assertCompactGuidance(value);
    assert.equal(/correct|improved|well done|brief is met|passed/i.test(value.shortMessage),false);
  }
});

test('valid visual settings invite Check without assigning completion or copying the example',()=>{
  const before=initial('hierarchy'),model={...example('hierarchy'),titleSize:35,bodySize:19};
  assert.equal(evaluateExercise('hierarchy','practice',model).passed,true);
  const value=guidance('hierarchy',{type:'edit',key:'titleSize'},{previousModel:before,model});
  assert.equal(value.mood,'curious');assert.equal(value.action.type,'check');
  assert.equal(/meets this brief|correct|passed|well done/i.test(value.message),false);
  assert.equal(model.titleSize,35);assert.equal(model.bodySize,19);
});

test('coupled settings and section order produce observations tied to actual relationships',()=>{
  const before=initial('spacing'),model={...before,padding:28,groupGap:10,sectionGap:12};
  const space=guidance('spacing',{type:'edit',keys:['padding','groupGap']},{previousModel:before,model});
  assert.match(space.message,/Several design settings changed together/);
  assert.equal(space.action.key,'sectionGap');assert.equal(space.mood,'curious');
  const start=initial('composition'),reordered={...start,order:['intro','booking','note','details']};
  const order=guidance('composition',{type:'edit',key:'order'},{previousModel:start,model:reordered});
  assert.match(order.message,/new reading order/);assert.match(order.message,/Booking appears before/);
  assert.equal(order.action.key,'order');assert.equal(order.mood,'curious');
});

test('setting recovery or motion options does not claim their behavior was exercised',()=>{
  const before=initial('states'),model=example('states');
  const value=guidance('states',{type:'edit',key:'preserveInput'},{previousModel:before,model});
  assert.equal(value.action.mode,'try');assert.equal(value.action.key,'inlineError');
  assert.equal(/failure test finished|retry reached|details were preserved|recovery succeeded/i.test(value.message),false);
  const motion=guidance('motion',{type:'edit',key:'duration'},{previousModel:initial('motion'),model:example('motion')});
  assert.equal(motion.action.mode,'try');assert.equal(motion.action.key,'duration');
  assert.equal(/replay finished|test finished|meets this brief/i.test(motion.message),false);
});

test('evidence guidance requires a newly observed supported flag and a consistent retry sequence',()=>{
  const model=example('states');
  assert.equal(guidance('states',{type:'evidence',keys:['testedFailure']},{model,evidence:{}}),null);
  assert.equal(guidance('states',{type:'evidence',keys:['testedFailure']},{model,evidence:{testedFailure:true},previousEvidence:{testedFailure:true}}),null);
  assert.equal(guidance('states',{type:'evidence',keys:['testedRetry']},{model,evidence:{testedRetry:true}}),null);
  assert.equal(guidance('hierarchy',{type:'evidence',keys:['testedFailure']},{evidence:{testedFailure:true}}),null);
  assert.equal(guidance('states',{type:'evidence'},{model,evidence:{testedFailure:true}}),null);
  const value=guidance('states',{type:'evidence'},{model,evidence:{testedFailure:true},previousEvidence:{}});
  assert.match(value.message,/failure test finished/);assert.equal(value.action.key,'recovery');assert.equal(value.action.mode,'try');
  assert.match(value.shortMessage,/failure test finished.*Use Try again/);
});

test('failure and replay follow-ups keep the spoken instruction aligned with the returned action',()=>{
  const weak=guidance('states',{type:'evidence',keys:['testedFailure']},{evidence:{testedFailure:true}});
  assert.match(weak.message,/generic failure feedback/);assert.equal(weak.action.type,'select');assert.equal(weak.action.key,'inlineError');
  assert.equal(/use Try again/i.test(weak.message),false,'do not direct a learner to a missing retry action');
  assert.match(weak.shortMessage,/failure test finished.*feedback setting/);
  assert.equal(/use Try again/i.test(weak.shortMessage),false);
  const replay=guidance('motion',{type:'evidence',keys:['playedMotion']},{evidence:{playedMotion:true}});
  assert.match(replay.message,/current movement/);assert.equal(replay.action.type,'select');assert.equal(replay.action.key,'motionStyle');
  const ready=guidance('motion',{type:'evidence',keys:['playedMotion']},{model:example('motion'),evidence:{playedMotion:true}});
  assert.match(ready.message,/Test reduced motion/);assert.equal(ready.action.mode,'try');assert.equal(ready.action.key,'respectReduced');
  assert.match(ready.shortMessage,/Replay finished.*Test reduced motion/);
});

test('successful tests acknowledge observed results but leave the overall design to Check',()=>{
  const retry=guidance('states',{type:'evidence',keys:['testedRetry']},{model:example('states'),evidence:{testedFailure:true,testedRetry:true},previousEvidence:{testedFailure:true}});
  assert.match(retry.message,/retry reached confirmation/);assert.equal(retry.mood,'happy');assert.equal(retry.action.type,'check');
  assert.match(retry.shortMessage,/Retry reached confirmation.*Check/);
  assert.equal(/meets this brief|brief is met|passed|completed the lesson/i.test(retry.message+' '+retry.shortMessage),false);
  const phone=guidance('responsive',{type:'evidence',keys:['viewedPhone']},{model:example('responsive'),evidence:{viewedPhone:true}});
  assert.match(phone.message,/Phone view was opened/);assert.equal(phone.action.type,'check');
  assert.match(phone.shortMessage,/Phone preview opened/);
  assert.equal(/device tested|phone works perfectly|meets this brief/i.test(phone.message+' '+phone.shortMessage),false);
  const reduced=guidance('motion',{type:'evidence',keys:['testedReduced']},{model:{...example('motion'),respectReduced:false},evidence:{playedMotion:true,testedReduced:true}});
  assert.match(reduced.message,/Respect reduced motion is off/);assert.equal(reduced.action.key,'respectReduced');
  assert.match(reduced.shortMessage,/test finished.*Review Respect reduced motion/);
  assert.equal(/movement remained|without movement|motion stopped/i.test(reduced.message+' '+reduced.shortMessage),false,'OS preference can override the exercise setting');
});

test('each explicit Check follows fresh authored criteria, including all 18 valid stage examples',()=>{
  for(const current of courseLessons){
    for(const stage of ['practice','challenge']){
      const passed=guidance(current.id,{type:'check'},{stage,model:example(current.id,stage),evidence});
      assert.equal(passed.mood,'celebrate');assert.equal(passed.id,current.id+'/'+stage+'/check/passed');assert.equal(passed.action,null);
      assertCompactGuidance(passed);assert.match(passed.shortMessage,/brief (?:is )?met/);
      const failed=guidance(current.id,{type:'check'},{stage,model:initial(current.id,stage),evidence:{},result:{passed:true,checks:[]}});
      const actual=evaluateExercise(current.id,stage,initial(current.id,stage),{}).checks.find(check=>!check.passed);
      assert.equal(failed.mood,'curious');assert.equal(failed.id,current.id+'/'+stage+'/check/'+actual.id);
      assertCompactGuidance(failed);
      assertUsableAction(failed.action,current);
    }
  }
  const stale=evaluateExercise('states','practice',example('states'),evidence);
  const value=guidance('states',{type:'check'},{model:example('states'),evidence:{},result:stale});
  assert.equal(value.mood,'curious');assert.equal(value.action.key,'inlineError');assert.match(value.message,/need a failure test/);
});

test('all stages keep concise authored cues for controls, edits, and observed trials',()=>{
  for(const current of courseLessons)for(const stage of ['practice','challenge']){
    const start=initial(current.id,stage),ready=example(current.id,stage);
    for(const key of current.focus){
      assertCompactGuidance(guidance(current.id,{type:'select',key},{stage,model:ready}));
      assertCompactGuidance(guidance(current.id,{type:'edit',key},{stage,model:ready}));
      if(JSON.stringify(start[key])!==JSON.stringify(ready[key])){
        const edited={...ready,[key]:clone(start[key])};
        assertCompactGuidance(guidance(current.id,{type:'edit',key},{stage,previousModel:ready,model:edited}));
        assertCompactGuidance(guidance(current.id,{type:'edit',key},{stage,previousModel:edited,model:ready}));
      }
    }
    const multi=guidance(current.id,{type:'edit',keys:current.focus},{stage,previousModel:start,model:ready});
    assertCompactGuidance(multi);
    for(const key of courseEvidenceKeys)for(const model of [start,ready]){
      for(const observed of [{[key]:true,...(key==='testedRetry'?{testedFailure:true}:{})},evidence]){
        const value=guidance(current.id,{type:'evidence',key},{stage,model,evidence:observed,previousEvidence:{}});
        if(value){assertCompactGuidance(value);assertUsableAction(value.action,current);}
      }
    }
  }
});

test('coaching is deterministic, does not mutate inputs, and rejects unavailable or malformed requests',()=>{
  const request=freeze({lessonId:'hierarchy',stage:'practice',event:{type:'edit',key:'titleSize'},model:{...initial('hierarchy'),titleSize:28},previousModel:initial('hierarchy'),evidence:{},result:{passed:true,checks:[]}});
  const before=JSON.stringify(request),first=getCourseGuidance(request),second=getCourseGuidance(request);
  assert.deepEqual(first,second);assert.equal(JSON.stringify(request),before);
  assert.equal(getCourseGuidance(),null);
  assert.equal(getCourseGuidance({...request,lessonId:'missing'}),null);
  assert.equal(getCourseGuidance({...request,stage:'unknown'}),null);
  assert.equal(getCourseGuidance({...request,model:{titleSize:32}}),null);
  assert.equal(getCourseGuidance({...request,event:{type:'idle'}}),null);
  assert.equal(getCourseGuidance({...request,event:null}),null);
});
