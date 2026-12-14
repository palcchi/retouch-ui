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
  { id: 'mira', name: 'Mira Ross', role: 'Product designer', initials: 'MR', color: '#dbe8e4', disabled: false },
  { id: 'theo', name: 'Theo Park', role: 'Design engineer', initials: 'TP', color: '#e2e3f2', disabled: false },
  { id: 'aya', name: 'Aya Chen', role: 'Content designer', initials: 'AC', color: '#f1e2d5', disabled: false },
  { id: 'eli', name: 'Eli Reed', role: 'On leave · unavailable', initials: 'ER', color: '#e4e4e7', disabled: true },
  { id: 'jules', name: 'Jules Ford', role: 'Research lead', initials: 'JF', color: '#e4e9d4', disabled: false }
];
