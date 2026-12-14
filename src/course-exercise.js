/** A scoped, no-code workshop specimen. Model edits never remount its form. */
let exerciseSequence = 0;

const blockNames = {intro:'Introduction',details:'Session details',note:'Preparation note',booking:'Booking form'};
const blockOrder = Object.keys(blockNames);
const defaults = {
  titleSize:32,bodySize:16,lineHeight:1.55,measure:48,padding:24,groupGap:8,sectionGap:24,
  ink:'#171717',primaryStyle:'solid',layout:'adaptive',buttonHeight:48,
  inlineError:true,preserveInput:true,recovery:true,motionStyle:'fade',duration:180,
  respectReduced:true,order:blockOrder
};
const definitions = [
  {key:'titleSize',group:'Type',label:'Heading size',type:'range',min:16,max:48,step:1,unit:'px'},
  {key:'bodySize',group:'Type',label:'Body size',type:'range',min:11,max:20,step:1,unit:'px'},
  {key:'lineHeight',group:'Type',label:'Line spacing',type:'range',min:1.1,max:1.9,step:.05,unit:'×'},
  {key:'measure',group:'Type',label:'Text width',type:'range',min:24,max:80,step:1,unit:'ch',help:'Limit the width of longer paragraphs.'},
  {key:'padding',group:'Spacing',label:'Outer padding',type:'range',min:8,max:40,step:1,unit:'px'},
  {key:'groupGap',group:'Spacing',label:'Within a group',type:'range',min:4,max:28,step:1,unit:'px'},
  {key:'sectionGap',group:'Spacing',label:'Between sections',type:'range',min:8,max:48,step:1,unit:'px'},
  {key:'ink',group:'Color',label:'Text color',type:'select',options:[['#171717','Near black'],['#525252','Medium gray'],['#a3a3a3','Light gray']],help:'The specimen stays white so you can compare text contrast.'},
  {key:'primaryStyle',group:'Primary action',label:'Button style',type:'select',options:[['solid','Solid'],['outline','Outline'],['text','Text only']]},
  {key:'buttonHeight',group:'Primary action',label:'Button height',type:'range',min:28,max:56,step:1,unit:'px'},
  {key:'layout',group:'Layout',label:'Small-screen layout',type:'select',options:[['adaptive','Adapt to available space'],['fixed','Keep two fixed columns']],help:'Try Phone to inspect the actual available width.'},
  {key:'inlineError',group:'Form behavior',label:'Show specific inline feedback',type:'checkbox',help:'Explain the problem beside the form action.'},
  {key:'preserveInput',group:'Form behavior',label:'Keep entered details',type:'checkbox',help:'Retain the name and email after a failed request.'},
  {key:'recovery',group:'Form behavior',label:'Offer a retry action',type:'checkbox',help:'Give a failed request a clear way to recover.'},
  {key:'motionStyle',group:'Motion',label:'Confirmation movement',type:'select',options:[['fade','Fade'],['slide','Small slide'],['bounce','Large bounce']]},
  {key:'duration',group:'Motion',label:'Duration',type:'range',min:0,max:1600,step:20,unit:'ms'},
  {key:'respectReduced',group:'Motion',label:'Respect reduced motion',type:'checkbox',help:'Show the final confirmation immediately in the reduced-motion test.'},
  {key:'order',group:'Content order',label:'Reading order',type:'order'}
];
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

