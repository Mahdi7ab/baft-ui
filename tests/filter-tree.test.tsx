import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {treeSelectModel} from '../shared/tree-select';
import {addFilterRule, filterBuilderModel, normalizeFilterNumber, updateFilterRule,
  type BaftFilterExpression, type BaftFilterField} from '../shared/filter-builder';
import {BaftFilterBuilder} from '../react/filter-builder';
import {BaftTreeSelect} from '../react/tree-select';
import {BaftFilterBuilder as VueFilterBuilder, BaftTreeSelect as VueTreeSelect} from '../vue';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';

const nodes = [{id: 'root', label: 'انبارها', children: [
  {id: 'tehran', label: 'تهران'}, {id: 'closed', label: 'بسته', disabled: true, children: [{id: 'hidden', label: 'رشت'}]},
]}];
const fields: readonly BaftFilterField[] = [
  {id: 'city', label: 'City', type: 'text'}, {id: 'count', label: 'Count', type: 'number'},
  {id: 'date', label: 'Date', type: 'date'}, {id: 'state', label: 'State', type: 'choice', options: [{value: 'open', label: 'Open'}]},
];
const initial: BaftFilterExpression = {match: 'all', rules: [{id: 'rule-1', field: 'city', operator: 'contains', value: 'Tehran'}]};

test('tree selection validates IDs, preserves search ancestors and inherits disabled state', () => {
  const model = treeSelectModel(nodes, 'tehran', 'تهران');
  assert.equal(model.error, null);
  if (model.error !== null) return;
  assert.equal(model.selectedLabel, 'انبارها / تهران');
  assert.deepEqual(model.selectedPath, ['root']);
  assert.deepEqual(model.branches, ['root']);
  assert.equal(model.nodes[0].children?.length, 1);
  assert.equal(model.canSelect('tehran'), true);
  for (const id of ['root', 'closed', 'hidden', 'unknown']) assert.equal(model.canSelect(id), false);
  const disabled = treeSelectModel(nodes, undefined, 'رشت');
  assert.equal(disabled.error, null);
  if (disabled.error === null) assert.deepEqual(disabled.branches, ['root', 'closed']);
  const duplicate = treeSelectModel([{id: 'x', label: 'X', children: [{id: 'x', label: 'Again'}]}]);
  assert.ok(duplicate.error);
  const cycle: any = {id: 'cycle', label: 'Cycle'}; cycle.children = [cycle];
  assert.ok(treeSelectModel([cycle]).error);
  assert.ok(treeSelectModel([{id: '', label: 'Empty'}]).error);
});

test('filter rules validate types, dates, operators and localized numbers', () => {
  const rule = (field: string, operator: any, value: string): BaftFilterExpression => ({match: 'all', rules: [{id: 'r', field, operator, value}]});
  const valid = (field: string, operator: string, value: string) => {
    const model = filterBuilderModel(fields, rule(field, operator, value));
    return model.error === null && model.valid;
  };
  assert.equal(normalizeFilterNumber('−۱۲٫٣'), '-12.3');
  assert.equal(valid('count', 'gt', '۱۲٫۵'), true);
  for (const value of ['', '-', '0x10', 'Infinity', '1,2']) assert.equal(valid('count', 'eq', value), false);
  assert.equal(valid('date', 'gt', '2024-02-29'), true);
  assert.equal(valid('date', 'gt', '2025-02-29'), false);
  assert.equal(valid('state', 'eq', 'open'), true);
  assert.equal(valid('state', 'eq', 'missing'), false);
  assert.equal(valid('city', 'empty', ''), true);
  assert.ok(filterBuilderModel(fields, rule('city', 'gt', '1')).error);
  assert.ok(filterBuilderModel([...fields, fields[0]], initial).error);
  assert.ok(filterBuilderModel([{id: 'x', label: 'X', type: 'choice', options: []}], initial).error);
  const added = addFilterRule(initial, fields[1]);
  assert.equal(added.rules[1].id, 'rule-2');
  const changed = updateFilterRule(added, fields, 'rule-2', {value: '۱۲٫۵'});
  assert.equal(changed.rules[1].value, '12.5');
  const empty = updateFilterRule(changed, fields, 'rule-2', {operator: 'empty'});
  assert.equal(empty.rules[1].value, '');
  const switched = updateFilterRule(empty, fields, 'rule-2', {field: 'state'});
  assert.deepEqual(switched.rules[1], {id: 'rule-2', field: 'state', operator: 'eq', value: ''});
  assert.equal(initial.rules.length, 1);
});

test('React and Vue render labeled controls and invalid data safely on the server', async () => {
  const reactTree = renderToStaticMarkup(<BaftTreeSelect label="Destination" nodes={nodes} selectedId="tehran"/>);
  const reactFilter = renderToStaticMarkup(<BaftFilterBuilder label="Filters" fields={fields} value={initial} onChange={() => {}}/>);
  const vue = (component: any, props: object) => renderToString(createSSRApp({render: () => h(component, props)}));
  const vueTree = await vue(VueTreeSelect, {label: 'Destination', nodes, selectedId: 'tehran'});
  const vueFilter = await vue(VueFilterBuilder, {label: 'Filters', fields, value: initial});
  for (const html of [reactTree, vueTree]) {
    assert.match(html, /<summary>.*Destination.*انبارها \/ تهران/);
    assert.match(html, /type="search"/);
  }
  for (const html of [reactFilter, vueFilter]) {
    assert.match(html, /<fieldset[^>]*>.*<legend>/);
    assert.match(html, /aria-invalid="false"/);
  }
  assert.match(renderToStaticMarkup(<BaftTreeSelect label="Invalid" nodes={[nodes[0], nodes[0]]}/>), /role="status"/);
  assert.match(await vue(VueFilterBuilder, {label: 'Invalid', fields: [], value: initial}), /role="status"/);
});
