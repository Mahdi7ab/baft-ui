import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {pivotTableModel, type BaftPivotRecord} from '../shared/pivot-table';
import {divergingBarModel} from '../shared/diverging-bar-chart';
import {BaftPivotTable, BaftDivergingBarChart} from '../react';
import * as vue from '../vue';

const records: BaftPivotRecord[] = [
  {row: 'North', column: 'Web', value: 10}, {row: 'North', column: 'Web', value: 20},
  {row: 'North', column: 'Store', value: 0}, {row: 'South', column: 'Web', value: 60},
  {row: 'South', column: 'Other', value: null},
];
test('pivot groups in first-seen order and computes weighted totals from original values', () => {
  const average = pivotTableModel(records, 'average', 'en');
  assert.equal(average.error, null);
  if (average.error !== null) return;
  assert.deepEqual(average.columns, ['Web', 'Store', 'Other']);
  assert.deepEqual(average.rows.map(row => row.label), ['North', 'South']);
  assert.deepEqual(average.rows[0].cells, ['15', '0', null]);
  assert.equal(average.rows[0].total, '10');
  assert.deepEqual(average.columnTotals, ['30', '0', null]);
  assert.equal(average.grandTotal, '22.5');
  const count = pivotTableModel(records, 'count', 'en');
  if (count.error !== null) return assert.fail(count.error);
  assert.deepEqual(count.rows[1].cells, ['1', null, '0']);
  assert.equal(count.grandTotal, '4');
  const sum = pivotTableModel(records, 'sum', 'en');
  if (sum.error !== null) return assert.fail(sum.error);
  assert.equal(sum.grandTotal, '90');
});

test('pivot validates input, overflow and the displayed cell limit', () => {
  assert.ok(pivotTableModel([{row: '', column: 'x', value: 1}]).error);
  assert.ok(pivotTableModel([{row: 'x', column: 'y', value: NaN}]).error);
  assert.ok(pivotTableModel([{row: 'x', column: 'y', value: Number.MAX_VALUE},
    {row: 'x', column: 'y', value: Number.MAX_VALUE}]).error);
  const many = Array.from({length: 101}, (_, i) => ({row: String(i), column: String(i), value: 1}));
  assert.match(pivotTableModel(many, 'sum', 'en').error ?? '', /too many/);
  const empty = pivotTableModel([], 'sum', 'en');
  if (empty.error !== null) return assert.fail(empty.error);
  assert.deepEqual(empty.rows, []);
});

test('diverging bars use a symmetric zero scale and distinguish missing and zero', () => {
  const model = divergingBarModel([{label: 'A', value: -20}, {label: 'B', value: 10},
    {label: 'C', value: 0}, {label: 'D', value: null}], 'en');
  if (model.error !== null) return assert.fail(model.error);
  assert.deepEqual(model.rows.map(row => [row.tone, row.width, row.formatted]), [
    ['negative', 50, '-20'], ['positive', 25, '+10'], ['zero', 0, '0'], ['missing', 0, 'No data'],
  ]);
  assert.equal(model.min, '-20'); assert.equal(model.max, '+20');
  const zero = divergingBarModel([{label: 'Zero', value: -0}], 'en');
  if (zero.error === null) assert.equal(zero.hasScale, false);
  assert.ok(divergingBarModel([{label: 'Invalid', value: Infinity}]).error);
  assert.ok(divergingBarModel([{label: '', value: 1}]).error);
  const extreme = divergingBarModel([{label: 'Extreme', value: Number.MAX_VALUE}], 'en');
  if (extreme.error === null) assert.equal(extreme.rows[0].width, 50);
});

test('React and Vue expose semantic tables and signed chart values during SSR', async () => {
  const chart = [{label: 'Loss', value: -5}, {label: 'Gain', value: 10}];
  const vueRender = (component: any, props: object) => renderToString(createSSRApp({render: () => h(component, props)}));
  const tables = [renderToStaticMarkup(<BaftPivotTable label="Orders" records={records} locale="en" dir="ltr"/>),
    await vueRender(vue.BaftPivotTable, {label: 'Orders', records, locale: 'en', dir: 'ltr'})];
  for (const html of tables) {
    assert.match(html, /<caption[^>]*>Orders<\/caption>/);
    assert.match(html, /scope="row"/); assert.match(html, /<tfoot>/); assert.match(html, /No data/);
  }
  const charts = [renderToStaticMarkup(<BaftDivergingBarChart label="Change" values={chart} locale="en"/>),
    await vueRender(vue.BaftDivergingBarChart, {label: 'Change', values: chart, locale: 'en'})];
  for (const html of charts) {
    assert.match(html, /data-tone="negative"/); assert.match(html, /-5/); assert.match(html, /\+10/);
    assert.match(html, /role="group"/);
  }
});