export function mountCourseExercise(previewHost,controlsHost,{lesson={},exercise={},model,readOnly=false,onChange,onEvidence,notify}={}) {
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
  let draggedKey = null;
  const controls = new Map(), groups = new Map(), orderRows = new Map();
  const focusKeys = new Set(Array.isArray(lesson.focus) ? lesson.focus : definitions.map(field=>field.key));
  const hasStateControls = stateKeys.some(key=>focusKeys.has(key));
  const hasMotionControls = motionKeys.some(key=>focusKeys.has(key));
  const reducedPreference = view.matchMedia?.('(prefers-reduced-motion: reduce)');
  const frame = callback => view.requestAnimationFrame ? view.requestAnimationFrame(callback) : view.setTimeout(callback,0);
  const cancelFrame = id => view.cancelAnimationFrame ? view.cancelAnimationFrame(id) : view.clearTimeout(id);

  function element(tag,className,text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text!==undefined) node.textContent = text;
    return node;
  }
  function on(node,event,handler) { node.addEventListener(event,handler,{signal}); }
  function emit(evidence) { if (!destroyed && !locked) onEvidence?.(evidence); }
  function tell(message) { if (!destroyed) {trialMessage.textContent=message;notify?.(message);} }

  const previewRoot = element('section','course-exercise-preview');
  previewRoot.setAttribute('aria-label','Workshop RSVP practice');
  const meta = element('div','ce-preview-meta');
  const localLabel = element('span','','Local practice');
  const sizeLabel = element('span','ce-size-label','Desktop · up to 600 px');
  meta.append(localLabel,sizeLabel);
  const canvas = element('div','ce-canvas');
  const viewport = element('div','ce-viewport');
  viewport.dataset.viewport = viewportMode;
  viewport.style.width = '600px';
  const card = element('article','ce-card');
  card.setAttribute('aria-label','Workshop registration');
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
  previewRoot.append(meta,canvas,testTools,trialMessage);
  previewHost.replaceChildren(previewRoot);

  const controlsRoot = element('div','course-exercise-controls');
  const controlsMessage = element('p','ce-controls-message');
  controlsMessage.setAttribute('role','status');
  controlsMessage.setAttribute('aria-live','polite');
  const orderList = element('ol','ce-order-list');
  const groupForKey = new Map();
  function group(name) {
    if (groups.has(name)) return groups.get(name);
    const fieldset = element('fieldset','ce-control-group');
    const legend = element('legend','',name);
    fieldset.append(legend);controlsRoot.append(fieldset);groups.set(name,fieldset);
    return fieldset;
  }
  function format(field,value) {
    const number = field.key==='lineHeight' ? Number(value).toFixed(2).replace(/0$/,'') : String(value);
    return number+' '+field.unit;
  }
  function revealPreviewTarget(key,explicitTarget) {
    if (!view.matchMedia?.('(max-width: 740px) and (min-height: 650px)').matches) return;
    if (previewHost.clientHeight<=0 || previewHost.scrollHeight<=previewHost.clientHeight+1) return;
    const targets={
      titleSize:title,bodySize:description,lineHeight:description,measure:description,ink:description,
      groupGap:blocks.details,padding:card,sectionGap:card,
      primaryStyle:submit.hidden?(retry.hidden?form:retry):submit,
      buttonHeight:submit.hidden?(retry.hidden?form:retry):submit,
      layout:formBody.hidden?blocks.details:fields,
      inlineError:form,preserveInput:form,recovery:form,
      motionStyle:confirmation.hidden?blocks.booking:confirmation,
      duration:confirmation.hidden?blocks.booking:confirmation,
      respectReduced:confirmation.hidden?blocks.booking:confirmation,
      order:card
    };
    const target=explicitTarget || targets[key];
    if (!target || !previewHost.contains(target)) return;
    const port=previewHost.getBoundingClientRect(),bounds=target.getBoundingClientRect();
    const top=previewHost.scrollTop+bounds.top-port.top-previewHost.clientTop-12;
    previewHost.scrollTop=Math.max(0,Math.min(previewHost.scrollHeight-previewHost.clientHeight,top));
  }
  function selectControl(key,{reveal=false,target}={}) {
    if (!focusKeys.has(key)) return;
    const disclosure=groups.get(groupForKey.get(key))?.closest('details');
    if(reveal&&disclosure)disclosure.open=true;
    selectedKey = key;
    for (const [name,node] of groups) node.classList.toggle('is-selected',name===groupForKey.get(key));
    for (const [id,node] of Object.entries(blocks)) node.classList.toggle('is-selected',key==='order' && id===draggedKey);
    if (reveal) revealPreviewTarget(key,target);
  }
  for (const field of definitions.filter(field=>focusKeys.has(field.key))) {
    const fieldset = group(field.group);
    groupForKey.set(field.key,field.group);
    if (field.type==='order') {
      const hint = element('p','ce-control-help','Move sections with the arrows. Their reading order changes in the preview too.');
      for (const key of blockOrder) {
        const row = element('li','ce-order-row');row.dataset.orderBlock = key;
        const grip = element('span','ce-order-grip','⠿');
        grip.draggable = true;grip.setAttribute('aria-hidden','true');grip.title = 'Drag to reorder';
        const label = element('span','ce-order-name',blockNames[key]);
        const actions = element('div','ce-order-actions');
        const up = element('button','','↑'), down = element('button','','↓');
        up.type = down.type = 'button';
        up.setAttribute('aria-label','Move '+blockNames[key]+' up');
        down.setAttribute('aria-label','Move '+blockNames[key]+' down');
        up.dataset.move = 'up';down.dataset.move = 'down';
        on(up,'click',()=>moveBlock(key,-1,up));on(down,'click',()=>moveBlock(key,1,down));
        on(up,'focus',()=>selectControl('order',{reveal:true,target:blocks[key]}));
        on(down,'focus',()=>selectControl('order',{reveal:true,target:blocks[key]}));
        on(grip,'dragstart',event=>{
          if (locked || destroyed) {event.preventDefault();return;}
          draggedKey=key;row.classList.add('is-dragging');
          event.dataTransfer?.setData('text/plain',key);
          if (event.dataTransfer) event.dataTransfer.effectAllowed='move';
          selectControl('order');
        });
        on(row,'dragover',event=>{
          if (!draggedKey || locked || draggedKey===key) return;
          event.preventDefault();clearDropTargets();
          const after=event.clientY>row.getBoundingClientRect().top+row.getBoundingClientRect().height/2;
          row.dataset.drop=after?'after':'before';
          if (event.dataTransfer) event.dataTransfer.dropEffect='move';
        });
        on(row,'drop',event=>{
          if (!draggedKey || locked || draggedKey===key) return;
          event.preventDefault();
          const moving=draggedKey,after=row.dataset.drop==='after';
          const next=currentModel.order.filter(id=>id!==moving),index=next.indexOf(key);
          next.splice(index+(after?1:0),0,moving);
          clearDrag();commit({order:next},'order');
          controlsMessage.textContent=blockNames[moving]+' moved '+(after?'after ':'before ')+blockNames[key]+'.';
          orderRows.get(moving)?.up.focus({preventScroll:true});
        });
        on(grip,'dragend',clearDrag);
        actions.append(up,down);row.append(grip,label,actions);orderRows.set(key,{row,up,down,grip});
      }
      fieldset.append(hint,orderList);
      continue;
    }
    const wrapper = element('div','ce-control');wrapper.dataset.controlKey=field.key;
    const caption = element('label','ce-control-label',field.label);
    const input = element(field.type==='select'?'select':'input');
    input.id=prefix+'-control-'+field.key;input.dataset.modelKey=field.key;caption.htmlFor=input.id;
    let output = null;
    if (field.type==='select') {
      for (const [value,label] of field.options) {const option=element('option','',label);option.value=value;input.append(option);}
      wrapper.append(caption,input);
    } else if (field.type==='checkbox') {
      input.type='checkbox';wrapper.classList.add('ce-control-toggle');
      const toggle = element('div','ce-toggle-line');toggle.append(caption,input);wrapper.append(toggle);
    } else {
      input.type='range';input.min=field.min;input.max=field.max;input.step=field.step;
      output=element('output','ce-control-value');output.htmlFor=input.id;output.setAttribute('aria-hidden','true');
      const row=element('div','ce-control-caption');row.append(caption,output);wrapper.append(row,input);
    }
    if (field.help) {const help=element('p','ce-control-help',field.help);help.id=input.id+'-help';input.setAttribute('aria-describedby',help.id);wrapper.append(help);}
    on(input,field.type==='range'?'input':'change',()=>{
      if (locked || destroyed) return;
      const value=field.type==='checkbox'?input.checked:field.type==='range'?Number(input.value):input.value;
      commit({[field.key]:value},field.key);
    });
    on(input,'focus',()=>selectControl(field.key,{reveal:true}));
    controls.set(field.key,{input,output,field});fieldset.append(wrapper);
  }
  controlsRoot.append(controlsMessage);controlsHost.replaceChildren(controlsRoot);

  function clearDropTargets() { for (const {row} of orderRows.values()) delete row.dataset.drop; }
  function clearDrag() {
    draggedKey=null;clearDropTargets();
    for (const {row} of orderRows.values()) row.classList.remove('is-dragging');
    for (const node of Object.values(blocks)) node.classList.remove('is-selected');
  }
  function moveBlock(key,direction,origin) {
    if (locked || destroyed) return;
    const next=[...currentModel.order],index=next.indexOf(key),destination=index+direction;
    if (destination<0 || destination>=next.length) return;
    [next[index],next[destination]]=[next[destination],next[index]];
    commit({order:next},'order');
    const row=orderRows.get(key),target=origin.disabled?(direction<0?row.down:row.up):origin;
    target.focus({preventScroll:true});
    controlsMessage.textContent=blockNames[key]+' is section '+(destination+1)+' of '+next.length+'.';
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
    previewRoot.dataset.readOnly=String(locked);controlsRoot.dataset.readOnly=String(locked);
    for (const {input,output,field} of controls.values()) {
      if (field.type==='checkbox') input.checked=currentModel[field.key];
      else if (input.value!==String(currentModel[field.key])) input.value=String(currentModel[field.key]);
      input.disabled=locked;
      if (output) {output.textContent=format(field,currentModel[field.key]);input.setAttribute('aria-valuetext',output.textContent);}
    }
    for (const fieldset of groups.values()) fieldset.disabled=locked;
    orderNodes(card,currentModel.order.map(key=>blocks[key]));
    if (orderRows.size) {
      orderNodes(orderList,currentModel.order.map(key=>orderRows.get(key).row));
      currentModel.order.forEach((key,index)=>{
        const {up,down,grip}=orderRows.get(key);
        up.disabled=locked || index===0;down.disabled=locked || index===currentModel.order.length-1;grip.draggable=!locked;
      });
    }
    if (selectedKey) selectControl(selectedKey);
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
  function commit(patch,key) {
    replaceModel({...currentModel,...patch});selectControl(key);
    onChange?.(cloneModel(currentModel));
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
  }
  function cancelRequest() {requestSequence++;view.clearTimeout(requestTimer);requestTimer=0;pendingKind=null;}
  function startRequest(kind,{sample=false}={}) {
    if (destroyed || phase==='pending') return;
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
  on(form,'submit',event=>{event.preventDefault();startRequest('failure');});
  on(retry,'click',()=>startRequest('retry'));
  on(failureButton,'click',()=>{if(phase==='success')resetTrial();startRequest('failure',{sample:true});});
  on(replayButton,'click',()=>replay());on(reducedButton,'click',()=>replay({reduced:true}));
  on(resetButton,'click',()=>resetTrial());on(edit,'click',()=>resetTrial({focus:true}));
  on(card,'click',event=>{
    if (locked || event.target.closest('input,select,textarea,button,a')) return;
    if (document.getSelection?.()?.isCollapsed===false) return;
    const key=event.target.closest('[data-course-control]')?.dataset.courseControl;
    if (key) selectControl(key,{reveal:true});
  });
  const reducedChanged=()=>{
    if (!reducedPreference.matches || !activeMotion) return;
    const token=activeMotion.token,previous=animation;animation=null;previous?.cancel();
    confirmation.style.removeProperty('animation');completeMotion(token,{system:true});
  };
  reducedPreference?.addEventListener?.('change',reducedChanged);
  const resizeObserver=typeof view.ResizeObserver==='function'?new view.ResizeObserver(queueMeasure):null;
  resizeObserver?.observe(viewport);on(view,'resize',queueMeasure);
  applyContent();applyModel();queueMeasure();

  return {
    update(next={}) {
      if (destroyed) return;
      if (next.exercise) {currentExercise=next.exercise;applyContent();}
      if (typeof next.readOnly==='boolean') locked=next.readOnly;
      if (next.model) replaceModel(next.model);else applyModel();
      phoneEvidenceRevision=-1;queueMeasure();
    },
    setViewport,
    replay,
    destroy() {
      if (destroyed) return;
      destroyed=true;cancelRequest();cancelMotion();controller.abort();clearDrag();
      if (measureFrame) cancelFrame(measureFrame);measureFrame=0;
      resizeObserver?.disconnect();reducedPreference?.removeEventListener?.('change',reducedChanged);
      previewRoot.remove();controlsRoot.remove();
    }
  };
}
