import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {designModules,designCases,normalizeDesignProgress,initialDesignValues,checkDesignCase,designProgressKey} from '../src/design-systems-data.js';
import {designSpecimen,mountDesignSystems} from '../src/design-systems.js';
import {learningSummary,mountLearningDashboard} from '../src/learning-dashboard.js';
import {splitLearningProgress} from '../src/academy-account.js';
import {byId} from '../src/catalog.js';
test('all thirty labs have real linked examples and reachable acceptance conditions',()=>{
 assert.equal(designModules.length,6);assert.equal(designCases.length,30);assert.equal(new Set(designCases.map(q=>q.id)).size,30);
 for(const q of designCases){assert.ok(byId.has(q.example),q.example);const start=initialDesignValues(q);assert.equal(checkDesignCase(q,start),false,q.id);const solution=Object.fromEntries(q.controls.map(c=>[c.key,c.pass[0]]));assert.equal(checkDesignCase(q,solution),true,q.id);assert.notEqual(designSpecimen(q,start),designSpecimen(q,solution),q.id);}
});
test('progress is versioned and excludes unknown or other-course cases',()=>{
 assert.deepEqual(splitLearningProgress([{course_version:'foundations-v1',case_id:'fundamentals-1'},{course_version:'design-systems-v1',case_id:'design-type-1'},{course_version:'design-systems-v1',case_id:'fundamentals-2'}]),{foundations:{completed:['fundamentals-1']},design:{completed:['design-type-1']}});
 assert.equal(learningSummary({completed:['fundamentals-1']},{completed:['design-type-1']})[1].completed,1);
 assert.deepEqual(normalizeDesignProgress({completed:['design-type-1','design-type-1','unknown']}),{completed:['design-type-1']});
});
test('design lab updates specimen, checks actual controls, and persists in account scope',()=>{
 const dom=new JSDOM('<main></main>',{url:'https://example.test/'});const host=dom.window.document.querySelector('main');let saved;
 const c=mountDesignSystems(host,{lessonId:'design-type',account:{userId:'a',designProgress:{completed:[]},onDesignProgress:s=>saved=structuredClone(s)}});
 try{host.querySelector('[data-ds-action="check"]').click();assert.match(host.textContent,/Not quite/);for(const [k,v] of [['titleSize',32],['bodySize',16]]){const el=host.querySelector('[data-ds-key="'+k+'"]');el.value=v;el.dispatchEvent(new dom.window.Event('input',{bubbles:true}));}host.querySelector('[data-ds-action="check"]').click();assert.match(host.textContent,/Meets the brief/);assert.deepEqual(saved,{completed:['design-type-1']});assert.equal(dom.window.localStorage.getItem(designProgressKey()),null);assert.deepEqual(JSON.parse(dom.window.localStorage.getItem(designProgressKey('a'))),saved);}
 finally{c.destroy();dom.window.close();}
});
test('dashboard counts both courses and reuses existing bookmarks',()=>{
 const dom=new JSDOM('<main></main>',{url:'https://example.test/'});const host=dom.window.document.querySelector('main');dom.window.localStorage.setItem('retouch.favorites',JSON.stringify(['type-scale','bad']));
 const c=mountLearningDashboard(host,{account:{userId:'a',progress:{completed:['fundamentals-1']},designProgress:{completed:['design-type-1']}}});
 try{assert.match(host.textContent,/2 \/ 100/);assert.ok(host.querySelector('a[href="#/example/type-scale"]'));assert.ok(host.querySelector('a[href="#/learn/cases/ui-design"]'));}
 finally{c.destroy();dom.window.close();}
});
