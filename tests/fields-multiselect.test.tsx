import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {BaftMultiSelect} from '../react/fields';
import {groupOptions, setSelected} from '../shared/fields/options';
const options = [{key:1,label:'One',group:'A'}, {key:'1',label:'Two',group:'A',disabled:true}, {key:0,label:'Zero'}];
test('search and bulk edits preserve hidden, disabled and typed keys', () => {
  const [group] = groupOptions(options, ' a ');
  assert.equal(group.name, 'A'); assert.equal(group.items.length, 2);
  assert.deepEqual(setSelected([0], group.items, true), [0,1]);
  assert.deepEqual(setSelected([0,'1',1], group.items, false), [0,'1']);
  assert.deepEqual(groupOptions(options,'missing'), []);
});
test('selection is labelled, grouped and submitted independently of search', () => {
  const html = renderToStaticMarkup(<BaftMultiSelect name="items" options={options} label="Items" value={[0,1]} onChange={()=>{}} />);
  assert.match(html, /<legend>Items/); assert.match(html, /<legend>A/);
  assert.equal(html.match(/type="hidden"/g)?.length,2);
});
