import test from 'node:test';
import assert from 'node:assert/strict';
import { clampGridWidth, resolveGridColumns, setGridColumnVisible, type GridColumnPreferences } from '../grid/columns';

test('partial saved order survives schema changes; pin groups use logical offsets and exact tracks', () => {
  const cols = ['a', 'b', 'c', 'd', 'e', 'f'].map(field => ({field, header: field, width: 40}));
  const prefs: GridColumnPreferences = {order: ['gone', 'f', 'd', 'b', 'f'], pinned: {a:'end', f:'end', d:'start', c:'start'}, widths: {a:50,d:70}, hidden:['e']};
  const result = resolveGridColumns(cols, prefs);
  assert.deepEqual(result.map(c => [c.header, c.pinnedOffset, c.track]), [
    ['d',0,'70px'], ['c',70,'40px'], ['b',undefined,'minmax(40px, auto)'], ['f',50,'40px'], ['a',0,'50px'],
  ]);
  assert.deepEqual(cols.map(c => c.field), ['a','b','c','d','e','f']);
});

test('all-hidden persisted state recovers one column and never allows hiding the last', () => {
  const cols = [{field:'a', hidden:true}, {field:'b', hidden:true}];
  const prefs = {order:['b']};
  const fields = (p: GridColumnPreferences) => resolveGridColumns(cols, p).map(c => c.field);
  assert.deepEqual(fields(prefs), ['b']);
  assert.equal(setGridColumnVisible(cols,prefs,'b',false), prefs);
  assert.equal(setGridColumnVisible(cols,prefs,'gone',true), prefs);
  const both = setGridColumnVisible(cols,prefs,'a',true);
  assert.deepEqual(fields(both), ['b','a']);
  assert.deepEqual(fields(setGridColumnVisible(cols,both,'b',false)), ['a']);
  assert.deepEqual(resolveGridColumns([],prefs), []);
});

test('invalid widths fall back; resized and pinned widths stay within bounds', () => {
  assert.equal(clampGridWidth(-100),1);
  assert.equal(clampGridWidth(200,{minWidth:50,maxWidth:10}),50);
  const cols = [{field:'a', width:80}, {field:'b', pinned:'end' as const, maxWidth:90}, {field:'c', minWidth:60}, {field:'toString'}];
  const result = resolveGridColumns(cols, {widths:{a:Infinity,c:-5},pinned:{}});
  assert.deepEqual(result.map(c => [c.field,c.track]), [['a','80px'],['c','60px'],['toString','minmax(min(12rem, 100%), 1fr)'],['b','90px']]);
  assert.equal(resolveGridColumns(cols,{pinned:{b:null},widths:{b:NaN}}).find(c => c.field === 'b')?.width, undefined);
  assert.equal(resolveGridColumns([{field:'a',maxWidth:90}],{widths:{a:200}})[0].track,'90px');
});

test('automatic tracks bound long content, respect column limits and fill available space', () => {
  assert.deepEqual(resolveGridColumns([{field:'a'}, {field:'b'}, {field:'c'}]).map(c => c.track),
    ['fit-content(20rem)', 'fit-content(20rem)', 'minmax(min(12rem, 100%), 1fr)']);
  assert.deepEqual(resolveGridColumns([{field:'a',maxWidth:100}, {field:'b',minWidth:80,maxWidth:120}, {field:'c',minWidth:90}]).map(c => c.track),
    ['fit-content(100px)', 'minmax(80px, 120px)', 'minmax(90px, 1fr)']);
  assert.equal(resolveGridColumns([{field:'a',width:80,maxWidth:100}])[0].track, 'minmax(80px, 100px)');
});
