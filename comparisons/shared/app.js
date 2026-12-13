/** Local-only behavior shared by both authored Fieldwork presentations. */
export function initLanding(doc, { layoutMotion = false } = {}) {
  const win = doc.defaultView;
  const root = doc.documentElement;
  const $ = (selector) => doc.querySelector(selector);
  const $$ = (selector) => [...doc.querySelectorAll(selector)];
  const cleanups = [];
  const animations = new Set();
  let destroyed = false;
  const listen = (node, type, handler, options) => {
    node?.addEventListener(type, handler, options);
    cleanups.push(() => node?.removeEventListener(type, handler, options));
  };
  const media = (query) => win.matchMedia?.(query);
  const reduced = media('(prefers-reduced-motion: reduce)');
  const dark = media('(prefers-color-scheme: dark)');
  const motionAllowed = () => layoutMotion && !reduced?.matches && root.dataset.motion !== 'reduce';
  const cancelAnimations = () => { for (const animation of animations) animation.cancel(); animations.clear(); };
  const animate = (node, frames, options) => {
    if (!motionAllowed() || !node.animate) return;
    const animation = node.animate(frames, options);
    animations.add(animation);
    animation.finished?.then(() => animations.delete(animation), () => animations.delete(animation));
  };
  listen(reduced, 'change', () => { if (reduced.matches) cancelAnimations(); });

  let explicitTheme = false;
  let parentTheme = false;
  try { explicitTheme = ['light', 'dark'].includes(win.localStorage.getItem('fieldwork.appearance')); } catch {}
  const setTheme = (theme, { persist = false, notify = false } = {}) => {
    if (!['light', 'dark'].includes(theme)) return;
    root.dataset.theme = theme;
    const button = $('[data-theme-toggle]');
    button?.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    button?.querySelector('use')?.setAttribute('href', `../../assets/playground/phosphor-regular.svg#ph-${theme === 'dark' ? 'sun' : 'moon'}`);
    $('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#19191b' : '#ffffff');
    if (persist) {
      explicitTheme = true;
      try { win.localStorage.setItem('fieldwork.appearance', theme); } catch {}
    }
    if (notify && win.parent !== win) win.parent.postMessage({ type: 'fieldwork-theme', theme }, win.location.origin);
  };
  setTheme(root.dataset.theme || (dark?.matches ? 'dark' : 'light'));
  listen($('[data-theme-toggle]'), 'click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', { persist: true, notify: true }));
  listen(dark, 'change', () => { if (!explicitTheme && !parentTheme) setTheme(dark.matches ? 'dark' : 'light'); });

  const taskCards = $$('[data-task-card]');
  const tasks = $$('[data-task]');
  const taskCollection = $('.task-collection');
  const taskStatus = $('[data-task-status]');
  const refreshTasks = (announce = true) => {
    const count = tasks.filter((input) => input.checked).length;
    tasks.forEach((input) => { input.closest('[data-task-card]').dataset.complete = String(input.checked); });
    $('[data-task-progress]').value = count;
    $('[data-task-progress]').textContent = `${count} of ${tasks.length}`;
    $('[data-progress-copy]').textContent = `${count} of ${tasks.length} complete`;
    if (announce) taskStatus.textContent = count === tasks.length ? 'All four tasks complete. A little room for what comes next.' : `${count} of ${tasks.length} tasks complete. Your changes stay in this page.`;
  };
  tasks.forEach((input) => listen(input, 'change', () => refreshTasks()));
  $$('[data-view]').forEach((button) => listen(button, 'click', () => {
    const mode = button.dataset.view;
    if (taskCollection.dataset.viewMode === mode) return;
    cancelAnimations();
    const before = motionAllowed() ? taskCards.map((card) => card.getBoundingClientRect()) : [];
    taskCollection.dataset.viewMode = mode;
    $$('[data-view]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    const afterRects = before.length ? taskCards.map((card) => card.getBoundingClientRect()) : [];
    taskCards.forEach((card, i) => {
      if (!before[i]) return;
      const after = afterRects[i];
      if (!after.width || !after.height) return;
      const dx = before[i].left - after.left;
      const dy = before[i].top - after.top;
      const sx = before[i].width / after.width;
      const sy = before[i].height / after.height;
      if (Math.abs(dx) + Math.abs(dy) + Math.abs(1 - sx) + Math.abs(1 - sy) < .01) return;
      animate(card, [{ transformOrigin: 'top left', transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})` }, { transformOrigin: 'top left', transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' });
    });
    taskStatus.textContent = `${mode === 'grid' ? 'Grid' : 'List'} view. The same tasks and completion state are preserved.`;
  }));
  refreshTasks(false);

  const duration = 25 * 60;
  let remaining = duration;
  let timer = null;
  let deadline = 0;
  let hasStarted = false;
  const startButton = $('[data-focus-start]');
  const focusStatus = $('[data-focus-status]');
  const paintTimer = () => {
    const mins = Math.floor(remaining / 60);
    $('[data-focus-time]').textContent = `${String(mins).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`;
    $('[data-focus-time]').setAttribute('aria-label', `${mins} minutes and ${remaining % 60} seconds remaining`);
    $('[data-focus-ring]').style.strokeDashoffset = String(439.823 * (1 - remaining / duration));
    startButton.firstChild.textContent = timer !== null ? 'Pause session ' : remaining === 0 ? 'Start another ' : hasStarted ? 'Resume session ' : 'Start session ';
    startButton.querySelector('use')?.setAttribute('href', `../../assets/playground/phosphor-regular.svg#ph-${timer !== null ? 'pause' : 'play'}`);
  };
  const clearTimer = () => { if (timer !== null) win.clearInterval(timer); timer = null; };
  const tick = () => {
    remaining = Math.max(0, Math.ceil((deadline - win.Date.now()) / 1000));
    if (remaining === 0) { clearTimer(); focusStatus.textContent = 'Session complete. Take a moment before starting again.'; }
    paintTimer();
  };
  const pauseTimer = (message = 'Session paused. Continue when you are ready.') => {
    if (timer === null) return;
    tick();
    clearTimer();
    if (remaining > 0) focusStatus.textContent = message;
    paintTimer();
  };
  listen(startButton, 'click', () => {
    if (timer !== null) { pauseTimer(); return; }
    if (remaining === 0) remaining = duration;
    hasStarted = true;
    deadline = win.Date.now() + remaining * 1000;
    timer = win.setInterval(tick, 1000);
    focusStatus.textContent = 'Session running. One task, a little room to think.';
    paintTimer();
  });
  listen($('[data-focus-reset]'), 'click', () => {
    clearTimer(); remaining = duration; hasStarted = false; paintTimer();
    focusStatus.textContent = 'Reset to 25 minutes. Start when you are ready.';
  });
  listen(doc, 'visibilitychange', () => { if (doc.hidden) pauseTimer('Paused while this page is hidden. Resume when you return.'); });
  paintTimer();

  const note = $('[data-note]');
  const noteStatus = $('[data-note-status]');
  listen(note, 'input', () => { note.removeAttribute('aria-invalid'); noteStatus.textContent = 'Unsaved draft in this page.'; });
  listen($('[data-note-form]'), 'submit', (event) => {
    event.preventDefault();
    if (!note.value.trim()) {
      note.setAttribute('aria-invalid', 'true'); noteStatus.textContent = 'Write a note before saving.'; note.focus(); return;
    }
    note.removeAttribute('aria-invalid');
    noteStatus.textContent = 'Saved in this page. No message was sent.';
  });

  $$('input[name="billing"]').forEach((radio) => listen(radio, 'change', () => {
    if (!radio.checked) return;
    const yearly = radio.value === 'yearly';
    $('[data-team-price]').textContent = yearly ? '$144' : '$12';
    $('[data-team-period]').textContent = yearly ? '/ member / year' : '/ member / month';
    $('[data-starter-period]').textContent = yearly ? '/ year' : '/ month';
    $('[data-team-billing]').textContent = yearly ? '$144 billed yearly per member. Equivalent to $12 per month.' : '$12 billed monthly per member.';
    $('[data-billing-status]').textContent = yearly ? 'Yearly billing. Starter is free. Team is 144 US dollars per member per year. No annual discount.' : 'Monthly billing. Starter is free. Team is 12 US dollars per member per month.';
  }));

  const dialog = $('#signup-dialog');
  const form = $('[data-signup-form]');
  const success = $('[data-signup-success]');
  const email = $('#signup-email');
  const workspace = $('#signup-workspace');
  const formError = $('[data-signup-error]');
  let opener = null;
  let viewportFrame = 0;
  const viewport = win.visualViewport;
  const updateViewport = () => {
    viewportFrame = 0;
    // Pinch zoom remains under browser control. Resize only for the unzoomed keyboard viewport.
    if (viewport && Math.abs(viewport.scale - 1) > .01) return;
    root.style.setProperty('--dialog-vh', `${viewport?.height || win.innerHeight}px`);
    root.style.setProperty('--dialog-vtop', `${viewport?.offsetTop || 0}px`);
  };
  const queueViewport = () => { if (!viewportFrame) viewportFrame = win.requestAnimationFrame(updateViewport); };
  listen(viewport, 'resize', queueViewport); listen(viewport, 'scroll', queueViewport); listen(win, 'resize', queueViewport);
  updateViewport();
  const clearField = (input) => { input.removeAttribute('aria-invalid'); doc.getElementById(`${input.id}-error`).textContent = ''; };
  [email, workspace].forEach((input) => listen(input, 'input', () => { clearField(input); formError.textContent = ''; }));
  const showForm = () => {
    form.hidden = false; success.hidden = true; dialog.setAttribute('aria-labelledby', 'signup-title');
  };
  const openDialog = (trigger) => {
    opener = trigger;
    $('[data-selected-plan]').textContent = `${trigger.dataset.signup || 'Starter'} / local demo`;
    if (!dialog.open) dialog.showModal();
    updateViewport();
    (success.hidden ? email : $('#signup-success-title')).focus({ preventScroll: true });
    animate($('.dialog-content'), [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.22,1,.36,1)' });
  };
  $$('[data-signup]').forEach((button) => listen(button, 'click', () => openDialog(button)));
  $$('[data-dialog-close]').forEach((button) => listen(button, 'click', () => dialog.close()));
  listen(dialog, 'click', (event) => { if (event.target === dialog) dialog.close(); });
  listen(dialog, 'close', () => { cancelAnimations(); if (opener?.isConnected) opener.focus({ preventScroll: true }); });
  listen($('[data-edit-signup]'), 'click', () => { showForm(); email.focus({ preventScroll: true }); });
  listen(form, 'submit', (event) => {
    event.preventDefault();
    clearField(email); clearField(workspace); formError.textContent = '';
    email.value = email.value.trim();
    workspace.value = workspace.value.trim();
    const invalid = [];
    const fail = (input, message) => { input.setAttribute('aria-invalid', 'true'); doc.getElementById(`${input.id}-error`).textContent = message; invalid.push(input); };
    if (!email.value) fail(email, 'Enter your email address.');
    else if (!email.validity.valid) fail(email, 'Use an email address such as you@example.com.');
    if (workspace.value.length < 2) fail(workspace, 'Use at least two characters for the workspace name.');
    else if (workspace.value.length > 40) fail(workspace, 'Keep the workspace name to 40 characters or fewer.');
    if (invalid.length) { formError.textContent = 'Check the marked fields. Nothing has been sent.'; invalid[0].focus(); return; }
    $('[data-workspace-created]').textContent = workspace.value;
    form.hidden = true; success.hidden = false; dialog.setAttribute('aria-labelledby', 'signup-success-title');
    $('#signup-success-title').focus({ preventScroll: true });
    dialog.scrollTop = 0;
  });

  listen(win, 'message', (event) => {
    if (event.source !== win.parent || event.origin !== win.location.origin || event.data?.type !== 'fieldwork-settings') return;
    if (['light', 'dark'].includes(event.data.theme)) { parentTheme = true; setTheme(event.data.theme); }
    root.dataset.motion = event.data.motion === 'reduce' ? 'reduce' : 'system';
    if (!motionAllowed()) cancelAnimations();
    if (event.data.paused === true) pauseTimer('Paused while this design is hidden. Resume when you return.');
  });
  const destroy = () => {
    if (destroyed) return;
    destroyed = true;
    clearTimer(); cancelAnimations();
    if (viewportFrame) win.cancelAnimationFrame(viewportFrame);
    cleanups.splice(0).forEach((cleanup) => cleanup());
  };
  // A bfcache visit retains listeners and state; ordinary navigation releases everything.
  listen(win, 'pagehide', (event) => { pauseTimer('Session paused while you were away.'); if (!event.persisted) destroy(); });
  return { destroy };
}
