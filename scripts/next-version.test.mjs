import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bump } from './next-version.mjs';

test('first release uses package.json version', () => {
  assert.equal(bump('', ['feat: anything'], '4.0.0'), 'v4.0.0');
});

test('fix and chore bump the patch version', () => {
  assert.equal(bump('v4.0.0', ['fix: broken link', 'chore: deps'], '4.0.0'), 'v4.0.1');
});

test('feat bumps the minor version and resets patch', () => {
  assert.equal(bump('v4.2.3', ['fix: x', 'feat(projects): add new project'], '4.0.0'), 'v4.3.0');
});

test('breaking change bumps the major version', () => {
  assert.equal(bump('v4.2.3', ['feat!: new layout'], '4.0.0'), 'v5.0.0');
  assert.equal(bump('v4.2.3', ['refactor: x\n\nBREAKING CHANGE: routes moved'], '4.0.0'), 'v5.0.0');
});

test('merge commits with conventional bodies still count', () => {
  assert.equal(bump('v1.0.0', ['Merge pull request #7 from x/y\n\nfeat: add contact form'], '1.0.0'), 'v1.1.0');
});
