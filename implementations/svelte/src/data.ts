export const exampleIds = ['theme-system', 'study-layout', 'custom-select', 'study-morph'] as const;
export type ExampleId = typeof exampleIds[number];
export type ThemeChoice = 'light' | 'dark' | 'system';
export const examples: Record<ExampleId, { title: string; category: string; description: string }> = {
  'theme-system': { title: 'Make yourself at home.', category: 'Foundation / Appearance', description: 'A thoughtful theme follows your preference, with balanced surfaces and a clear way back to the system setting.' },
  'study-layout': { title: 'A different perspective.', category: 'Layout / State & motion', description: 'Change the arrangement, keep your progress. These are the same tasks in both views.' },
  'custom-select': { title: 'The right person, picked.', category: 'Component / Selection', description: 'Explore without committing. A considered dropdown makes every choice understandable.' },
  'study-morph': { title: 'A small start. More room.', category: 'Interaction / Morphing', description: 'One surface grows with the task. Close it whenever you need to; your draft stays here.' }
};
export const initialTasks = [
  { id: 'type', title: 'Refine the type scale', team: 'Design system', label: 'Type', color: 'violet', done: false },
  { id: 'flow', title: 'Connect the onboarding', team: 'Product design', label: 'Flow', color: 'mint', done: true },
  { id: 'review', title: 'Review the empty states', team: 'Experience', label: 'Care', color: 'peach', done: false },
  { id: 'ship', title: 'Polish the final details', team: 'Release notes', label: 'Ship', color: 'blue', done: false }
];
export const people = [
  { id: 'mira', name: 'Mira Ross', role: 'Design lead', initials: 'MR', color: 'violet', disabled: false },
  { id: 'theo', name: 'Theo Park', role: 'Product designer', initials: 'TP', color: 'mint', disabled: false },
  { id: 'eli', name: 'Eli Stone', role: 'Away this week', initials: 'ES', color: 'peach', disabled: true },
  { id: 'aya', name: 'Aya Chen', role: 'Design engineer', initials: 'AC', color: 'blue', disabled: false }
];
