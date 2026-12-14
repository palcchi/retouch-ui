const $ = (selector) => document.querySelector(selector);
const statuses = ['To do', 'In progress', 'Done'];
const storageKey = 'fieldwork.workspace.v1';
const starter = {
  selected: 'launch',
  projects: [{
    id: 'launch', name: 'Launch workspace', notes: 'Review the first session before publishing the product update.',
    tasks: [
      { id: 'brief', name: 'Write launch brief', owner: 'Maya', due: '', status: 'Done', description: 'Summarize the release scope.' },
      { id: 'onboarding', name: 'Refine onboarding', owner: 'Jonah', due: '', status: 'In progress', description: 'Review the first-run flow on a phone.' },
      { id: 'handoff', name: 'Prepare handoff notes', owner: 'Sam', due: '', status: 'To do', description: 'Capture unresolved decisions.' }
    ]
  }]
};
const isTask = (task) => task && ['id', 'name', 'owner', 'due', 'description'].every(key => typeof task[key] === 'string') && statuses.includes(task.status);
const isProject = (project) => project && ['id', 'name', 'notes'].every(key => typeof project[key] === 'string') && Array.isArray(project.tasks) && project.tasks.every(isTask);
function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved?.projects?.length && Array.isArray(saved.projects) && saved.projects.every(isProject)) return saved;
  } catch {}
  return starter;
}
const data = restore();
let project = data.projects.find(item => item.id === data.selected) || data.projects[0];
let editing = null;
let removed = null;
let opener = null;
const drafts = new Map();
const editor = $('#editor');
const name = $('#name');
const notes = $('#notes');
const statusMessage = $('#status');
const labelOf = (task) => task.owner || 'Unassigned';
const id = () => crypto.randomUUID();
function announce(text) { statusMessage.textContent = text; }
function save(text) {
  data.selected = project.id;
  try {
    localStorage.setItem(storageKey, JSON.stringify(data));
    announce(text);
  } catch {
    announce(text + ' Browser storage is unavailable. This change lasts for the current visit.');
  }
}
function el(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}
function renderProjects() {
  const buttons = data.projects.map(item => {
    const button = el('button', '', item.name);
    button.type = 'button';
    button.dataset.project = item.id;
    if (item === project) button.setAttribute('aria-current', 'true');
    return button;
  });
  $('#project-list').replaceChildren(...buttons);
  $('#project-name').textContent = project.name;
  $('#project-summary').textContent = 'Track progress, assignments, and project decisions.';
  notes.value = drafts.get(project.id) ?? project.notes;
}
function renderTasks() {
  $('#total').textContent = project.tasks.length;
  $('#in-progress').textContent = project.tasks.filter(task => task.status === 'In progress').length;
  $('#completed').textContent = project.tasks.filter(task => task.status === 'Done').length;
  const query = $('#search').value.trim().toLowerCase();
  const filter = $('#filter').value;
  const visible = project.tasks.filter(task => (!filter || task.status === filter) &&
    [task.name, labelOf(task), task.description].some(value => value.toLowerCase().includes(query)));
  const count = visible.length === project.tasks.length
    ? visible.length + (visible.length === 1 ? ' task' : ' tasks')
    : visible.length + ' of ' + project.tasks.length + ' tasks';
  if ($('#task-count').textContent !== count) $('#task-count').textContent = count;
  $('#tasks').replaceChildren(...visible.map(task => {
    const row = el('li', 'task');
    const title = el('div');
    const label = el('label', 'task-name');
    const check = el('input');
    check.type = 'checkbox';
    check.checked = task.status === 'Done';
    check.dataset.complete = task.id;
    check.setAttribute('aria-label', 'Complete ' + task.name);
    label.append(check, el('span', '', task.name));
    const details = [task.status, labelOf(task), task.due && 'Due ' + task.due, task.description].filter(Boolean).join(' · ');
    title.append(label, el('p', 'task-meta', details));
    const edit = el('button', 'button', 'Edit');
    edit.type = 'button';
    edit.dataset.edit = task.id;
    edit.setAttribute('aria-label', 'Edit ' + task.name);
    row.append(title, edit);
    return row;
  }));
  $('#empty-state').hidden = visible.length > 0;
  $('#clear-filters').hidden = !(query || filter);
  $('#empty').textContent = project.tasks.length ? 'No tasks match these filters.' : 'No tasks yet. Add a task to start planning.';
}
function render() { renderProjects(); renderTasks(); }
function openEditor(type, task = null) {
  editing = { type, task };
  opener = document.activeElement;
  $('#editor-title').textContent = { 'new-project': 'Add project', rename: 'Rename project', task: task ? 'Edit task' : 'Add task' }[type];
  $('#task-fields').hidden = type !== 'task';
  $('#delete-task').hidden = !task;
  name.value = task?.name ?? (type === 'rename' ? project.name : '');
  name.setCustomValidity('');
  $('#owner').value = task?.owner ?? '';
  $('#due').value = task?.due ?? '';
  $('#description').value = task?.description ?? '';
  $('#task-status').value = task?.status ?? statuses[0];
  editor.showModal();
  name.focus();
}
function clearFilters() {
  $('#search').value = '';
  $('#filter').value = '';
}
$('#new-project').addEventListener('click', () => openEditor('new-project'));
$('#rename-project').addEventListener('click', () => openEditor('rename'));
$('#new-task').addEventListener('click', () => openEditor('task'));
$('#cancel-editor').addEventListener('click', () => editor.close());
editor.addEventListener('close', () => {
  editing = null;
  (opener?.isConnected ? opener : $('#new-task')).focus({preventScroll:true});
});
name.addEventListener('input', () => name.setCustomValidity(''));
$('#editor-form').addEventListener('submit', event => {
  event.preventDefault();
  const value = name.value.trim();
  if (!value) {
    name.setCustomValidity('Enter a name.');
    name.reportValidity();
    return;
  }
  const {type, task} = editing;
  if (type === 'new-project') {
    project = {id: id(), name: value, notes: '', tasks: []};
    data.projects.push(project);
    clearFilters();
    save('Project added.');
  } else if (type === 'rename') {
    project.name = value;
    save('Project renamed.');
  } else {
    const fields = { name: value, owner: $('#owner').value.trim(), due: $('#due').value, status: $('#task-status').value, description: $('#description').value.trim() };
    if (task) Object.assign(task, fields);
    else {
      project.tasks.push({id: id(), ...fields});
      clearFilters();
    }
    save(task ? 'Task updated.' : 'Task added.');
  }
  render();
  if (task) opener = $('#tasks').querySelector('[data-edit="' + CSS.escape(task.id) + '"]') || $('#filter');
  editor.close();
});
$('#delete-task').addEventListener('click', () => {
  const task = editing?.task;
  if (!task) return;
  const index = project.tasks.indexOf(task);
  removed = {project, task, index};
  project.tasks.splice(index, 1);
  $('#undo').hidden = false;
  save('Task deleted.');
  renderTasks();
  editor.close();
});
$('#undo').addEventListener('click', () => {
  if (!removed) return;
  removed.project.tasks.splice(removed.index, 0, removed.task);
  removed = null;
  $('#undo').hidden = true;
  save('Task restored.');
  renderTasks();
  $('#new-task').focus({preventScroll:true});
});
$('#project-list').addEventListener('click', event => {
  const button = event.target.closest('[data-project]');
  if (!button) return;
  project = data.projects.find(item => item.id === button.dataset.project);
  clearFilters();
  render();
  $('#project-name').focus();
  save(project.name + ' selected.');
});
$('#tasks').addEventListener('click', event => {
  const button = event.target.closest('[data-edit]');
  if (button) openEditor('task', project.tasks.find(task => task.id === button.dataset.edit));
});
$('#tasks').addEventListener('change', event => {
  const check = event.target;
  if (!check.dataset.complete) return;
  const task = project.tasks.find(item => item.id === check.dataset.complete);
  task.status = check.checked ? 'Done' : 'To do';
  save(check.checked ? 'Task completed.' : 'Task reopened.');
  renderTasks();
  ($('#tasks').querySelector('[data-complete="' + CSS.escape(task.id) + '"]') || $('#filter')).focus({preventScroll:true});
});
$('#search').addEventListener('input', renderTasks);
$('#filter').addEventListener('change', renderTasks);
$('#clear-filters').addEventListener('click', () => {
  clearFilters();
  renderTasks();
  $('#search').focus();
});
notes.addEventListener('input', () => { drafts.set(project.id, notes.value); announce('Unsaved notes.'); });
$('#notes-form').addEventListener('submit', event => {
  event.preventDefault();
  project.notes = notes.value;
  drafts.delete(project.id);
  save('Notes saved.');
});
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $('#theme').textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
}
applyTheme(document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
$('#theme').addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  try { localStorage.setItem('fieldwork.appearance', theme); } catch {}
});
render();
