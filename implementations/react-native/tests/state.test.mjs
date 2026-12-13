import test from 'node:test';
import assert from 'node:assert/strict';
import { toggleTask, validateDraft, workspaces } from '../src/state.ts';
test('selection follows stable IDs and keeps the original state immutable', () => {
  const original = ['layout'];const next = toggleTask(original, 'type');
  assert.deepEqual(next, ['layout', 'type']);assert.deepEqual(original, ['layout']);assert.deepEqual(toggleTask(next, 'layout'), ['type']);
});
test('local draft validation rejects whitespace and short notes', () => {
  assert.ok(validateDraft('        '));assert.ok(validateDraft('short'));assert.equal(validateDraft('  A thoughtful note.  '), null);
});
test('unavailable workspace remains identifiable without becoming the default', () => {
  assert.equal(workspaces.find(item => item.id === 'archive').available, false);assert.equal(workspaces[0].available, true);
});
