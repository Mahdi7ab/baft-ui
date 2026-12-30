import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftChecklist, BaftGaugeChart} from '../react';
import {BaftChecklist as VueChecklist, BaftGaugeChart as VueGauge} from '../vue';
import {checklistChange, checklistModel} from '../shared/checklist';
import {gaugeModel} from '../shared/gauge-chart';

const items = [{id: 'a', label: 'Address'}, {id: 'b', label: 'Pack'}, {id: 'c', label: 'Sent', disabled: true}];

test('checklist preserves disabled selections, item order and controlled inputs', () => {
  const checked = ['c', 'a'];
  const model = checklistModel(items, checked, 'en');
  assert.equal(model.error, null);
  assert.equal(model.mixed, true);
  assert.equal(model.progress, '2 of 3 selected');
  assert.deepEqual(checklistChange(items, checked), ['a', 'b', 'c']);
  assert.deepEqual(checklistChange(items, ['a', 'b', 'c']), ['c']);
  assert.deepEqual(checklistChange(items, checked, 'b'), ['a', 'b', 'c']);
  assert.equal(checklistChange(items, checked, 'c'), null);
  assert.equal(checklistChange(items, checked, 'missing'), null);
  assert.deepEqual(checked, ['c', 'a']);
  assert.equal(checklistModel([items[2]], ['c'], 'en').canSelectAll, false);
  assert.equal(checklistChange([items[2]], ['c']), null);
  assert.equal(checklistModel([], [], 'fa').total, 0);
});

test('checklist rejects duplicate, missing and invalid IDs and labels', () => {
  for (const [list, checked] of [[items, ['missing']], [items, ['a', 'a']], [[items[0], items[0]], []],
    [[{id: ' ', label: 'A'}], []], [[{id: 'a', label: ' '}], []]] as const) {
    assert.ok(checklistModel(list, checked, 'en').error);
    assert.equal(checklistChange(list, checked), null);
  }
});

test('gauge validates bounds and calculates endpoints and optional targets', () => {
  const m = gaugeModel({value: 50, target: 75, locale: 'en', unit: 'kg'});
  assert.equal(m.error, null);
  assert.equal(m.percent, 50);
  assert.deepEqual(m.end, {x: 110, y: 20});
  assert.equal(m.value, '50 kg');
  assert.ok(m.targetInner && m.targetOuter);
  assert.deepEqual(gaugeModel({value: -5, min: -5, max: 5, locale: 'en'}).end, {x: 20, y: 110});
  assert.deepEqual(gaugeModel({value: 5, min: -5, max: 5, locale: 'en'}).end, {x: 200, y: 110});
  for (const options of [{value: NaN}, {value: 101}, {value: 0, min: 1, max: 1}, {value: 2, target: Infinity},
    {value: 2, target: -1}, {value: 0, min: -Number.MAX_VALUE, max: Number.MAX_VALUE}]) {
    assert.ok(gaugeModel({...options, locale: 'en'}).error);
  }
  assert.equal(gaugeModel({value: 1}).target, null);
});

test('React and Vue render native checklist labels and a textual gauge alternative', async () => {
  const checklist = {label: 'Preparation', items, checkedIds: ['a'], locale: 'en'};
  const gauge = {label: 'Delivery', value: 50, target: 80, locale: 'en'};
  for (const html of [renderToStaticMarkup(<BaftChecklist {...checklist}/>),
    await renderToString(createSSRApp(() => h(VueChecklist, checklist)))]) {
    assert.match(html, /<legend>Preparation<\/legend>/);
    assert.match(html, /1 of 3 selected/);
    assert.match(html, /Select all/);
    assert.match(html, /disabled/);
    assert.equal((html.match(/type="checkbox"/g) ?? []).length, 4);
  }
  for (const html of [renderToStaticMarkup(<BaftGaugeChart {...gauge}/>),
    await renderToString(createSSRApp(() => h(VueGauge, gauge)))]) {
    assert.match(html, /aria-hidden="true"/);
    assert.match(html, /Target/);
    assert.match(html, /50/);
    assert.match(html, /80/);
    assert.match(html, /Range/);
  }
});
