import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {mountCourseControls,courseFieldDefinitions} from '../src/course-controls.js';

const initial={titleSize:20,bodySize:18,lineHeight:1.4,measure:60,padding:16,groupGap:12,sectionGap:16,ink:'#525252',primaryStyle:'text',buttonHeight:36,layout:'fixed',inlineError:false,preserveInput:false,recovery:false,motionStyle:'bounce',duration:800,respectReduced:false,order:['intro','details','note','booking']};

function open({focusKeys,model=initial,readOnly=false,echo=true}={}) {
  const dom=new JSDOM('<main><section class="course-properties"><div id="controls"></div></section></main>',{pretendToBeVisual:true});
  const {window}=dom,document=window.document,host=document.querySelector('#controls');
  const changes=[],commits=[],selections=[],selectionEvents=[];
  let current={...model,order:[...model.order]},api;
  api=mountCourseControls(host,{focusKeys,model:current,readOnly,onCommit:detail=>commits.push({...detail,model:{...current}}),onSelect:(key,detail)=>{selections.push(key);selectionEvents.push({key,detail,order:[...current.order]});},onChange:(patch,key)=>{
    changes.push({patch,key});current={...current,...patch};
    if(echo)api.update({model:current});
  }});
  const $=selector=>host.querySelector(selector),$$=selector=>[...host.querySelectorAll(selector)];
  function event(node,type,properties={}) {
    const event=new window.Event(type,{bubbles:true,cancelable:true});
    for(const[key,value]of Object.entries(properties))Object.defineProperty(event,key,{value,configurable:true});
    node.dispatchEvent(event);return event;
  }
  function native(key,value) {
    const input=$('[data-model-key="'+key+'"]');
    if(input.type==='checkbox')input.checked=value;else input.value=String(value);
    event(input,input.type==='range'?'input':'change');return input;
  }
  function preset(key,value) {
    const choice=$('[data-preset-key="'+key+'"][data-preset-value="'+value+'"]');
    assert.equal(choice.closest('[data-component-panel]').hidden,false,'choose the component before its preset');
    const disclosure=choice.closest('details');
    if(disclosure && !disclosure.open)disclosure.querySelector('summary').click();
    choice.click();return choice;
  }
  function geometry() {
    for(const row of $$('.ce-order-row'))row.getBoundingClientRect=()=>{
      const index=[...row.parentElement.children].indexOf(row),top=index*54;
      return{top,bottom:top+50,left:0,right:280,width:280,height:50};
    };
  }
  return{dom,window,document,host,$,$$,api,changes,commits,selections,selectionEvents,event,native,preset,geometry,get model(){return current;},close(){api.destroy();window.close();}};
}

test('slider preview stays live while teaching waits for a settled change; choices settle once',()=>{
  const c=open({focusKeys:['titleSize','primaryStyle']});try{
    const range=c.native('titleSize',28);c.native('titleSize',31);c.native('titleSize',33);
    assert.equal(c.model.titleSize,33);assert.equal(c.changes.length,3);assert.equal(c.commits.length,0);
    c.event(range,'change');assert.equal(c.commits.length,1);assert.equal(c.commits[0].model.titleSize,33);
    c.$('[data-component-choice=button]').click();c.preset('primaryStyle','solid');
    assert.equal(c.commits.length,2);assert.equal(c.commits[1].model.primaryStyle,'solid');
    c.preset('primaryStyle','solid');assert.equal(c.commits.length,2,'An unchanged choice does not repeat coaching.');
  }finally{c.close();}
});

test('component selection shows one contextual panel and preserves precise controls across updates',()=>{
  const c=open({focusKeys:['titleSize','bodySize','primaryStyle']});try{
    assert.deepEqual(c.$$('[data-component-choice]').map(node=>node.textContent),['Heading','Text','Button']);
    assert.deepEqual(c.$$('[data-component-panel]:not([hidden])').map(node=>node.dataset.componentPanel),['heading']);
    const range=c.$('[data-model-key=titleSize]');
    assert.equal(range.labels[0].textContent,'Heading size');
    assert.equal(range.closest('details'),null,'the slider is a primary control');
    assert.ok(range.closest('.cc-primary-fields'));
    c.$('[data-component-choice=text]').click();
    assert.deepEqual(c.selections,['bodySize']);assert.deepEqual(c.changes,[]);
    assert.equal(c.$('[data-component-panel=text]').hidden,false);
    c.api.select('titleSize',{focus:true});
    assert.equal(c.document.activeElement,range);
    assert.equal(range.value,'20','Show me does not choose a value for the learner');
    assert.ok(c.$$('.cc-quick-choices').every(node=>!node.open),'a Show me action does not open secondary presets');
    assert.deepEqual(c.selections,['bodySize'],'programmatic focus remains silent');
    c.api.update({model:{...c.model,titleSize:32}});
    c.api.select('titleSize',{focus:true});
    assert.equal(c.document.activeElement,range);
    assert.equal(c.$('[data-model-key=titleSize]'),range);
    assert.equal(range.value,'32');assert.deepEqual(c.changes,[]);
    c.api.select('not-an-editable-key');assert.equal(c.$('.course-component-controls').dataset.selectedComponent,'heading');
  }finally{c.close();}
});

