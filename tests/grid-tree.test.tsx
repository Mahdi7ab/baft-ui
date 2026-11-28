import assert from 'node:assert/strict';
import test from 'node:test';
import {buildTreePage, LazyChildren, type TreeOptions} from '../grid/tree';
import {viewportWindow} from '../grid/virtual';

type Row = {id: number; parent?: number; rank?: number};
const opts: TreeOptions<Row> = {rowKey: r => r.id, parentKey: r => r.parent};

test('out-of-order forest: roots for orphans, self-links and first cycle member; first duplicate wins', () => {
  const rows = [{id: 1, parent: 3}, {id: 2, parent: 3}, {id: 3, parent: 2}, {id: 0, parent: 9},
    {id: 4, parent: 4}, {id: 1, parent: 0}, {id: 5, parent: 0}];
  const page = buildTreePage(rows, {...opts, expandedKeys: new Set(rows.map(r => r.id))});
  assert.equal(page.rootCount, 3);
  assert.deepEqual(page.rows.map(r => [r.key, r.parentKey, r.depth]), [[2,null,0],[3,2,1],[1,3,2],[0,null,0],[5,0,1],[4,null,0]]);
});

test('filter retains and reveals only matching paths; stable sibling sort precedes root paging', () => {
  const rows = [{id: 1, rank: 2}, {id: 2, rank: 1}, {id: 3, parent: 1}, {id: 4, parent: 3, rank: 2},
    {id: 5, parent: 1}, {id: 6, parent: 3, rank: 1}, {id: 7, parent: 3, rank: 1}, {id: 8}];
  const expandedKeys = new Set<number>();
  const page = buildTreePage(rows, {...opts, expandedKeys, filter: r => [2,4,6,7].includes(r.id),
    compare: (a,b) => (a.rank ?? 0) - (b.rank ?? 0), pageSize: 1, pageIndex: 99});
  assert.deepEqual([page.rootCount,page.pageIndex], [2,1]);
  assert.deepEqual(page.rows.map(r => r.key), [1,3,6,7,4]);
  assert.equal(expandedKeys.size, 0);
  assert.deepEqual(buildTreePage(rows, {...opts, filter: () => false, pageIndex: 8}), {rows: [], rootCount: 0, pageIndex: 0});
  assert.deepEqual(buildTreePage(rows, {...opts, expandedKeys}).rows.map(r => r.key), [1,2,8]);
});

test('deep reversed chain supports iterative repair, filtering and flattening', () => {
  const rows = Array.from({length: 20000}, (_, i) => ({id: 20000-i, parent: 19999-i}));
  const result = buildTreePage(rows, {...opts, filter: r => r.id === 20000});
  assert.equal(result.rows.at(-1)?.depth, 19999);
});

test('lazy state suppresses duplicates, ignores invalidated or reset requests, and caches empty loads', async () => {
  const lazy = new LazyChildren<number>();
  let finish!: (v: number[]) => void;
  let fail!: (err: Error) => void;
  const stale = lazy.request(1, () => new Promise<number[]>(resolve => {finish = resolve;}));
  assert.equal(lazy.state(1).status, 'loading');
  assert.equal(await lazy.request(1, () => {throw Error('duplicate');}), false);
  lazy.invalidate(1);
  const fresh = lazy.request(1, async () => [3]);
  finish([2]);
  assert.equal(await stale, false);
  assert.equal(await fresh, true);
  assert.deepEqual(lazy.loadedRows(), [3]);
  await lazy.request(2, async () => []);
  assert.equal(await lazy.request(2, async () => [4]), false);
  const pending = lazy.request(3, () => new Promise<number[]>((_,reject) => {fail = reject;}));
  lazy.reset(); fail(Error('late'));
  assert.equal(await pending, false);
  assert.deepEqual(lazy.state(3), {status:'idle'});
  assert.deepEqual(lazy.loadedRows(), []);
  const error = Error('offline');
  assert.equal(await lazy.request(1, () => {throw error;}), true);
  assert.deepEqual(lazy.state(1), {status:'error', error});
  assert.equal(await lazy.request(1, async () => [5]), true);
  assert.deepEqual(lazy.loadedRows(), [5]);
});

test('fixed viewport accounts for fractional scroll, clamps after shrink, and falls back for details', () => {
  const options = {rowHeight: 20, viewportHeight: 40, scrollTop: 81, overscan: 1};
  assert.deepEqual(viewportWindow(100,options), {start:3,end:8,before:60,after:1840,virtualized:true});
  assert.deepEqual(viewportWindow(4,{...options, overscan:0}), {start:2,end:4,before:40,after:0,virtualized:true});
  for (const o of [undefined, {...options, variableHeight:true}, {...options, rowHeight:NaN}, {...options, viewportHeight:0}]) {
    assert.deepEqual(viewportWindow(100,o), {start:0,end:100,before:0,after:0,virtualized:false});
  }
});
