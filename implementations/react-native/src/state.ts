// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
export type ThemeChoice = 'system' | 'light' | 'dark';
export const tasks = [
  { id: 'layout', title: 'Give content room', detail: 'Layout foundations', minutes: 12 },
  { id: 'motion', title: 'Move with meaning', detail: 'Interaction design', minutes: 8 },
  { id: 'type', title: 'Find the right rhythm', detail: 'Type and hierarchy', minutes: 10 },
  { id: 'access', title: 'Make room for everyone', detail: 'Inclusive interfaces', minutes: 15 },
] as const;
export const workspaces = [
  { id: 'studio', name: 'Studio North', detail: 'Design team · 12 members', initials: 'SN', available: true },
  { id: 'research', name: 'Research room', detail: 'Product discovery · 6 members', initials: 'RR', available: true },
  { id: 'personal', name: 'Personal space', detail: 'Private · Just you', initials: 'PS', available: true },
  { id: 'archive', name: 'Archive', detail: 'Unavailable · Read-only workspace', initials: 'AR', available: false },
] as const;
export function toggleTask(ids: readonly string[], id: string): string[] {
  return ids.includes(id) ? ids.filter(value => value !== id) : [...ids, id];
}
export function validateDraft(value: string): string | null {
  return value.trim().length < 8 ? 'Write at least 8 characters before saving.' : null;
}
