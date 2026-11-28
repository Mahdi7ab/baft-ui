import assert from 'node:assert/strict';
import test from 'node:test';
import {gridPage, selectPage, type GridPageOptions} from '../angular/data-grid/grid-page';
import {defaultQuery} from '../grid/core';

const rows = [{id:1, parent:null, text:'root'}, {id:2, parent:1, text:'match'}, {id:3, parent:null, text:'other'}];
const options: GridPageOptions<typeof rows[number]> = {
  rows, columns:[{field:'text'}], rowKey:r=>r.id, query:defaultQuery(1),
  server:false, paginated:true, expandedKeys:new Set([1]),
};
test('Angular server pages retain incoming order and are never filtered or sliced again', () => {
  const query = {...defaultQuery(1), page:5, filters:{text:'absent'}};
  const server = gridPage({...options, rows:[rows[2]], query, server:true, totalRows:10});
  assert.deepEqual(server.items.map(i=>i.key),[3]); assert.equal(server.index,5); assert.equal(server.total,10);
  const client = gridPage({...options, query});
  assert.deepEqual(client.items,[]); assert.equal(client.index,0); assert.equal(client.total,0);
});
test('Angular pages trees by root, keeps filter ancestry, and exposes actual matches separately', () => {
  const tree = {parentKey:(r:typeof rows[number])=>r.parent};
  assert.deepEqual(gridPage({...options,tree}).items.map(i=>i.key),[1,2]);
  assert.deepEqual(gridPage({...options,tree,query:{...options.query,page:1}}).items.map(i=>i.key),[3]);
  const p = gridPage({...options,tree,expandedKeys:new Set(),query:{...options.query,filters:{text:'match'}}});
  assert.deepEqual(p.items.map(i=>i.depth),[0,1]); assert.deepEqual(p.matching,[rows[1]]);
});
test('Angular bulk toggles preserve selected or excluded keys from other pages', () => {
  assert.deepEqual(selectPage({all:false,keys:['1']},[1,2],true),{all:false,keys:['1',1,2]});
  assert.deepEqual(selectPage({all:true,keys:[2,'other']},[2,3],true),{all:true,keys:['other']});
  assert.deepEqual(selectPage({all:true,keys:[]},[2,3],false),{all:true,keys:[2,3]});
});
