import test from 'node:test';
import assert from 'node:assert/strict';
import { defaultQuery, isSelected, nextSort, queryRows, toRrgRequest, toggleKey } from '../grid/core';

const rows = Object.freeze([{id: 12, name: 'كيان'}, {id: 2, name: 'کیان'}, {id: 3, name: 'Ali'}]);
const columns = [{field: 'id'}, {field: 'label', value: (row: typeof rows[number]) => row.name}];

test('queryRows returns all matches across pages, with normalized AND filters and stable sort', () => {
  const query = {...nextSort(defaultQuery(1), 'id'), page: 7, filters: {label: ' کیان ', id: '٢'}};
  assert.deepEqual(queryRows(rows, columns, query), [rows[1], rows[0]]);
  assert.deepEqual(queryRows(rows, columns, {...query, sort: {field:'label', direction:'asc'}}), rows.slice(0, 2));
  assert.deepEqual(rows.map(r => r.id), [12, 2, 3]);
});

test('immutable sort cycle resets page; RRG preserves page coordinates and nonempty filters', () => {
  const start = {...defaultQuery(4), page: 3, filters: {name: ' a ', ignored: ''}};
  const asc = nextSort(start, 'name'), desc = nextSort(asc, 'name');
  assert.equal(asc.page, 0);
  assert.equal(start.page, 3);
  assert.deepEqual(toRrgRequest({...desc, page: 2}), {p:2, t:4, se:[{field:'name', value:'a'}], so:[{sortBy:'name', sortDirection:'desc'}]});
  assert.equal(nextSort(desc, 'name').sort, null);
  assert.deepEqual(nextSort(desc, 'id').sort, {field:'id', direction:'asc'});
  assert.deepEqual(toRrgRequest(defaultQuery()).so, []);
  assert.throws(() => defaultQuery(0), RangeError);
});

test('inclusion and exclusion selections toggle without mutation or coercing keys', () => {
  for (const all of [true,false]) {
    const start = {all, keys: Object.freeze([1])};
    assert.equal(isSelected(start, 1), !all);
    assert.equal(isSelected(start, '1'), all);
    const added = toggleKey(start, '1');
    assert.equal(isSelected(added, '1'), !all);
    assert.deepEqual(toggleKey(added, '1'), start);
  }
});
