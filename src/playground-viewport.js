const textInputTypes = new Set(['text','search','email','url','tel','password','number']);

function focusedEditor(document) {
  let element = document.activeElement;
  // Local examples live in same-origin srcdoc frames. Follow focus without
  // reading or transmitting their values; stop safely at any foreign frame.
  for(let depth=0;depth<4&&element?.tagName==='IFRAME';depth++){
    try{const next=element.contentDocument?.activeElement;if(!next||next===element)break;element=next;}catch{break;}
  }
  if (!element || element.disabled || element.readOnly) return null;
  if (element.tagName === 'TEXTAREA') return element;
  if (element.tagName === 'INPUT') return textInputTypes.has(element.type) ? element : null;
  const editable = element.closest?.('[contenteditable]');
  if (editable && ['','true','plaintext-only'].includes(editable.getAttribute('contenteditable')?.toLowerCase())) return element;
  return element.isContentEditable ? element : null;
}

/**
 * Keep the inspector in the unzoomed visual viewport without limiting zoom.
 * Keyboard detection is an inference: editable focus, width <= 900px, and a
 * >= 110px loss from the unedited height at this layout width/orientation.
 * onKeyboardChange(open, {height, top, inset}) runs only when the state changes.
 */
export function bindPlaygroundViewport({document=globalThis.document,signal,onKeyboardChange}={}) {
  const view = document?.defaultView;
  if (!view || signal?.aborted) return () => {};
  const root = document.documentElement, viewport = view.visualViewport;
  const properties = ['--pg-visual-height','--pg-visual-top','--pg-keyboard-inset'];
  const requestFrame = view.requestAnimationFrame?.bind(view) || (callback => view.setTimeout(callback,16));
  const cancelFrame = view.cancelAnimationFrame?.bind(view) || view.clearTimeout.bind(view);
  let frame = 0, viewportEvent = false, disposed = false;
  let baselineHeight = 0, baselineWidth = 0, baselineOrientation = '';
  let keyboardOpen = false, awaitingRestore = false, lastScroll = null;
  let unzoomed = null;
  const positive = value => Number.isFinite(value) && value > 0 ? value : 0;
  const pixels = value => Math.round(value * 100) / 100 + 'px';
  const write = (property,value) => {
    const next = pixels(value);
    if (root.style.getPropertyValue(property) !== next) root.style.setProperty(property,next);
  };

  function setKeyboard(open,inset) {
    const changed = keyboardOpen !== open;
    keyboardOpen = open;
    root.classList.toggle('pg-keyboard-open',open);
    write('--pg-keyboard-inset',open ? inset : 0);
    if (!open) lastScroll = null;
    if (changed) onKeyboardChange?.(open,{height:unzoomed?.height || 0,top:unzoomed?.top || 0,inset:open ? inset : 0});
  }

  function revealClippedEditor(editor,geometry) {
    let owner=editor,field=editor?.getBoundingClientRect();
    if(!editor||!field)return;
    try{
      for(let depth=0;depth<4&&owner.ownerDocument!==document;depth++){
        const frame=owner.ownerDocument.defaultView?.frameElement;if(!frame)break;
        const bounds=frame.getBoundingClientRect();
        field={top:field.top+bounds.top,bottom:field.bottom+bounds.top};owner=frame;
      }
    }catch{return;}
    const body = owner?.closest('#pg-inspector-body,.pg-inspector-body');
    if (!body || !keyboardOpen || typeof editor.scrollIntoView !== 'function') return;
    const bounds = body.getBoundingClientRect();
    const top = Math.max(bounds.top,geometry.top);
    const bottom = Math.min(bounds.bottom,geometry.top + geometry.height);
    if (bottom <= top || field.bottom <= field.top || (field.top >= top && field.bottom <= bottom)) return;
    // A scroll can emit another visualViewport scroll event. Ignore offset-only
    // repeats for this field/size so the helper does not fight panning or loop.
    const key = Math.round(geometry.height) + ':' + Math.round(geometry.width);
    if (lastScroll?.editor === editor && lastScroll.key === key) return;
    lastScroll = {editor,key};
    editor.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
  }

  function update() {
    frame = 0;
    if (disposed) return;
    const afterViewportEvent = viewportEvent;
    viewportEvent = false;
    const editor = focusedEditor(document);
    const scale = positive(viewport?.scale) || 1;

    // A pinched viewport is a magnified view, not a smaller layout. Keep the
    // last scale-one dimensions and any active keyboard treatment while editing.
    if (scale > 1.02 || scale < .98) {
      if (!editor) {
        awaitingRestore ||= keyboardOpen;
        setKeyboard(false,0);
      }
      return;
    }

    const height = positive(viewport?.height) || positive(view.innerHeight) || positive(root.clientHeight);
    const width = positive(view.innerWidth) || positive(root.clientWidth) || positive(viewport?.width);
    if (!height || !width) return;
    const top = Math.max(0,Number.isFinite(viewport?.offsetTop) ? viewport.offsetTop : 0);
    const orientation = view.screen?.orientation?.type || '';
    const changedOrientation = !!orientation && !!baselineOrientation && orientation !== baselineOrientation;
    const changedWidth = baselineWidth > 0 && Math.abs(width - baselineWidth) >= 48;
    if (!baselineHeight || changedWidth || changedOrientation) {
      // Do not compare a portrait height with a landscape height. innerHeight
      // may retain the layout height when binding into an already-open keyboard.
      baselineHeight = editor ? Math.max(height,positive(view.innerHeight)) : height;
      baselineWidth = width;
      baselineOrientation = orientation;
      awaitingRestore = false;
      lastScroll = null;
    } else if (!editor) {
      awaitingRestore ||= keyboardOpen;
      // Blur can precede keyboard dismissal. Preserve the unedited baseline
      // during that short interval instead of learning the reduced height.
      if (!awaitingRestore || height >= baselineHeight - 40) {
        baselineHeight = height;
        awaitingRestore = false;
      }
    }

    unzoomed = {height,top,width};
    write('--pg-visual-height',height);
    write('--pg-visual-top',top);
    const loss = Math.max(0,baselineHeight - height);
    setKeyboard(!!editor && width <= 900 && loss >= 110,loss);
    if (afterViewportEvent) revealClippedEditor(editor,unzoomed);
  }

  function schedule(isViewportEvent=false) {
    if (disposed) return;
    viewportEvent ||= isViewportEvent;
    if (!frame) frame = requestFrame(update);
  }
  const viewportChanged = () => schedule(true);
  const focusChanged = () => schedule(false);
  const frameFocusChanged=event=>{
    if(event.data?.type!=='retouch-editor-focus'||typeof event.data.editing!=='boolean')return;
    if([...document.querySelectorAll('iframe[data-demo],iframe[data-implementation]')].some(frame=>frame.contentWindow===event.source))schedule(false);
  };
  viewport?.addEventListener('resize',viewportChanged);
  viewport?.addEventListener('scroll',viewportChanged);
  view.addEventListener('resize',viewportChanged);
  view.addEventListener('orientationchange',viewportChanged);
  view.addEventListener('focusin',focusChanged);
  view.addEventListener('focusout',focusChanged);
  view.addEventListener('message',frameFocusChanged);

  function cleanup() {
    if (disposed) return;
    disposed = true;
    if (frame) cancelFrame(frame);
    frame = 0;
    viewport?.removeEventListener('resize',viewportChanged);
    viewport?.removeEventListener('scroll',viewportChanged);
    view.removeEventListener('resize',viewportChanged);
    view.removeEventListener('orientationchange',viewportChanged);
    view.removeEventListener('focusin',focusChanged);
    view.removeEventListener('focusout',focusChanged);
    view.removeEventListener('message',frameFocusChanged);
    signal?.removeEventListener('abort',cleanup);
    for (const property of properties) root.style.removeProperty(property);
    root.classList.remove('pg-keyboard-open');
    lastScroll = null;
  }
  signal?.addEventListener('abort',cleanup,{once:true});
  schedule();
  return cleanup;
}
