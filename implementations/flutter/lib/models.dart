// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
class StudyTask {
  const StudyTask(this.id, this.title, this.detail, this.minutes);
  final String id, title, detail;
  final int minutes;
}
const tasks = [
  StudyTask('layout', 'Give content room', 'Layout foundations', 12),
  StudyTask('motion', 'Move with meaning', 'Interaction design', 8),
  StudyTask('type', 'Find the right rhythm', 'Type and hierarchy', 10),
  StudyTask('access', 'Make room for everyone', 'Inclusive interfaces', 15),
];
class WorkspaceChoice {
  const WorkspaceChoice(this.id, this.name, this.detail, this.initials, this.available);
  final String id, name, detail, initials;
  final bool available;
}
const workspaces = [
  WorkspaceChoice('studio', 'Studio North', 'Design team · 12 members', 'SN', true),
  WorkspaceChoice('research', 'Research room', 'Product discovery · 6 members', 'RR', true),
  WorkspaceChoice('personal', 'Personal space', 'Private · Just you', 'PS', true),
  WorkspaceChoice('archive', 'Archive', 'Unavailable · Read-only workspace', 'AR', false),
];
Set<String> toggleTask(Set<String> selected, String id) {
  final next = {...selected};
  if (next.contains(id)) { next.remove(id); } else { next.add(id); }
  return next;
}
String? validateDraft(String? draft) => (draft ?? '').trim().runes.length < 8
    ? 'Write at least 8 characters before saving.' : null;
