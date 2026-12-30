import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftScatterPlot, BaftComparisonTable} from '../react';
import {BaftScatterPlot as VueScatter, BaftComparisonTable as VueComparison} from '../vue';
import {scatterPlotModel} from '../shared/scatter-plot';
import {comparisonTableModel} from '../shared/comparison-table';

test('scatter plots normalize independent axes and handle constant and extreme values', () => {
  const m = scatterPlotModel([{x: -Number.MAX_VALUE, y: 4}, {x: 0, y: 4}, {x: Number.MAX_VALUE, y: 4}], 'en');
  assert.equal(m.error, null);
  assert.deepEqual(m.points?.map(p => [p.cx, p.cy]), [[3, 30], [50, 30], [97, 30]]);
  assert.equal(m.yConstant, true); assert.equal(m.xConstant, false);
  assert.ok(scatterPlotModel([{x: 1, y: NaN}]).error);
  assert.ok(scatterPlotModel([]).error);
  assert.equal(scatterPlotModel([{x: 1, y: 2, label: 'Order'}], 'en').points?.[0].label, 'Order');
});

test('comparison tables preserve false and zero, localize missing values and reject duplicate IDs', () => {
  const columns = [{id: 'a', label: 'A'}, {id: 'b', label: 'B'}, {id: 'c', label: 'C'}];
  const rows = [{id: 'r', label: 'Feature', values: {a: false, b: 0}}];
  assert.deepEqual(comparisonTableModel(columns, rows, 'en').rows?.[0].cells, ['No', '0', 'Not provided']);
  assert.ok(comparisonTableModel([...columns, columns[0]], rows).error);
  assert.ok(comparisonTableModel(columns, []).error);
});

test('React and Vue expose semantic data tables for both components', async () => {
  const scatter = {label: 'Delivery', xLabel: 'Distance', yLabel: 'Time', locale: 'en', points: [{x: 2, y: 5}]};
  const comparison = {label: 'Plans', locale: 'en', columns: [{id: 'a', label: 'Basic'}],
    rows: [{id: 'support', label: 'Support', values: {a: false}}]};
  for (const html of [renderToStaticMarkup(<BaftScatterPlot {...scatter}/>), await renderToString(createSSRApp(() => h(VueScatter, scatter)))]) {
    assert.match(html, /View point data/); assert.match(html, /scope="row"/); assert.match(html, /Distance/);
  }
  for (const html of [renderToStaticMarkup(<BaftComparisonTable {...comparison}/>), await renderToString(createSSRApp(() => h(VueComparison, comparison)))]) {
    assert.match(html, /tabindex="0"/i); assert.match(html, /<caption class="bf-visually-hidden">Plans<\/caption>/); assert.match(html, /scope="col"/); assert.match(html, /No/);
  }
});
