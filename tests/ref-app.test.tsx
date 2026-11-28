import test from 'node:test';
import assert from 'node:assert/strict';
import {groups,pages,pageFromHash} from '../examples/routes';

test('menu destinations resolve to distinct, named screens even on a static host', () => {
  const links = groups.flatMap(group => group.links);
  assert.deepEqual(links.map(link => pages[pageFromHash(link.href)]), links.map(link => link.label));
  assert.equal(new Set(links.map(link=>link.href)).size, Object.keys(pages).length);
  for (const fragment of ['', '#/constructor', '#/missing']) assert.equal(pageFromHash(fragment), 'overview');
});