test('visual presets produce one focused patch, accurate pressed state, and no automatic answer',()=>{
  const c=open({focusKeys:['titleSize','bodySize','primaryStyle']});try{
    assert.equal(c.$$('[data-preset-key=titleSize][aria-pressed=true]').length,0,'custom starting values are not silently replaced');
    const medium=c.$('[data-preset-key=titleSize][data-preset-value="32"]');
    assert.equal(medium.closest('details').open,false);
    c.preset('titleSize','32');assert.deepEqual(c.changes,[{patch:{titleSize:32},key:'titleSize'}]);
    assert.equal(medium.getAttribute('aria-pressed'),'true');assert.equal(c.$('[data-model-key=titleSize]').value,'32');
    medium.click();assert.equal(c.changes.length,1,'selecting the same preset does not create another edit');
    c.$('[data-component-choice=text]').click();
    c.preset('bodySize','16');
    assert.deepEqual(c.changes.at(-1),{patch:{bodySize:16},key:'bodySize'});
    assert.equal(c.model.lineHeight,initial.lineHeight);assert.equal(c.model.measure,initial.measure);
    c.api.update({model:{...c.model,titleSize:31}});
    assert.equal(c.$$('[data-preset-key=titleSize][aria-pressed=true]').length,0);
    assert.equal(c.changes.length,2,'external model synchronization is silent');
    assert.equal(c.$('button button'),null,'visual specimens do not create nested interactive buttons');
  }finally{c.close();}
});

test('reading and spacing choices can edit related active fields in one transaction',()=>{
  const c=open({focusKeys:['bodySize','lineHeight','measure','padding','groupGap','sectionGap']});try{
    c.preset('bodySize','17');
    assert.deepEqual(c.changes,[{patch:{bodySize:17,lineHeight:1.6,measure:48},key:'bodySize'}]);
    c.$('[data-component-choice=spacing]').click();
    const spacious=c.preset('padding','28');
    assert.deepEqual(c.changes.at(-1),{patch:{padding:28,sectionGap:28},key:'padding'});
    assert.equal(c.$('[data-model-key=groupGap]').value,'12');assert.equal(spacious.getAttribute('aria-pressed'),'true');
    assert.equal(c.changes.length,2);
  }finally{c.close();}
});

test('primary slider focus selects once and arbitrary range values stay live without opening secondary choices',()=>{
  const c=open({focusKeys:['titleSize','bodySize']});try{
    c.api.select('bodySize');
    const range=c.$('[data-model-key=bodySize]');range.focus();
    assert.deepEqual(c.selections,['bodySize']);
    c.native('bodySize',14);c.native('bodySize',15);c.native('bodySize',19);
    assert.equal(c.changes.length,3);assert.deepEqual(c.selections,['bodySize']);
    assert.equal(c.document.activeElement,range);assert.equal(range.closest('details'),null);
    assert.equal(c.model.bodySize,19);assert.ok(c.$$('.cc-quick-choices').every(node=>!node.open));
    assert.equal(range.getAttribute('min'),'11');assert.equal(range.getAttribute('max'),'20');
    assert.equal(c.$('output[for="'+range.id+'"]').value,'19 px');assert.equal(range.getAttribute('aria-valuetext'),'19 px');
  }finally{c.close();}
});

