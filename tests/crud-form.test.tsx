import React from 'react';
import { renderToStaticMarkup as html } from 'react-dom/server';
import test from 'node:test';
import assert from 'node:assert/strict';
import { CrudSimpleForm, CrudWizard } from '../react/crud';
import { advanceForm, formPages, formValues, reconcileFormPosition, type CrudField } from '../angular/crud/form-model';
const fields: CrudField[] = [
  {key:'cost', type:'price', step:2, required:true},
  {key:'name', step:1, stepTitle:'Identity', required:true},
  {key:'code', readonly:true, defaultValue:'locked'},
  {key:'detail', dependsOn:'code', dependsValue:'other', required:true},
];
test('wizard validates in step order and preserves readonly, zero and extra record data', () => {
  const initial = Object.freeze({id:42}), values = formValues(fields, initial), pages = formPages(fields, values, true);
  assert.deepEqual(pages.map(p => p.fields.map(f => f.key)), [['name','code'],['cost']]);
  assert.deepEqual(advanceForm(pages,0,values), {index:0, errors:true, save:false});
  const named = {...values,name:'A'};
  assert.deepEqual(advanceForm(pages,0,named), {index:1, errors:false, save:false});
  assert.equal(advanceForm(pages,1,named).errors,true);
  assert.equal(advanceForm(pages,1,{...named,cost:0}).save,true);
  assert.equal(advanceForm(pages,1,{...values,cost:0}).index,0);
  assert.equal(values.code,'locked'); assert.equal(values.id,42); assert.deepEqual(initial,{id:42});
});
test('wizard reconciles by configured step order, not the old visible index', () => {
  const fields: CrudField[] = [{key:'last', step:80}, {key:'middle', step:20}, {key:'first'}, {key:'next', step:50}];
  const position = {step:20, errors:true};
  assert.equal(reconcileFormPosition(formPages(fields.slice(0, 2), {}, true), position), position);
  const fallback = reconcileFormPosition(formPages([fields[0], fields[3]], {}, true), position);
  assert.deepEqual(fallback, {step:50, errors:false});
  assert.equal(reconcileFormPosition(formPages(fields, {}, true), fallback), fallback);
  assert.deepEqual(reconcileFormPosition(formPages([fields[2]], {}, true), fallback), {step:1, errors:false});
  const empty = reconcileFormPosition(formPages([], {}, true), fallback);
  assert.deepEqual(empty, {step:null, errors:false});
  assert.deepEqual(reconcileFormPosition(formPages(fields, {}, true), empty), {step:1, errors:false});
});
test('simple form shows all applicable fields; wizard starts with only the first step', () => {
  const props = {fields, values:{}, onValuesChange() {}, onSave() {}};
  const form = html(<CrudSimpleForm {...props} busy />), wizard = html(<CrudWizard {...props} />);
  assert.match(form,/disabled/); assert.match(form,/cost/); assert.match(form,/>Save</); assert.doesNotMatch(form,/detail/);
  assert.match(wizard,/Step 1 of 2: Identity/); assert.match(wizard,/>Next</); assert.doesNotMatch(wizard,/cost/);
});
