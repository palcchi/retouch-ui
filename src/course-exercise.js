/** A scoped, no-code workshop specimen. Model edits never remount its form. */
import {courseFieldDefinitions,blockNames,mountCourseControls} from './course-controls.js';

let exerciseSequence = 0;

const blockOrder = Object.keys(blockNames);
const defaults = {
  titleSize:32,bodySize:16,lineHeight:1.55,measure:48,padding:24,groupGap:8,sectionGap:24,
  ink:'#171717',primaryStyle:'solid',layout:'adaptive',buttonHeight:48,
  inlineError:true,preserveInput:true,recovery:true,motionStyle:'fade',duration:180,
  respectReduced:true,order:blockOrder
};
const definitions = courseFieldDefinitions;
const stateKeys = ['inlineError','preserveInput','recovery'];
const motionKeys = ['motionStyle','duration','respectReduced'];

function normalizeModel(value) {
  const source = value && typeof value==='object' ? value : {};
  const next = {};
  for (const field of definitions) {
    const current = source[field.key];
    if (field.type==='range') {
      next[field.key] = Number.isFinite(current) ? Math.max(field.min,Math.min(field.max,current)) : defaults[field.key];
    } else if (field.type==='select') {
      next[field.key] = field.options.some(([id])=>id===current) ? current : defaults[field.key];
    } else if (field.type==='checkbox') {
      next[field.key] = typeof current==='boolean' ? current : defaults[field.key];
    }
  }
  next.order = [...new Set(Array.isArray(source.order) ? source.order.filter(key=>blockOrder.includes(key)) : [])];
  next.order.push(...blockOrder.filter(key=>!next.order.includes(key)));
  return next;
}

function cloneModel(model) { return {...model,order:[...model.order]}; }