test('form and motion choices are labelled edits only, and silent checkbox focus does not change mode',()=>{
  const c=open({focusKeys:['inlineError','preserveInput','recovery','motionStyle','duration','respectReduced']});try{
    const preserve=c.$('[data-model-key=preserveInput]');
    assert.equal(preserve.labels[0].textContent,'Keep entered details');
    assert.equal(preserve.closest('details'),null);
    c.api.select('preserveInput',{focus:true});assert.equal(c.document.activeElement,preserve);assert.deepEqual(c.selections,[]);
    preserve.click();assert.deepEqual(c.changes,[{patch:{preserveInput:true},key:'preserveInput'}]);
    c.$('[data-component-choice=motion]').click();
    c.$('[data-preset-key=motionStyle][data-preset-value=fade]').click();
    c.preset('duration','180');
    assert.deepEqual(c.changes.slice(1),[{patch:{motionStyle:'fade'},key:'motionStyle'},{patch:{duration:180},key:'duration'}]);
    assert.equal(c.model.respectReduced,false,'choosing timing does not silently enable another behavior');
    assert.equal(c.$('[role=status]').textContent,'','editing does not claim completion');
  }finally{c.close();}
});

test('section move actions preserve existing rows and retain a usable focus at either edge',()=>{
  const c=open({focusKeys:['order']});try{
    const row=c.$('[data-order-block=details]'),up=row.querySelector('[data-move=up]');
    up.focus();up.click();
    assert.deepEqual(c.model.order,['details','intro','note','booking']);
    assert.equal(c.document.activeElement,row.querySelector('[data-move=down]'));
    assert.deepEqual(c.selectionEvents,[{key:'order',detail:{block:'details'},order:['details','intro','note','booking']}],'the moved section is selected only after its order is committed');
    assert.equal(c.$('[data-order-block=details]'),row);assert.equal(up.disabled,true);
    assert.match(c.$('[role=status]').textContent,/Session details is section 1 of 4/);
    const down=row.querySelector('[data-move=down]');down.click();
    assert.equal(c.document.activeElement,down);assert.deepEqual(c.model.order,initial.order);
    c.api.update({model:{...c.model,order:['intro','note','booking','details']}});
    assert.equal(c.document.activeElement,up,'external reorder retains focus on the moved section');
    assert.equal(c.changes.length,2);
  }finally{c.close();}
});

test('native section drag commits at drop and ignores external or cancelled drags',()=>{
  const c=open({focusKeys:['order']});try{
    c.geometry();
    const source=c.$('[data-order-block=booking] .ce-order-grip'),target=c.$('[data-order-block=details]');
    const data={effectAllowed:'',setData(type,value){this.type=type;this.value=value;}};
    c.event(target,'dragover',{clientY:60});c.event(target,'drop');assert.equal(c.changes.length,0,'external drops cannot edit the model');
    c.event(source,'dragstart',{dataTransfer:data});assert.equal(data.value,'booking');
    assert.equal(c.event(target,'dragover',{clientY:60,dataTransfer:data}).defaultPrevented,true);
    assert.equal(target.dataset.drop,'before');assert.equal(c.changes.length,0);
    c.event(target,'drop',{dataTransfer:data});
    assert.deepEqual(c.changes,[{patch:{order:['intro','booking','details','note']},key:'order'}]);
    assert.deepEqual(c.selectionEvents,[{key:'order',detail:{block:'booking'},order:['intro','booking','details','note']}]);
    assert.equal(c.$$('[data-drop]').length,0);assert.equal(c.$('.is-dragging'),null);
    assert.equal(c.document.activeElement.closest('[data-order-block]').dataset.orderBlock,'booking');
    c.event(source,'dragstart',{dataTransfer:data});c.event(target,'dragover',{clientY:150,dataTransfer:data});
    c.event(c.window,'keydown',{key:'Escape'});c.event(target,'drop');assert.equal(c.changes.length,1);
  }finally{c.close();}
});

