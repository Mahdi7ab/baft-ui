import assert from 'node:assert/strict';
import test from 'node:test';
import inventory from '../docs/design-tokens.json';
import {tokenFamilies, tokenFamily} from '../examples/token-families';

test('families have stable order, unique IDs and distinct Persian labels', () => {
  assert.deepEqual(tokenFamilies.map(({id}) => id), ['color', 'typography', 'spacing', 'size', 'radius', 'shadow', 'motion', 'focus', 'other']);
  assert.equal(new Set(tokenFamilies.map(({label}) => label)).size, tokenFamilies.length);
  for (const {label} of tokenFamilies) assert.match(label, /\p{Script=Arabic}/u);
});

test('every distinct inventory token belongs to exactly one named family across all scopes', () => {
  const names = new Set(inventory.scopes.flatMap(scope => Object.keys(scope.tokens)));
  const classified = tokenFamilies.filter(({id}) => id !== 'other').flatMap(({id}) => {
    const group = [...names].filter(name => tokenFamily(name) === id);
    assert.ok(group.length, `No inventory tokens in ${id}`);
    return group;
  });
  assert.deepEqual(classified.sort(), [...names].sort());
});

test('semantic colors, metrics and unknown namespaces are distinguished by full CSS name', () => {
  for (const [family, names] of Object.entries({
    color: ['--ui-control-border', '--ui-on-primary', '--ui-danger-surface', '--ui-text-subtle'],
    typography: ['--ui-font-fa', '--ui-line-normal'],
    spacing: ['--ui-space-2'],
    size: ['--ui-control-touch', '--ui-table-header'],
    radius: ['--ui-radius-md'],
    shadow: ['--ui-shadow-sm'],
    motion: ['--ui-motion-duration-control'],
    focus: ['--ui-focus-width', '--ui-focus-offset'],
    other: ['', '--ui-focus', '--ui-focus-width-extra', '--ui-unknown', '--ui-texture', '--host-space-2', 'space-2', '--UI-space-2'],
  })) for (const name of names) assert.equal(tokenFamily(name), family, name);
});
