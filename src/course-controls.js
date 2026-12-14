/** Contextual, no-code controls. The exercise remains the owner of the model. */
let controlsSequence = 0;

export const blockNames = {intro:'Introduction',details:'Session details',note:'Preparation note',booking:'Booking form'};
const blockKeys = Object.keys(blockNames);
const shortBlockNames = {intro:'Intro',details:'Details',note:'Note',booking:'Booking'};

export const courseFieldDefinitions = [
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

export const courseComponents = [
  {id:'heading',name:'Heading',keys:['titleSize'],instruction:'Move the slider. Watch how the title leads the page.'},
  {id:'text',name:'Text',keys:['bodySize','lineHeight','measure','ink'],instruction:'Adjust the text, then compare how comfortably it reads.'},
  {id:'button',name:'Button',keys:['primaryStyle','buttonHeight'],instruction:'Adjust the main action and compare it in the preview.'},
  {id:'spacing',name:'Spacing',keys:['padding','groupGap','sectionGap'],instruction:'Move the sliders to compare space inside and between groups.'},
  {id:'layout',name:'Layout',keys:['layout'],instruction:'Choose how the form fits when the preview gets narrow.'},
  {id:'form',name:'Form',keys:['inlineError','preserveInput','recovery'],instruction:'Choose what happens when a reservation fails.'},
  {id:'motion',name:'Motion',keys:['motionStyle','duration','respectReduced'],instruction:'Choose how confirmation appears, then replay it in Try it.'},
  {id:'sections',name:'Sections',keys:['order'],instruction:'Drag sections into place, or use the up and down buttons.'}
];

const defaults = {
  titleSize:32,bodySize:16,lineHeight:1.55,measure:48,padding:24,groupGap:8,sectionGap:24,
  ink:'#171717',primaryStyle:'solid',layout:'adaptive',buttonHeight:48,
  inlineError:true,preserveInput:true,recovery:true,motionStyle:'fade',duration:180,
  respectReduced:true,order:blockKeys
};
const definitionByKey = new Map(courseFieldDefinitions.map(field=>[field.key,field]));
const same = (a,b) => Array.isArray(a) && Array.isArray(b) ? a.length===b.length && a.every((value,index)=>value===b[index]) : a===b;

function normalize(value) {
  const source = value && typeof value==='object' ? value : {};
  const result = {};
  for (const field of courseFieldDefinitions) {
    const current = source[field.key];
    if (field.type==='range') result[field.key] = Number.isFinite(current) ? Math.max(field.min,Math.min(field.max,current)) : defaults[field.key];
    if (field.type==='select') result[field.key] = field.options.some(([id])=>id===current) ? current : defaults[field.key];
    if (field.type==='checkbox') result[field.key] = typeof current==='boolean' ? current : defaults[field.key];
  }
  result.order = [...new Set(Array.isArray(source.order) ? source.order.filter(key=>blockKeys.includes(key)) : [])];
  result.order.push(...blockKeys.filter(key=>!result.order.includes(key)));
  return result;
}

export function mountCourseControls(host,{focusKeys,model,readOnly=false,onChange,onCommit,onSelect}={}) {
  if (!host?.ownerDocument) throw new TypeError('A course controls host is required.');
  const document = host.ownerDocument, view = document.defaultView;
  const controller = new view.AbortController(), signal = controller.signal;
  const prefix = 'course-controls-'+(++controlsSequence);
  const focused = new Set(focusKeys===undefined ? courseFieldDefinitions.map(field=>field.key) : focusKeys);
  const available = courseComponents.map(component=>({...component,keys:component.keys.filter(key=>focused.has(key))})).filter(component=>component.keys.length);
  const componentForKey = new Map(available.flatMap(component=>component.keys.map(key=>[key,component])));
  const inputs = new Map(), panels = new Map(), choices = new Map(), rows = new Map();
  const presets = [];
  let current = normalize(model), locked = Boolean(readOnly), destroyed = false;
  let selectedKey = available[0]?.keys[0] || null, gesture = null, programmaticFocus = false;

  function element(tag,className,text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text!==undefined) node.textContent = text;
    return node;
  }
  function on(node,type,handler,options={}) { node.addEventListener(type,handler,{...options,signal}); }
  function button(className,text) {
    const node = element('button',className,text);
    node.type = 'button';
    return node;
  }
  function format(field,value) {
    const number = field.key==='lineHeight' ? Number(value).toFixed(2).replace(/0$/,'') : String(value);
    return number+' '+field.unit;
  }
  function announce(text) { message.textContent = text; }

  const root = element('div','course-exercise-controls course-component-controls');
  const chooser = element('div','cc-component-chooser');
  chooser.setAttribute('role','group');
  chooser.setAttribute('aria-label','Choose a component');
  const panelHost = element('div','cc-component-panels');
  const message = element('p','ce-controls-message cc-controls-message');
  message.setAttribute('role','status');
  message.setAttribute('aria-live','polite');
  root.append(chooser,panelHost,message);

  function renderSelection() {
    const component = componentForKey.get(selectedKey);
    root.dataset.selectedComponent = component?.id || '';
    for (const [id,panel] of panels) panel.hidden = id!==component?.id;
    for (const [id,choice] of choices) choice.setAttribute('aria-pressed',String(id===component?.id));
    const chosen=choices.get(component?.id);
    if(chosen && chooser.clientWidth>0 && chooser.scrollWidth>chooser.clientWidth+1){
      const box=chooser.getBoundingClientRect(),item=chosen.getBoundingClientRect();
      if(item.left<box.left)chooser.scrollLeft+=item.left-box.left-4;
      else if(item.right>box.right)chooser.scrollLeft+=item.right-box.right+4;
    }
  }
  function select(key,{reveal=false,focus=false}={}) {
    if (destroyed || !componentForKey.has(key)) return;
    selectedKey = key;
    renderSelection();
    const component = componentForKey.get(key);
    const input = inputs.get(key)?.input;
    let focusTarget = null;
    if (focus) {
      const related = presets.filter(preset=>Object.hasOwn(preset.patch,key) && !preset.node.disabled);
      if (input?.type==='range' && !input.disabled) focusTarget=input;
      focusTarget ||= related.find(preset=>preset.node.getAttribute('aria-pressed')==='true')?.node || related[0]?.node;
      if (!focusTarget && input?.type==='checkbox' && !input.disabled) focusTarget=input;
      if (!focusTarget && key==='order') focusTarget=orderList.querySelector('button:not(:disabled)');
      focusTarget ||= choices.get(component.id);
      programmaticFocus=true;
      try {focusTarget?.focus({preventScroll:true});} finally {programmaticFocus=false;}
    }
    const scrollport=host.closest('.course-properties') || host;
    if (reveal && scrollport.clientHeight>0 && scrollport.scrollHeight>scrollport.clientHeight+1) {
      const target = focusTarget || panels.get(component.id);
      const bounds = target.getBoundingClientRect(), hostBounds = scrollport.getBoundingClientRect();
      const chrome=view.getComputedStyle(chooser).position==='sticky'?chooser.offsetHeight:0;
      if (bounds.top<hostBounds.top+chrome || bounds.bottom>hostBounds.bottom) scrollport.scrollTop += bounds.top-hostBounds.top-chrome-12;
    }
  }
  function userSelect(key,detail) {
    select(key);
    onSelect?.(key,detail);
  }
  function commit(patch,key,{notifySelection=true,settled=true}={}) {
    if (destroyed || locked) return;
    const allowed = Object.fromEntries(Object.entries(patch).filter(([field])=>focused.has(field) && definitionByKey.has(field)));
    if (!Object.keys(allowed).length) return;
    if (notifySelection) userSelect(key);
    else select(key);
    const next = normalize({...current,...allowed});
    const changed = Object.fromEntries(Object.keys(allowed).filter(field=>!same(current[field],next[field])).map(field=>[field,Array.isArray(next[field])?[...next[field]]:next[field]]));
    if (!Object.keys(changed).length) return;
    current = next;
    render();
    onChange?.(changed,key);
    if(settled)onCommit?.({key,keys:Object.keys(changed)});
  }
  function choiceSet(panel,label) {
    const fieldset = element('fieldset','cc-choice-set');
    fieldset.append(element('legend','cc-choice-label',label));
    const grid = element('div','cc-preset-grid');
    fieldset.append(grid);panel.append(fieldset);
    return grid;
  }
  function preset(grid,{label,description,patch,key,kind,decorate}) {
    const actualPatch = Object.fromEntries(Object.entries(patch).filter(([field])=>focused.has(field)));
    if (!Object.keys(actualPatch).length) return;
    const primaryKey = Object.hasOwn(actualPatch,key) ? key : Object.keys(actualPatch)[0];
    const node = button('cc-preset');
    node.dataset.presetKey = primaryKey;
    node.dataset.presetValue = String(actualPatch[primaryKey]);
    node.setAttribute('aria-label',description || label);
    node.setAttribute('aria-pressed','false');
    const visual = element('span','cc-preset-visual cc-visual-'+kind);
    visual.setAttribute('aria-hidden','true');
    decorate?.(visual);
    node.append(visual,element('span','cc-preset-label',label));
    presets.push({node,patch:actualPatch});
    on(node,'click',()=>commit(actualPatch,primaryKey));
    grid.append(node);
  }
  function numericDescription(patch) {
    return Object.entries(patch).filter(([key])=>focused.has(key)).map(([key,value])=>definitionByKey.get(key).label.toLowerCase()+' '+format(definitionByKey.get(key),value)).join(', ');
  }
  function sampleLines(visual,count=3) {
    for (let index=0;index<count;index++) visual.append(element('span','cc-sample-line'));
  }

  function buildPresets(component,panel,quickChoices) {
    const has = key=>component.keys.includes(key);
    if (component.id==='heading') {
      const grid = choiceSet(quickChoices,'Size');
      for (const [label,size] of [['Small',28],['Medium',32],['Large',36]]) preset(grid,{label,description:label+' heading, '+size+' px',patch:{titleSize:size},key:'titleSize',kind:'heading',decorate:visual=>{
        visual.textContent='Title';visual.style.fontSize=size*.6+'px';
      }});
    }
    if (component.id==='text') {
      if (['bodySize','lineHeight','measure'].some(has)) {
        const grid = choiceSet(quickChoices,'Reading style');
        for (const [label,size,lineHeight,measure] of [['Compact',16,1.5,42],['Regular',17,1.6,48],['Open',18,1.75,52]]) {
          const patch = {bodySize:size,lineHeight,measure};
          preset(grid,{label,description:label+' text: '+numericDescription(patch),patch,key:'bodySize',kind:'text',decorate:visual=>{
            visual.append(element('span','cc-sample-aa','Aa'));sampleLines(visual,2);
            visual.style.setProperty('--cc-sample-size',size+'px');
            visual.style.setProperty('--cc-sample-leading',(lineHeight-1)*10+'px');
          }});
        }
      }
      if (has('ink')) {
        const grid = choiceSet(panel,'Text color');
        for (const [ink,label] of definitionByKey.get('ink').options) preset(grid,{label,description:label+' text',patch:{ink},key:'ink',kind:'ink',decorate:visual=>{
          visual.textContent='Aa';visual.style.color=ink;
        }});
      }
    }
    if (component.id==='button') {
      if (has('primaryStyle')) {
        const grid = choiceSet(panel,'Style');
        for (const [style,label] of definitionByKey.get('primaryStyle').options) preset(grid,{label,description:label+' button',patch:{primaryStyle:style},key:'primaryStyle',kind:'button',decorate:visual=>{
          visual.append(element('span','cc-sample-button cc-button-'+style,'Reserve'));
        }});
      }
      if (has('buttonHeight')) {
        const grid = choiceSet(quickChoices,'Height');
        for (const [label,height] of [['Compact',44],['Comfortable',48],['Roomy',56]]) preset(grid,{label,description:label+' button, height '+height+' px',patch:{buttonHeight:height},key:'buttonHeight',kind:'button',decorate:visual=>{
          const sample = element('span','cc-sample-button cc-button-outline','Reserve');sample.style.minHeight=height*.6+'px';visual.append(sample);
        }});
      }
    }
    if (component.id==='spacing') {
      const grid = choiceSet(quickChoices,'Spacing style');
      for (const [label,padding,groupGap,sectionGap] of [['Compact',20,8,20],['Roomy',24,10,24],['Spacious',28,12,28]]) {
        const patch = {padding,groupGap,sectionGap};
        preset(grid,{label,description:label+' spacing: '+numericDescription(patch),patch,key:'padding',kind:'spacing',decorate:visual=>{
          const frame = element('span','cc-sample-frame');
          frame.style.padding=padding*.23+'px';frame.style.gap=sectionGap*.22+'px';
          for (let index=0;index<2;index++) {
            const group = element('span','cc-sample-group');group.style.gap=groupGap*.25+'px';sampleLines(group,2);frame.append(group);
          }
          visual.append(frame);
        }});
      }
    }
    if (component.id==='layout') {
      const grid = choiceSet(panel,'Small-screen behavior');grid.classList.add('cc-preset-grid-two');
      for (const [layout,label] of [['adaptive','Adaptive'],['fixed','Fixed columns']]) preset(grid,{label,description:label+' layout',patch:{layout},key:'layout',kind:'layout',decorate:visual=>{
        const phone = element('span','cc-sample-phone');phone.dataset.layout=layout;
        phone.append(element('span','cc-sample-field'),element('span','cc-sample-field'));visual.append(phone);
      }});
    }
    if (component.id==='motion') {
      if (has('motionStyle')) {
        const grid = choiceSet(panel,'Movement');
        for (const [style,label] of definitionByKey.get('motionStyle').options) preset(grid,{label,description:label+' confirmation',patch:{motionStyle:style},key:'motionStyle',kind:'motion',decorate:visual=>{
          visual.dataset.motionStyle=style;visual.append(element('span','cc-motion-origin'),element('span','cc-motion-end','✓'));
        }});
      }
      if (has('duration')) {
        const grid = choiceSet(quickChoices,'Timing');
        for (const [label,duration] of [['Quick',120],['Steady',180],['Longer',220]]) preset(grid,{label,description:label+' confirmation, duration '+duration+' milliseconds',patch:{duration},key:'duration',kind:'duration',decorate:visual=>{
          const bar = element('span','cc-duration-track');const fill=element('span','cc-duration-fill');fill.style.width=duration/220*100+'%';bar.append(fill);visual.append(bar);
        }});
      }
    }
  }

  function buildInput(field,parent) {
    const control = element('div','cc-field');
    const label = element('label','cc-field-label',field.label);
    const input = element(field.type==='select'?'select':'input','cc-native-input');
    input.id = prefix+'-'+field.key;input.dataset.modelKey=field.key;label.htmlFor=input.id;
    if (field.type==='range') {
      input.type='range';input.min=String(field.min);input.max=String(field.max);input.step=String(field.step);
    } else if (field.type==='select') {
      for (const [value,text] of field.options) {const option=element('option','',text);option.value=value;input.append(option);}
    } else input.type='checkbox';
    let output;
    if (field.type==='checkbox') {
      control.classList.add('cc-field-toggle');label.prepend(input);control.append(label);
    } else {
      const line = element('div','cc-field-top');line.append(label);
      if (field.type==='range') {output=element('output','cc-field-value');output.htmlFor=input.id;line.append(output);}
      control.append(line,input);
    }
    if (field.help) {
      const help = element('p','cc-field-help',field.help);help.id=input.id+'-help';input.setAttribute('aria-describedby',help.id);control.append(help);
    }
    inputs.set(field.key,{input,output,field});
    on(input,field.type==='range'?'input':'change',()=>{
      if (locked || destroyed) {render();return;}
      const value = field.type==='range' ? Number(input.value) : field.type==='checkbox' ? input.checked : input.value;
      commit({[field.key]:value},field.key,{notifySelection:false,settled:field.type!=='range'});
    });
    if(field.type==='range')on(input,'change',()=>{
      if(!locked&&!destroyed)onCommit?.({key:field.key,keys:[field.key]});
    });
    on(input,'focus',()=>{if (!destroyed && !programmaticFocus) userSelect(field.key);});
    parent.append(control);
  }

  const orderList = element('ol','ce-order-list cc-order-list');
  orderList.setAttribute('aria-label','Reading order');
  function clearGesture() {
    const previous = gesture;gesture=null;
    for (const row of rows.values()) {delete row.dataset.drop;row.classList.remove('is-dragging');}
    if (previous?.kind==='pointer') {
      const grip=rows.get(previous.key)?.querySelector('.ce-order-grip');
      try {if (grip?.hasPointerCapture?.(previous.pointerId)) grip.releasePointerCapture(previous.pointerId);} catch { /* Capture may end before pointercancel. */ }
    }
  }
  function dropTarget(key,after) {
    if (!gesture) return;
    for (const row of rows.values()) delete row.dataset.drop;
    gesture.target=key;gesture.after=after;
    if (key!==gesture.key) rows.get(key).dataset.drop=after?'after':'before';
  }
  function targetAt(y,x) {
    if (!Number.isFinite(y)) return;
    for (const key of current.order) {
      const bounds=rows.get(key).getBoundingClientRect();
      const insideWidth=!Number.isFinite(x) || (x>=bounds.left && x<=bounds.right);
      if (bounds.height>0 && insideWidth && y>=bounds.top && y<=bounds.bottom) {dropTarget(key,y>bounds.top+bounds.height/2);return;}
    }
    if (gesture) {gesture.target=null;for (const row of rows.values()) delete row.dataset.drop;}
  }
  function focusMove(key,direction='up') {
    const row=rows.get(key);
    const preferred=row?.querySelector('[data-move="'+direction+'"]');
    const target=preferred && !preferred.disabled ? preferred : row?.querySelector('button:not(:disabled)');
    target?.focus({preventScroll:true});
  }
  function finishGesture() {
    if (!gesture) return;
    const {key,target,after}=gesture;clearGesture();
    if (!target || key===target || locked || destroyed) return;
    const order=current.order.filter(id=>id!==key);
    order.splice(order.indexOf(target)+(after?1:0),0,key);
    if (same(order,current.order)) return;
    commit({order},'order',{notifySelection:false});
    userSelect('order',{block:key});
    announce(blockNames[key]+' is section '+(current.order.indexOf(key)+1)+' of '+current.order.length+'.');
    focusMove(key);
  }
  function buildOrder(panel) {
    for (const key of blockKeys) {
      const row=element('li','ce-order-row cc-order-row');row.dataset.orderBlock=key;
      const grip=element('span','ce-order-grip cc-order-grip','⠿');grip.draggable=true;
      grip.setAttribute('aria-hidden','true');grip.title='Drag '+blockNames[key];
      const name=element('span','cc-order-name',shortBlockNames[key]);
      const up=button('cc-order-move','↑'),down=button('cc-order-move','↓');
      for (const [node,direction] of [[up,'up'],[down,'down']]) {
        node.dataset.move=direction;node.setAttribute('aria-label','Move '+blockNames[key]+' '+direction);
        on(node,'click',()=>{
          if (locked || destroyed) return;
          const index=current.order.indexOf(key),nextIndex=index+(direction==='up'?-1:1);
          if (nextIndex<0 || nextIndex>=current.order.length) return;
          clearGesture();
          const order=[...current.order];[order[index],order[nextIndex]]=[order[nextIndex],order[index]];
          commit({order},'order',{notifySelection:false});
          userSelect('order',{block:key});
          announce(blockNames[key]+' is section '+(nextIndex+1)+' of '+order.length+'.');
          focusMove(key,direction);
        });
      }
      on(grip,'dragstart',event=>{
        if (locked || destroyed) {event.preventDefault();return;}
        clearGesture();gesture={kind:'native',key,target:null,after:false};row.classList.add('is-dragging');
        if (event.dataTransfer) {event.dataTransfer.effectAllowed='move';event.dataTransfer.setData('text/plain',key);}
      });
      on(row,'dragover',event=>{
        if (gesture?.kind!=='native' || locked) return;
        event.preventDefault();
        if (event.dataTransfer) event.dataTransfer.dropEffect='move';
        const bounds=row.getBoundingClientRect();dropTarget(key,event.clientY>bounds.top+bounds.height/2);
      });
      on(row,'drop',event=>{if (gesture?.kind==='native') {event.preventDefault();finishGesture();}});
      on(grip,'dragend',clearGesture);
      on(grip,'pointerdown',event=>{
        if (locked || destroyed || !['touch','pen'].includes(event.pointerType) || event.button!==0) return;
        event.preventDefault();clearGesture();
        gesture={kind:'pointer',key,pointerId:event.pointerId,target:null,after:false};row.classList.add('is-dragging');
        try {grip.setPointerCapture?.(event.pointerId);} catch { /* A detached handle cannot retain capture. */ }
      });
      on(grip,'lostpointercapture',event=>{if (gesture?.pointerId===event.pointerId) clearGesture();});
      row.append(grip,name,up,down);rows.set(key,row);orderList.append(row);
    }
    on(view,'pointermove',event=>{
      if (gesture?.kind!=='pointer' || gesture.pointerId!==event.pointerId) return;
      event.preventDefault();targetAt(event.clientY,event.clientX);
    },{passive:false});
    on(view,'pointerup',event=>{
      if (gesture?.kind!=='pointer' || gesture.pointerId!==event.pointerId) return;
      event.preventDefault();targetAt(event.clientY,event.clientX);finishGesture();
    });
    on(view,'pointercancel',event=>{if (gesture?.pointerId===event.pointerId) clearGesture();});
    on(view,'keydown',event=>{if (event.key==='Escape' && gesture) {event.preventDefault();clearGesture();}});
    on(view,'blur',clearGesture);
    panel.append(orderList);
  }

  for (const component of available) {
    const choice=button('cc-component-choice',component.name);choice.dataset.componentChoice=component.id;
    const panel=element('section','cc-component-panel');panel.id=prefix+'-component-'+component.id;panel.dataset.componentPanel=component.id;
    choice.setAttribute('aria-controls',panel.id);
    const title=element('h3','cc-component-title',component.name);title.id=panel.id+'-title';
    panel.setAttribute('aria-labelledby',title.id);
    const instruction=component.id==='text' && component.keys.length===1 && component.keys[0]==='ink'
      ? 'Choose a text color, then compare its contrast on the white preview.' : component.instruction;
    panel.append(title,element('p','cc-component-instruction',instruction));
    on(choice,'click',()=>userSelect(component.keys[0]));
    choices.set(component.id,choice);panels.set(component.id,panel);chooser.append(choice);panelHost.append(panel);
    const quickChoices=element('div','cc-quick-choice-fields');
    buildPresets(component,panel,quickChoices);
    const rangeKeys=component.keys.filter(key=>definitionByKey.get(key).type==='range');
    if (rangeKeys.length) {
      const fields=element('div','cc-primary-fields');
      for (const key of rangeKeys) buildInput(definitionByKey.get(key),fields);
      panel.append(fields);
    }
    for (const key of component.keys.filter(key=>definitionByKey.get(key).type==='checkbox')) buildInput(definitionByKey.get(key),panel);
    if (component.keys.includes('order')) buildOrder(panel);
    if (quickChoices.children.length) {
      const details=element('details','cc-quick-choices');details.append(element('summary','','Quick choices'),quickChoices);panel.append(details);
    }
    const fineKeys=component.keys.filter(key=>definitionByKey.get(key).type==='select');
    if (fineKeys.length) {
      const details=element('details','cc-fine-tune');details.append(element('summary','','Fine-tune'));
      const fields=element('div','cc-fine-tune-fields');
      for (const key of fineKeys) buildInput(definitionByKey.get(key),fields);
      details.append(fields);panel.append(details);
    }
  }
  if (!available.length) root.append(element('p','cc-empty','There are no editable components in this example.'));

  function render() {
    if (destroyed) return;
    root.dataset.readOnly=String(locked);
    for (const [key,{input,output,field}] of inputs) {
      if (field.type==='checkbox') input.checked=current[key];
      else if (input.value!==String(current[key])) input.value=String(current[key]);
      input.disabled=locked;
      if (output) {
        const value=format(field,current[key]);output.value=value;input.setAttribute('aria-valuetext',value);
      }
    }
    for (const {node,patch} of presets) {
      node.disabled=locked;
      node.setAttribute('aria-pressed',String(Object.entries(patch).every(([key,value])=>same(current[key],value))));
    }
    if (rows.size) {
      const focusedNode=document.activeElement;
      const ownedFocus=orderList.contains(focusedNode);
      for (const [index,key] of current.order.entries()) {
        const row=rows.get(key);
        const atPosition=orderList.children[index];
        if (atPosition!==row) orderList.insertBefore(row,atPosition || null);
        row.querySelector('[data-move="up"]').disabled=locked || index===0;
        row.querySelector('[data-move="down"]').disabled=locked || index===current.order.length-1;
        row.querySelector('.ce-order-grip').draggable=!locked;
      }
      if (ownedFocus && !locked) {
        if (!focusedNode.disabled) focusedNode.focus({preventScroll:true});
        else focusMove(focusedNode.closest('[data-order-block]').dataset.orderBlock,focusedNode.dataset.move);
      }
    }
    renderSelection();
  }
  host.replaceChildren(root);
  render();
  return {
    update(next={}) {
      if (destroyed) return;
      if (next.model!==undefined) {
        const normalized=normalize(next.model);
        if (!same(normalized.order,current.order)) clearGesture();
        current=normalized;
      }
      if (next.readOnly!==undefined) {locked=Boolean(next.readOnly);if (locked) clearGesture();}
      render();
    },
    select,
    destroy() {
      if (destroyed) return;
      clearGesture();destroyed=true;controller.abort();root.remove();
    }
  };
}