test('touch section handles reorder on release and discard interrupted gestures',()=>{
  const c=open({focusKeys:['order']});try{
    c.geometry();const handle=c.$('[data-order-block=intro] .ce-order-grip'),captured=new Set();
    handle.setPointerCapture=id=>captured.add(id);handle.hasPointerCapture=id=>captured.has(id);handle.releasePointerCapture=id=>captured.delete(id);
    const pointer={pointerType:'touch',pointerId:4,button:0,clientX:140};
    c.event(handle,'pointerdown',pointer);assert.equal(captured.has(4),true);
    c.event(c.window,'pointermove',{...pointer,clientY:150});assert.equal(c.$('[data-order-block=note]').dataset.drop,'after');assert.equal(c.changes.length,0);
    c.event(c.window,'pointerup',{...pointer,clientY:150});
    assert.deepEqual(c.model.order,['details','note','intro','booking']);assert.equal(c.changes.length,1);assert.equal(captured.size,0);
    c.event(handle,'pointerdown',pointer);c.event(c.window,'pointermove',{...pointer,clientY:10});c.event(c.window,'pointercancel',pointer);
    c.event(c.window,'pointerup',{...pointer,clientY:10});assert.equal(c.changes.length,1);assert.equal(c.$$('[data-drop]').length,0);
    c.event(handle,'pointerdown',pointer);c.event(c.window,'pointermove',{...pointer,clientY:10});
    c.event(c.window,'pointerup',{...pointer,clientX:500,clientY:10});assert.equal(c.changes.length,1,'releasing outside the list cancels the drop');
    c.event(handle,'pointerdown',pointer);c.event(c.window,'pointermove',{...pointer,clientY:10});
    c.api.update({model:{...c.model,order:initial.order}});c.event(c.window,'pointerup',{...pointer,clientY:10});
    assert.equal(c.changes.length,1,'a stale gesture cannot overwrite an external model update');
  }finally{c.close();}
});

test('read-only updates cancel active gestures and teardown removes every old interaction listener',()=>{
  const c=open({focusKeys:['titleSize','inlineError','order']});try{
    const preset=c.$('[data-preset-key=titleSize][data-preset-value="32"]'),range=c.$('[data-model-key=titleSize]'),handle=c.$('.ce-order-grip');
    c.event(handle,'dragstart',{dataTransfer:{setData(){}}});c.api.update({readOnly:true});
    assert.equal(c.$('.is-dragging'),null);assert.equal(preset.disabled,true);assert.equal(range.disabled,true);assert.equal(handle.draggable,false);
    c.preset('titleSize','32');c.native('titleSize',40);c.native('inlineError',true);assert.deepEqual(c.changes,[]);
    assert.equal(range.value,'20');assert.equal(c.$('[data-model-key=inlineError]').checked,false);
    c.api.update({readOnly:false});assert.equal(c.$('[data-model-key=titleSize]'),range);
    preset.click();assert.equal(c.changes.length,1);
    c.api.destroy();preset.click();range.value='38';c.event(range,'input');c.event(handle,'dragstart',{dataTransfer:{setData(){}}});
    assert.equal(c.changes.length,1);assert.equal(c.host.children.length,0);
    c.api.update({model:initial});c.api.select('titleSize',{focus:true});assert.equal(c.host.children.length,0);
  }finally{c.close();}
});

test('explicit reveal scrolls only the controls panel and normal selections leave scrolling untouched',()=>{
  const c=open({focusKeys:['titleSize','primaryStyle']});try{
    const scrollport=c.host.closest('.course-properties');
    Object.defineProperties(scrollport,{clientHeight:{value:200},scrollHeight:{value:600}});
    scrollport.getBoundingClientRect=()=>({top:100,bottom:300,height:200});
    const preset=c.$('[data-preset-key=primaryStyle][data-preset-value=text]');
    preset.getBoundingClientRect=()=>({top:440,bottom:530,height:90});
    c.document.documentElement.scrollTop=75;
    c.window.HTMLElement.prototype.scrollIntoView=()=>{throw new Error('Document scrolling is not owned by the controls.');};
    c.$('[data-component-choice=button]').click();assert.equal(scrollport.scrollTop,0);
    c.api.select('primaryStyle',{focus:true,reveal:true});
    assert.equal(c.document.activeElement,preset);assert.equal(scrollport.scrollTop,328);assert.equal(c.document.documentElement.scrollTop,75);
    assert.deepEqual(c.selections,['primaryStyle']);assert.deepEqual(c.changes,[]);
  }finally{c.close();}
});

test('independent mounted controls retain unique labels and the shared native field contract',()=>{
  const c=open();let comparison;try{
    const extra=c.document.createElement('div');c.host.after(extra);
    comparison=mountCourseControls(extra,{model:initial,readOnly:true});
    const ids=[...c.document.querySelectorAll('[id]')].map(node=>node.id);
    assert.equal(new Set(ids).size,ids.length);
    for(const field of courseFieldDefinitions.filter(field=>field.type!=='order')){
      const input=c.$('[data-model-key="'+field.key+'"]');
      assert.equal(input.labels[0].textContent,field.label);
      assert.ok(input.id);assert.notEqual(input.id,extra.querySelector('[data-model-key="'+field.key+'"]').id);
      if(field.type==='range')assert.equal(input.closest('details'),null,field.key+' is primary');
    }
  }finally{comparison?.destroy();c.close();}
});
