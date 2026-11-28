import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {BaftEntityPicker} from '../react/fields';
import {lookupChoices,optionId} from '../shared/fields/lookup';
const options = [{key:0,label:'Alpha',record:{id:42}},{key:'0',label:'Beta',record:{id:43}}];
test('filtering preserves the selected entity without treating it as a match', () => {
  const {matches,choices}=lookupChoices(options,0,'bet');
  assert.deepEqual(matches,[options[1]]); assert.equal(choices[0],options[0]);
  assert.equal(new Set([null,0,'0',''].map(optionId)).size,4);
});
test('entity picker submits the plain key, displays its label and offers an optional host browser', () => {
  const html=renderToStaticMarkup(<BaftEntityPicker options={options} label="Customer" name="customer" value={0} onChange={()=>{}} onBrowse={()=>{}}/>);
  assert.match(html,/value="number:0" selected="">Alpha/); assert.match(html,/name="customer" value="0"/); assert.match(html,/type="button"/);
});