export function mountCourseExercise(previewHost,controlsHost,{lesson={},exercise={},model,readOnly=false,onChange,onCommit,onEvidence,onSelection,onModeChange,notify}={}) {
  if (!previewHost?.ownerDocument || !controlsHost?.ownerDocument) throw new TypeError('Course exercise hosts are required.');
  const document = previewHost.ownerDocument, view = document.defaultView;
  const prefix = 'course-exercise-'+(++exerciseSequence);
  const controller = new view.AbortController(), signal = controller.signal;
  let currentModel = normalizeModel(model || exercise.initial);
  let currentExercise = exercise, locked = Boolean(readOnly), destroyed = false;
  let viewportMode = 'desktop', modelRevision = 0, phoneEvidenceRevision = -1;
  let measureFrame = 0, requestTimer = 0, requestSequence = 0;
  let phase = 'idle', pendingKind = null, lastFailurePreserved = null, validationShown = false, selectedKey = null;
  let animation = null, motionTimer = 0, motionSequence = 0, activeMotion = null;
  let draggedKey = null, selectedBlock = currentModel.order[0], selectedTarget = null;
  let interactionMode = locked ? 'try' : 'edit';
  const sectionTools = new Map();
  const focusKeys = new Set(Array.isArray(lesson.focus) ? lesson.focus : definitions.map(field=>field.key));
  const hasStateControls = stateKeys.some(key=>focusKeys.has(key));
  const hasMotionControls = motionKeys.some(key=>focusKeys.has(key));
  const sectionsOnly = lesson.id==='composition' || (focusKeys.size===1 && focusKeys.has('order'));
  const reducedPreference = view.matchMedia?.('(prefers-reduced-motion: reduce)');
  const frame = callback => view.requestAnimationFrame ? view.requestAnimationFrame(callback) : view.setTimeout(callback,0);
  const cancelFrame = id => view.cancelAnimationFrame ? view.cancelAnimationFrame(id) : view.clearTimeout(id);

  function element(tag,className,text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text!==undefined) node.textContent = text;
    return node;
  }
  function on(node,event,handler,options={}) { node.addEventListener(event,handler,{...options,signal}); }
  function emit(evidence) { if (!destroyed && !locked) onEvidence?.(evidence); }
  function tell(message) { if (!destroyed) {trialMessage.textContent=message;notify?.(message);} }

  const previewRoot = element('section','course-exercise-preview');
  previewRoot.setAttribute('aria-label','Workshop RSVP practice');
  const meta = element('div','ce-preview-meta');
  const localLabel = element('span','','Local practice');
  const sizeLabel = element('span','ce-size-label','Desktop · up to 600 px');
  meta.append(localLabel,sizeLabel);
  const editingBar = element('div','ce-editing-bar');
  const modeGroup = element('div','ce-mode-group');
  modeGroup.setAttribute('role','group');modeGroup.setAttribute('aria-label','Canvas interaction mode');
  const editModeButton = element('button','ce-mode-button','Edit design');
  const tryModeButton = element('button','ce-mode-button','Try it');
  editModeButton.type=tryModeButton.type='button';
  editModeButton.dataset.mode='edit';tryModeButton.dataset.mode='try';
  modeGroup.append(editModeButton,tryModeButton);
  const selectionLabel = element('span','ce-selection-label');
  selectionLabel.setAttribute('role','status');selectionLabel.setAttribute('aria-live','polite');
  editingBar.append(modeGroup,selectionLabel);
  const modeHelp = element('p','ce-mode-help');modeHelp.id=prefix+'-mode-help';
  const canvas = element('div','ce-canvas');
  const viewport = element('div','ce-viewport');
  viewport.dataset.viewport = viewportMode;
  viewport.style.width = '600px';
  const card = element('article','ce-card');
  card.setAttribute('aria-label','Workshop registration');
  card.setAttribute('aria-describedby',modeHelp.id);
  const blocks = Object.fromEntries(blockOrder.map(key=>{
    const node = element(key==='note'?'aside':'section','ce-block ce-'+key);
    node.dataset.courseBlock = key;
    return [key,node];
  }));
  const eyebrow = element('p','ce-eyebrow');
  const title = element('h2','ce-title');
  title.dataset.courseControl = 'titleSize';
  const description = element('p','ce-description');
  description.dataset.courseControl = 'bodySize';
  blocks.intro.append(eyebrow,title,description);
  blocks.intro.dataset.courseControl = 'sectionGap';
  const detailList = element('ul','ce-detail-list');
  const detailNodes = [element('li'),element('li')];
  detailList.append(...detailNodes);
  blocks.details.append(detailList);
  blocks.details.dataset.courseControl = 'groupGap';
  const noteTitle = element('h3','ce-small-heading','Before you join');
  const note = element('p','ce-note-copy');
  note.dataset.courseControl = 'measure';
  blocks.note.append(noteTitle,note);
  const bookingHeading = element('h3','ce-small-heading','Reserve a place');
  const form = element('form','ce-form');
  form.noValidate = true;
  form.setAttribute('aria-label','Workshop RSVP');
  const formBody = element('div','ce-form-body');
  const fields = element('div','ce-form-fields');
  const inputs = {}, fieldErrors = {};
  for (const [key,label,type,placeholder] of [['name','Name','text','Alex Morgan'],['email','Email','email','alex@example.com']]) {
    const field = element('div','ce-field');
    const caption = element('label','',label);
    const input = element('input');
    input.id = prefix+'-'+key;
    caption.htmlFor = input.id;
    input.type = type;
    input.name = key;
    input.autocomplete = key;
    input.required = true;
    input.maxLength = key==='name' ? 80 : 160;
    input.placeholder = placeholder;
    const error = element('p','ce-field-error');
    error.id = input.id+'-error';
    error.hidden = true;
    input.setAttribute('aria-describedby',error.id);
    field.append(caption,input,error);
    fields.append(field);
    inputs[key] = input;fieldErrors[key] = error;
    on(input,'input',()=>{
      if (validationShown) renderValidation(false);
      if (phase==='error' && currentModel.inlineError) renderTrial();
    });
  }
  const feedback = element('p','ce-form-feedback');
  feedback.id = prefix+'-feedback';
  feedback.setAttribute('role','status');
  feedback.hidden = true;
  form.setAttribute('aria-describedby',feedback.id);
  const formActions = element('div','ce-form-actions');
  const submit = element('button','ce-primary','Reserve my place');
  submit.type = 'submit';submit.dataset.courseControl = 'primaryStyle';
  const retry = element('button','ce-retry','Try again');
  retry.type = 'button';retry.hidden = true;
  const formHint = element('p','ce-form-hint','Practice only. No booking or email is sent.');
  formActions.append(submit,retry);
  formBody.append(fields,feedback,formActions,formHint);
  const confirmation = element('div','ce-confirmation');
  confirmation.hidden = true;
  const confirmationMark = element('span','ce-confirmation-mark','✓');
  confirmationMark.setAttribute('aria-hidden','true');
  const confirmationTitle = element('h3','','You’re on the list.');
  confirmationTitle.tabIndex = -1;
  const confirmationCopy = element('p','','Your practice RSVP is ready. No booking has been sent.');
  const edit = element('button','ce-edit','Edit details');
  edit.type = 'button';
  confirmation.append(confirmationMark,confirmationTitle,confirmationCopy,edit);
  form.append(formBody,confirmation);
  blocks.booking.append(bookingHeading,form);
  for (const key of currentModel.order) card.append(blocks[key]);
  viewport.append(card);canvas.append(viewport);

  const testTools = element('div','ce-test-tools');
  testTools.hidden = !(hasStateControls || hasMotionControls);
  const testHeading = element('h3','ce-test-title','Try the interaction');
  const testActions = element('div','ce-test-actions');
  const failureButton = element('button','ce-test-button','Test failure');
  failureButton.type = 'button';failureButton.hidden = !hasStateControls;
  const replayButton = element('button','ce-test-button','Replay confirmation');
  replayButton.type = 'button';replayButton.hidden = !hasMotionControls;
  const reducedButton = element('button','ce-test-button','Test reduced motion');
  reducedButton.type = 'button';reducedButton.hidden = !hasMotionControls;
  const resetButton = element('button','ce-test-reset','Reset trial');
  resetButton.type = 'button';
  const testHelp = element('p','ce-test-help',hasStateControls
    ? 'Test failure uses your details, or fills safe sample values when the fields are empty.'
    : 'Replay the same confirmation. The final result remains visible after the movement.');
  testActions.append(failureButton,replayButton,reducedButton,resetButton);
  testTools.append(testHeading,testActions,testHelp);
  const trialMessage = element('p','ce-trial-message');
  trialMessage.setAttribute('role','status');
  trialMessage.setAttribute('aria-live','polite');
  previewRoot.append(meta,editingBar,modeHelp,canvas,testTools,trialMessage);
  previewHost.replaceChildren(previewRoot);

  const controlsController = mountCourseControls(controlsHost,{
    focusKeys,model:cloneModel(currentModel),readOnly:locked,
    onChange:(patch,key)=>{if(!locked && !destroyed)commit(patch,key,{settled:false});},
    onCommit:detail=>{if(!locked&&!destroyed)onCommit?.(cloneModel(currentModel),detail);},
    onSelect:(key,detail)=>{
      if (locked || destroyed) return;
      setMode('edit');selectControl(key,{reveal:true,revealControls:false,block:detail?.block});
    }
  });

  function firstKey(keys) {
    return keys.includes(selectedKey) && focusKeys.has(selectedKey) ? selectedKey : keys.find(key=>focusKeys.has(key));
  }
  function visiblePrimaryAction() {
    return !submit.closest('[hidden]')?submit:!retry.closest('[hidden]')?retry:edit;
  }
  function targetForKey(key) {
    if (selectedTarget && previewHost.contains(selectedTarget) && !selectedTarget.closest('[hidden]')) return selectedTarget;
    const targets={
      titleSize:title,bodySize:description,lineHeight:description,measure:description,ink:description,
      groupGap:blocks.details,padding:card,sectionGap:card,
      primaryStyle:visiblePrimaryAction(),
      buttonHeight:visiblePrimaryAction(),
      layout:formBody.hidden?blocks.details:fields,
      inlineError:form,preserveInput:form,recovery:form,
      motionStyle:confirmation.hidden?blocks.booking:confirmation,
      duration:confirmation.hidden?blocks.booking:confirmation,
      respectReduced:confirmation.hidden?blocks.booking:confirmation,
      order:blocks[selectedBlock] || blocks[currentModel.order[0]]
    };
    return targets[key];
  }
  function selectionInfo(key) {
    if (key==='titleSize') return {label:'Heading',instruction:'Drag Heading size and watch how clearly the title leads the card.'};
    if (['bodySize','lineHeight','measure','ink'].includes(key)) return {label:'Text',instruction:{
      bodySize:'Drag Body size to make the paragraph comfortable to read.',
      lineHeight:'Drag Line spacing to adjust the room between lines.',
      measure:'Drag Text width to compare shorter and longer lines.',
      ink:'Choose a text color and compare its contrast.'
    }[key]};
    if (key==='padding') return {label:'Outer padding',instruction:'Drag Outer padding to give the content room inside the card.'};
    if (key==='groupGap') return {label:'Session details',instruction:'Drag Within a group to keep related details close together.'};
    if (key==='sectionGap') return {label:'Section spacing',instruction:'Drag Between sections to add a clearer pause between parts of the card.'};
    if (['primaryStyle','buttonHeight'].includes(key)) return {label:'Primary button',instruction:key==='buttonHeight'?'Drag Button height to give the action a comfortable tap area.':'Choose a style that makes the primary action easy to find.'};
    if (key==='layout') return {label:'Layout',instruction:'Choose a layout, then check how it fits in Phone view.'};
    if (stateKeys.includes(key)) return {label:'Form',instruction:'Choose the form behavior, then use Try it to test a failure and recovery.'};
    if (motionKeys.includes(key)) return {label:'Motion',instruction:key==='duration'?'Drag Duration, then replay the confirmation in Try it.':key==='respectReduced'?'Choose whether to respect reduced motion, then test it in Try it.':'Choose the confirmation movement, then replay it in Try it.'};
    return {label:'Sections',instruction:'Drag a section handle or use its arrows to change the reading order.'};
  }
  function revealPreviewTarget(key,explicitTarget) {
    if (previewHost.clientHeight<=0 || previewHost.scrollHeight<=previewHost.clientHeight+1) return;
    const target=explicitTarget || targetForKey(key);
    if (!target || !previewHost.contains(target)) return;
    const port=previewHost.getBoundingClientRect(),bounds=target.getBoundingClientRect();
    const chrome=view.getComputedStyle(editingBar).position==='sticky'?editingBar.offsetHeight:0;
    const visibleTop=port.top+previewHost.clientTop+chrome+12;
    const visibleBottom=port.top+previewHost.clientTop+previewHost.clientHeight-12;
    const available=visibleBottom-visibleTop,bottom=bounds.top+bounds.height;
    if (available<=0 || bounds.height<=0) return;
    let movement=0;
    if (bounds.height>available) {
      // A large form or section can already span the whole useful canvas.
      if (bounds.top>visibleTop) movement=bounds.top-visibleTop;
      else if (bottom<visibleBottom) movement=bottom-visibleBottom;
    } else if (bounds.top<visibleTop) movement=bounds.top-visibleTop;
    else if (bottom>visibleBottom) movement=bottom-visibleBottom;
    if (movement) previewHost.scrollTop=Math.max(0,Math.min(previewHost.scrollHeight-previewHost.clientHeight,previewHost.scrollTop+movement));
  }
  function renderSelection() {
    for (const node of [card,...card.querySelectorAll('[data-course-selected]')]) {
      delete node.dataset.courseSelected;node.classList.remove('ce-selected-target');
    }
    const active=interactionMode==='edit' && !locked && selectedKey;
    const target=active ? targetForKey(selectedKey) : null;
    if (target) {target.dataset.courseSelected=selectedKey;target.classList.add('ce-selected-target');}
    selectionLabel.hidden=!active;
    selectionLabel.textContent=active ? selectionInfo(selectedKey).label+' selected' : '';
    for (const [key,{select}] of sectionTools) select.setAttribute('aria-pressed',String(Boolean(active && selectedKey==='order' && selectedBlock===key)));
  }
  function focusTrialTarget(key) {
    if (stateKeys.includes(key)) return key==='recovery' && !retry.hidden ? retry : failureButton;
    if (motionKeys.includes(key)) return key==='respectReduced' ? reducedButton : replayButton;
    if (['primaryStyle','buttonHeight'].includes(key)) return visiblePrimaryAction();
    return null;
  }
  function selectControl(key,{reveal=false,focus=false,target,block,revealControls=reveal}={}) {
    if (destroyed || !focusKeys.has(key)) return;
    selectedKey=key;selectedTarget=target || null;
    // Choosing the button for editing returns to the same entered form, so its
    // size/style has a visible specimen even after a successful trial.
    if(!locked&&interactionMode==='edit'&&phase==='success'&&['primaryStyle','buttonHeight'].includes(key))resetTrial();
    if (block && blockOrder.includes(block)) selectedBlock=block;
    controlsController.select(key,{focus:focus && interactionMode==='edit' && !locked,reveal:revealControls});
    refreshEditableTargets();renderSelection();
    if (!locked) onSelection?.({key,mode:interactionMode,...selectionInfo(key)});
    const trialTarget=interactionMode==='try' && focus ? focusTrialTarget(key) : null;
    if (reveal) revealPreviewTarget(key,trialTarget || target);
    trialTarget?.focus({preventScroll:true});
  }
  function refreshEditableTargets() {
    for (const node of [card,...card.querySelectorAll('[data-course-editable]')]) delete node.dataset.courseEditable;
    if (locked || sectionsOnly) return;
    function mark(node,keys) {const key=firstKey(keys);if(key)node.dataset.courseEditable=key;}
    mark(title,['titleSize']);
    mark(description,['bodySize','lineHeight','measure','ink']);mark(note,['bodySize','lineHeight','measure','ink']);
    mark(blocks.details,['groupGap','layout']);mark(fields,['layout']);
    mark(form,[...stateKeys,...motionKeys]);mark(confirmation,motionKeys);
    mark(submit,['primaryStyle','buttonHeight']);mark(retry,['primaryStyle','buttonHeight']);
    mark(card,['padding','sectionGap']);
  }
  function renderInteractionMode() {
    const editing=interactionMode==='edit' && !locked;
    previewRoot.dataset.mode=interactionMode;modeGroup.hidden=locked;
    editModeButton.setAttribute('aria-pressed',String(editing));
    tryModeButton.setAttribute('aria-pressed',String(!editing));
    modeHelp.textContent=editing
      ? (sectionsOnly?'Drag a section by its handle, or move it with the arrows.':'Click a part of the card to edit it, or choose a component in the editor.')
      : 'Use the form and test buttons. This is local practice; nothing is sent.';
    for (const input of Object.values(inputs)) {
      input.readOnly=editing;
      if (editing) input.tabIndex=-1;else input.removeAttribute('tabindex');
    }
    const actionKey=firstKey(['primaryStyle','buttonHeight',...stateKeys,...motionKeys,'layout']);
    for (const button of [submit,retry,edit]) {
      if (editing) {
        button.tabIndex=actionKey && !sectionsOnly?0:-1;
        button.setAttribute('aria-label',actionKey?'Edit '+selectionInfo(actionKey).label.toLowerCase():'Switch to Try it to use this action');
        button.disabled=false;
      } else {
        button.removeAttribute('tabindex');button.removeAttribute('aria-label');
        button.disabled=(button!==edit && phase==='pending');
      }
    }
    for (const [key,{bar,up,down,grip}] of sectionTools) {
      bar.hidden=!editing;
      const index=currentModel.order.indexOf(key);
      up.disabled=locked || index===0;down.disabled=locked || index===currentModel.order.length-1;
      grip.draggable=editing;
    }
    refreshEditableTargets();renderSelection();
  }
  function setMode(mode) {
    if (destroyed || !['edit','try'].includes(mode)) return;
    const previousMode=interactionMode;
    interactionMode=locked?'try':mode;
    if (interactionMode!=='edit') clearDrag();
    renderInteractionMode();queueMeasure();
    if (interactionMode!==previousMode) onModeChange?.(interactionMode);
  }
  function resolveCanvasSelection(event) {
    const origin=event.target;
    if (!(origin instanceof view.Element) || sectionsOnly) return null;
    if (origin===card) {
      const rect=card.getBoundingClientRect(),padding=currentModel.padding;
      const edge=event.clientX<rect.left+padding || event.clientX>rect.right-padding || event.clientY<rect.top+padding || event.clientY>rect.bottom-padding;
      const key=firstKey(edge?['padding','sectionGap']:['sectionGap','padding']);
      return key ? {key,target:card} : null;
    }
    const target=origin.closest('[data-course-editable]');
    if (!target || target===card || !card.contains(target)) return null;
    return {key:target.dataset.courseEditable,target};
  }
  function clearDropTargets() {for(const node of Object.values(blocks))delete node.dataset.drop;}
  function clearDrag() {
    draggedKey=null;clearDropTargets();
    for (const node of Object.values(blocks)) node.classList.remove('is-dragging');
  }
  function moveBlock(key,direction,origin) {
    if (locked || destroyed || interactionMode!=='edit') return;
    const next=[...currentModel.order],index=next.indexOf(key),destination=index+direction;
    if (destination<0 || destination>=next.length) return;
    [next[index],next[destination]]=[next[destination],next[index]];
    selectedBlock=key;commit({order:next},'order');
    const tools=sectionTools.get(key),target=origin.disabled?(direction<0?tools.down:tools.up):origin;
    target.focus({preventScroll:true});selectControl('order',{reveal:true,block:key});
    tell(blockNames[key]+' is section '+(destination+1)+' of '+next.length+'.');
  }
  if (focusKeys.has('order')) {
    for (const key of blockOrder) {
      const bar=element('div','ce-section-tools');bar.dataset.canvasBlock=key;
      bar.setAttribute('role','group');bar.setAttribute('aria-label','Section controls for '+blockNames[key]);
      const grip=element('span','ce-section-grip','⠿');grip.dataset.canvasDrag=key;grip.draggable=true;
      grip.setAttribute('aria-hidden','true');grip.title='Drag '+blockNames[key]+' to reorder';
      const select=element('button','ce-section-select',blockNames[key]);select.type='button';select.dataset.canvasSelect=key;
      select.setAttribute('aria-label','Select '+blockNames[key]+' section');
      const actions=element('div','ce-section-actions');
      const up=element('button','','↑'),down=element('button','','↓');up.type=down.type='button';
      up.dataset.canvasMove='up';down.dataset.canvasMove='down';
      up.setAttribute('aria-label','Move '+blockNames[key]+' up in the card');
      down.setAttribute('aria-label','Move '+blockNames[key]+' down in the card');
      on(select,'click',()=>selectControl('order',{reveal:true,block:key}));
      on(up,'click',()=>moveBlock(key,-1,up));on(down,'click',()=>moveBlock(key,1,down));
      for (const button of [select,up,down]) on(button,'focus',()=>selectControl('order',{block:key}));
      on(grip,'dragstart',event=>{
        if (locked || destroyed || interactionMode!=='edit') {event.preventDefault();return;}
        draggedKey=key;blocks[key].classList.add('is-dragging');
        event.dataTransfer?.setData('text/plain',key);
        if(event.dataTransfer)event.dataTransfer.effectAllowed='move';
        selectControl('order',{block:key});
      });
      on(blocks[key],'dragover',event=>{
        if (!draggedKey || locked || draggedKey===key || interactionMode!=='edit') return;
        event.preventDefault();clearDropTargets();
        const rect=blocks[key].getBoundingClientRect();
        blocks[key].dataset.drop=event.clientY>rect.top+rect.height/2?'after':'before';
        if(event.dataTransfer)event.dataTransfer.dropEffect='move';
      });
      on(blocks[key],'drop',event=>{
        if (!draggedKey || locked || draggedKey===key || interactionMode!=='edit') return;
        event.preventDefault();
        const moving=draggedKey,after=blocks[key].dataset.drop==='after';
        const next=currentModel.order.filter(id=>id!==moving),index=next.indexOf(key);
        next.splice(index+(after?1:0),0,moving);
        clearDrag();selectedBlock=moving;commit({order:next},'order');
        selectControl('order',{reveal:true,block:moving});
        sectionTools.get(moving).select.focus({preventScroll:true});
        tell(blockNames[moving]+' moved '+(after?'after ':'before ')+blockNames[key]+'.');
      });
      on(grip,'dragend',clearDrag);
      actions.append(up,down);bar.append(grip,select,actions);blocks[key].prepend(bar);
      sectionTools.set(key,{bar,grip,select,up,down});
    }
  }

  function orderNodes(parent,nodes) {
    const active=document.activeElement,owned=parent.contains(active);
    const selection=owned && typeof active.selectionStart==='number' ? [active.selectionStart,active.selectionEnd] : null;
    nodes.forEach((node,index)=>{if(parent.children[index]!==node)parent.insertBefore(node,parent.children[index]||null);});
    if (owned && active.isConnected && document.activeElement!==active) {
      active.focus({preventScroll:true});
      if (selection) active.setSelectionRange?.(...selection);
    }
  }
  function applyContent() {
    eyebrow.textContent=currentExercise.eyebrow || 'STUDIO WORKSHOP';
    title.textContent=currentExercise.title || 'Make room for good design.';
    description.textContent=currentExercise.description || 'Join a practical workshop for thoughtful interfaces.';
    detailNodes.forEach((node,index)=>node.textContent=currentExercise.details?.[index] || (index===0?'Thursday · 10:00–11:00':'Online · small group'));
    note.textContent=currentExercise.note || 'Bring a question or a project you would like to improve.';
  }
  function applyModel() {
    for (const key of ['titleSize','bodySize','padding','groupGap','sectionGap','buttonHeight']) {
      card.style.setProperty('--ce-'+key.replace(/[A-Z]/g,letter=>'-'+letter.toLowerCase()),currentModel[key]+'px');
    }
    card.style.setProperty('--ce-line-height',currentModel.lineHeight);
    card.style.setProperty('--ce-measure',currentModel.measure+'ch');
    card.style.setProperty('--ce-ink',currentModel.ink);
    card.dataset.layout=currentModel.layout;submit.dataset.style=currentModel.primaryStyle;
    previewRoot.dataset.readOnly=String(locked);
    controlsController.update({model:cloneModel(currentModel),readOnly:locked});
    orderNodes(card,currentModel.order.map(key=>blocks[key]));
    if (validationShown) renderValidation(false);
    renderTrial();
  }
  function replaceModel(next) {
    const normalized=normalizeModel(next);
    const changed=definitions.some(field=>field.key==='order'
      ? normalized.order.some((key,index)=>key!==currentModel.order[index])
      : normalized[field.key]!==currentModel[field.key]);
    if (changed) {
      const interrupted=phase==='pending' || Boolean(activeMotion);
      cancelRequest();cancelMotion();
      if (interrupted) {
        phase='idle';
        tell('Your design changed, so the current trial stopped. Your entered details are kept. Run the trial again with the new settings.');
      } else if (phase==='success' && hasMotionControls) {
        trialMessage.textContent='Design settings changed. Replay the confirmation to test them.';
      }
    }
    currentModel=normalized;modelRevision++;applyModel();
  }
  function commit(patch,key,{settled=true}={}) {
    if (locked || destroyed) return;
    replaceModel({...currentModel,...patch});selectControl(key);
    onChange?.(cloneModel(currentModel));
    if(settled)onCommit?.(cloneModel(currentModel),{key,keys:Object.keys(patch)});
    // The parent invalidates old evidence in onChange before this measurement.
    queueMeasure();
  }
  function measureViewport() {
    if (destroyed || !viewport.isConnected) return;
    const width=viewport.getBoundingClientRect().width;
    const target={phone:320,tablet:480,desktop:600}[viewportMode],name=viewportMode[0].toUpperCase()+viewportMode.slice(1);
    sizeLabel.textContent=width>0 ? name+' · '+Math.round(width)+' px'+(width<target-1?' available':'') : name+' · up to '+target+' px';
    if (viewportMode==='phone' && width>0 && width<=321 && !locked && phoneEvidenceRevision!==modelRevision) {
      phoneEvidenceRevision=modelRevision;emit({viewedPhone:true});
    }
  }
  function queueMeasure() {
    if (destroyed || measureFrame) return;
    measureFrame=frame(()=>{measureFrame=0;measureViewport();});
  }
  function setViewport(mode) {
    if (destroyed || !['phone','tablet','desktop'].includes(mode)) return;
    viewportMode=mode;viewport.dataset.viewport=mode;viewport.style.width={phone:320,tablet:480,desktop:600}[mode]+'px';
    phoneEvidenceRevision=-1;queueMeasure();
  }
  function renderValidation(focusInvalid) {
    const failures={name:inputs.name.value.trim().length<2,email:!inputs.email.value.trim() || !inputs.email.validity.valid};
    const messages={name:'Enter a name with at least two characters.',email:'Enter a complete email address, such as alex@example.com.'};
    for (const key of ['name','email']) {
      if (failures[key]) inputs[key].setAttribute('aria-invalid','true');else inputs[key].removeAttribute('aria-invalid');
      fieldErrors[key].hidden=!(failures[key] && currentModel.inlineError);
      fieldErrors[key].textContent=failures[key] ? messages[key] : '';
    }
    const first=['name','email'].find(key=>failures[key]);
    if (first && focusInvalid) {
      trialMessage.textContent=currentModel.inlineError?'Check the details marked in the form.':'Check your details and try again.';
      inputs[first].focus({preventScroll:true});
    }
    return !first;
  }
  function renderTrial() {
    const busy=phase==='pending',success=phase==='success',error=phase==='error';
    form.dataset.state=phase;form.setAttribute('aria-busy',String(busy));
    formBody.hidden=success;confirmation.hidden=!success;bookingHeading.hidden=success;
    submit.disabled=busy;retry.disabled=busy;failureButton.disabled=busy;
    submit.textContent=busy?'Saving…':'Reserve my place';
    const retryShown=currentModel.recovery && (error || (busy && pendingKind==='retry'));
    retry.hidden=!retryShown;submit.hidden=retryShown;retry.textContent=busy?'Retrying…':'Try again';
    feedback.hidden=!((error && currentModel.inlineError) || busy);
    feedback.textContent=busy?'Saving your practice RSVP…':error
      ? 'We couldn’t save your place. '+(lastFailurePreserved?'Your details are still here. ':inputs.name.value.trim() && inputs.email.value.trim()?'The form has your updated details. ':'Enter your details again. ')+(currentModel.recovery?'Try again when you’re ready.':'Submit the form to try once more.')
      : '';
    feedback.setAttribute('role',error?'alert':'status');
    renderInteractionMode();
  }
  function cancelRequest() {requestSequence++;view.clearTimeout(requestTimer);requestTimer=0;pendingKind=null;}
  function startRequest(kind,{sample=false}={}) {
    if (destroyed || phase==='pending') return;
    setMode('try');
    cancelMotion();
    if (sample) {
      if (!inputs.name.value.trim()) inputs.name.value='Alex Morgan';
      if (!inputs.email.value.trim()) inputs.email.value='alex@example.com';
    }
    validationShown=true;
    if (!renderValidation(true)) return;
    if (kind==='retry' && phase!=='error') return;
    const previous=phase,token=++requestSequence;
    phase='pending';pendingKind=kind;trialMessage.textContent='';renderTrial();
    requestTimer=view.setTimeout(()=>{
      if (destroyed || token!==requestSequence) return;
      requestTimer=0;pendingKind=null;
      if (kind==='retry' && previous==='error') {
        phase='success';renderTrial();
        confirmationTitle.focus({preventScroll:true});
        tell('Retry succeeded. Your local practice RSVP is ready.');emit({testedRetry:true});
      } else {
        phase='error';lastFailurePreserved=currentModel.preserveInput;
        if (!currentModel.preserveInput) {inputs.name.value='';inputs.email.value='';}
        renderTrial();
        tell(currentModel.inlineError
          ? 'The failure test finished. '+(currentModel.preserveInput?'Your entered details were preserved.':'The entered details were cleared.')
          : 'Something went wrong.');
        emit({testedFailure:true});
        if (form.contains(document.activeElement) && submit.hidden) retry.focus({preventScroll:true});
      }
      queueMeasure();
    },360);
  }
  function cancelMotion() {
    motionSequence++;activeMotion=null;
    view.clearTimeout(motionTimer);motionTimer=0;
    const previous=animation;animation=null;previous?.cancel();
    confirmation.style.removeProperty('animation');
    confirmation.removeAttribute('data-moving');
  }
  function completeMotion(token,{system=false}={}) {
    if (destroyed || !activeMotion || activeMotion.token!==token) return;
    const reduced=activeMotion.reduced;
    activeMotion=null;view.clearTimeout(motionTimer);motionTimer=0;
    animation=null;confirmation.style.removeProperty('animation');confirmation.removeAttribute('data-moving');
    tell(system?'Your system requests reduced motion. The final confirmation is shown immediately.'
      : reduced && currentModel.respectReduced?'Reduced-motion test complete. The final confirmation appears without movement.'
      : reduced?'Reduced-motion test complete. Movement remained enabled by the current setting.'
      : 'Confirmation replay complete. The final result stays visible.');
    emit(reduced?{testedReduced:true}:{playedMotion:true});queueMeasure();
  }
  function replay({reduced=false}={}) {
    if (destroyed) return;
    setMode('try');
    cancelRequest();cancelMotion();phase='success';renderTrial();
    const token=++motionSequence,systemReduced=Boolean(reducedPreference?.matches);
    activeMotion={token,reduced:Boolean(reduced)};
    if (systemReduced || (reduced && currentModel.respectReduced) || currentModel.duration===0) {
      completeMotion(token,{system:systemReduced});return;
    }
    const keyframes={
      fade:[{opacity:0},{opacity:1}],
      slide:[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],
      bounce:[{opacity:0,transform:'translateY(48px) scale(.9)'},{opacity:1,transform:'translateY(-10px) scale(1.025)',offset:.65},{opacity:1,transform:'translateY(0) scale(1)'}]
    }[currentModel.motionStyle];
    confirmation.dataset.moving=currentModel.motionStyle;
    trialMessage.textContent=reduced?'Testing reduced-motion behavior…':'Replaying the confirmation…';
    if (typeof confirmation.animate==='function') {
      try {
        animation=confirmation.animate(keyframes,{duration:currentModel.duration,easing:'cubic-bezier(.2,.75,.2,1)'});
        animation.finished.then(()=>completeMotion(token)).catch(()=>{});
      } catch {
        confirmation.style.animation='ce-confirm-'+currentModel.motionStyle+' '+currentModel.duration+'ms ease-out';
        motionTimer=view.setTimeout(()=>completeMotion(token),currentModel.duration);
      }
    } else {
      confirmation.style.animation='ce-confirm-'+currentModel.motionStyle+' '+currentModel.duration+'ms ease-out';
      motionTimer=view.setTimeout(()=>completeMotion(token),currentModel.duration);
    }
    queueMeasure();
  }
  function resetTrial({focus=false}={}) {
    if (destroyed) return;
    cancelRequest();cancelMotion();phase='idle';pendingKind=null;lastFailurePreserved=null;validationShown=false;
    for (const key of ['name','email']) {inputs[key].removeAttribute('aria-invalid');fieldErrors[key].hidden=true;fieldErrors[key].textContent='';}
    renderTrial();trialMessage.textContent='Trial reset. Entered details are kept.';
    if (focus) inputs.name.focus({preventScroll:true});
    queueMeasure();
  }
  on(form,'submit',event=>{
    event.preventDefault();
    if (interactionMode==='edit' && !locked) {
      const key=firstKey(['primaryStyle','buttonHeight',...stateKeys,...motionKeys,'layout']);
      if(key)selectControl(key,{reveal:true});
      return;
    }
    startRequest('failure');
  });
  on(retry,'click',()=>startRequest('retry'));
  on(failureButton,'click',()=>{if(phase==='success')resetTrial();startRequest('failure',{sample:true});});
  on(replayButton,'click',()=>replay());on(reducedButton,'click',()=>replay({reduced:true}));
  on(resetButton,'click',()=>resetTrial());on(edit,'click',()=>resetTrial({focus:true}));
  on(editModeButton,'click',()=>setMode('edit'));on(tryModeButton,'click',()=>setMode('try'));
  on(card,'pointerdown',event=>{
    if(interactionMode==='edit' && !locked && event.target.closest('input,textarea,select'))event.preventDefault();
  },{capture:true});
  on(card,'click',event=>{
    if (locked || interactionMode!=='edit' || event.target.closest('.ce-section-tools')) return;
    const interactive=event.target.closest('input,select,textarea,button,a');
    if(interactive){event.preventDefault();event.stopImmediatePropagation();}
    if (!interactive && document.getSelection?.()?.isCollapsed===false) return;
    const selection=resolveCanvasSelection(event);
    if(selection)selectControl(selection.key,{reveal:true,target:selection.target});
  },{capture:true});
  const reducedChanged=()=>{
    if (!reducedPreference.matches || !activeMotion) return;
    const token=activeMotion.token,previous=animation;animation=null;previous?.cancel();
    confirmation.style.removeProperty('animation');completeMotion(token,{system:true});
  };
  reducedPreference?.addEventListener?.('change',reducedChanged);
  const resizeObserver=typeof view.ResizeObserver==='function'?new view.ResizeObserver(queueMeasure):null;
  resizeObserver?.observe(viewport);on(view,'resize',queueMeasure);
  selectedKey=sectionsOnly && focusKeys.has('order')?'order':[...focusKeys][0] || null;
  applyContent();applyModel();
  if(selectedKey)controlsController.select(selectedKey);
  queueMeasure();

  return {
    update(next={}) {
      if (destroyed) return;
      const previousMode=interactionMode;
      if (next.exercise) {currentExercise=next.exercise;applyContent();}
      if (typeof next.readOnly==='boolean' && locked!==next.readOnly) {
        locked=next.readOnly;interactionMode=locked?'try':'edit';
      }
      if (next.model) replaceModel(next.model);else applyModel();
      phoneEvidenceRevision=-1;queueMeasure();
      if (interactionMode!==previousMode) onModeChange?.(interactionMode);
    },
    setViewport,
    select:selectControl,
    setMode,
    replay,
    destroy() {
      if (destroyed) return;
      destroyed=true;cancelRequest();cancelMotion();controller.abort();clearDrag();
      if (measureFrame) cancelFrame(measureFrame);measureFrame=0;
      resizeObserver?.disconnect();reducedPreference?.removeEventListener?.('change',reducedChanged);
      previewRoot.remove();controlsController.destroy();
    }
  };
}
