import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftRangeSlider, BaftWaterfallChart} from '../react';
import {BaftRangeSlider as VueRange, BaftWaterfallChart as VueWaterfall} from '../vue';
import {rangeSliderChange, rangeSliderModel} from '../shared/range-slider';
import {waterfallModel, type BaftWaterfallItem} from '../shared/waterfall-chart';

test('range handles share a step grid and cannot cross', () => {
  const m = rangeSliderModel({from: 0.26, to: 0.74}, 0, 1, 0.1, 'en');
  assert.deepEqual([m.from, m.to, m.fromText, m.toText], [0.3, 0.7, '0.3', '0.7']);
  assert.deepEqual(rangeSliderChange(m, 'from', 1), {from: 0.7, to: 0.7});
  assert.deepEqual(rangeSliderChange(m, 'to', 0), {from: 0.3, to: 0.3});
  assert.equal(rangeSliderChange(m, 'from', NaN), null);
  assert.equal(rangeSliderChange(m, 'to', 0.7), null);
  assert.deepEqual([rangeSliderModel({from: 90, to: 10}, 0, 100, 5).from,
    rangeSliderModel({from: 90, to: 10}, 0, 100, 5).to], [10, 90]);
  const bounds = rangeSliderModel(null, 5, 2, -1, 'fa');
  assert.deepEqual([bounds.min, bounds.max, bounds.step, bounds.from, bounds.to], [5, 5, 1, 5, 5]);
  assert.equal(bounds.fromLabel, 'حداقل');
});

test('waterfall balances, totals and signed bars share a finite zero-inclusive scale', () => {
  const items: BaftWaterfallItem[] = [
    {label: 'Opening', value: 10, kind: 'total'}, {label: 'Loss', value: -15},
    {label: 'Recovery', value: 3}, {label: 'Reset', value: 8, kind: 'total'}, {label: 'Same', value: 0},
  ];
  const m = waterfallModel(items, 'en');
  assert.equal(m.error, null);
  assert.ok(Math.abs(m.zero - 100 / 3) < 1e-10);
  assert.deepEqual(m.rows.map(row => [row.kind, row.start, row.end, row.balance]), [
    ['total', 0, 10, '10'], ['decrease', 10, -5, '-5'], ['increase', -5, -2, '-2'],
    ['total', 0, 8, '8'], ['unchanged', 8, 8, '8'],
  ]);
  assert.ok(m.rows.every(row => Number.isFinite(row.offset) && Number.isFinite(row.width) &&
    row.offset >= 0 && row.width >= 0 && row.offset + row.width <= 100.000001));
  assert.equal(waterfallModel([], 'en').error, 'No data to display.');
  assert.equal(waterfallModel([{label: 'Bad', value: NaN}], 'en').error, 'The chart data is invalid.');
  assert.ok(waterfallModel([{label: 'A', value: Number.MAX_VALUE}, {label: 'B', value: Number.MAX_VALUE}]).error);
  const extreme = waterfallModel([{label: 'A', value: -Number.MAX_VALUE}, {label: 'B', value: Number.MAX_VALUE, kind: 'total'}]);
  assert.equal(extreme.zero, 50);
  assert.ok(extreme.rows.every(row => Number.isFinite(row.width)));
  const decimals = waterfallModel([{label: 'A', value: 0.1}, {label: 'B', value: 0.2}, {label: 'C', value: -0.3}], 'en');
  assert.deepEqual(decimals.rows.map(row => row.balance), ['0.1', '0.3', '0']);
});

test('React and Vue expose labeled range handles and textual waterfall data', async () => {
  const range = {label: 'Price', value: {from: 20, to: 70}, min: 0, max: 100, step: 5, locale: 'en', name: 'price'};
  const chart = {label: 'Stock', locale: 'en', items: [{label: 'Opening', value: 10, kind: 'total' as const}, {label: 'Shipped', value: -3}]};
  const html = [renderToStaticMarkup(<BaftRangeSlider {...range} value={range.value}/>),
    await renderToString(createSSRApp(() => h(VueRange, {...range, modelValue: range.value})))];
  for (const markup of html) {
    assert.match(markup, /<legend>Price<\/legend>/);
    assert.match(markup, /name="price.from"/);
    assert.match(markup, /name="price.to"/);
    assert.match(markup, /aria-valuemax="70"/);
    assert.match(markup, /aria-valuemin="20"/);
  }
  for (const markup of [renderToStaticMarkup(<BaftWaterfallChart {...chart}/>),
    await renderToString(createSSRApp(() => h(VueWaterfall, chart)))]) {
    assert.match(markup, /role="list"/);
    assert.match(markup, /data-kind="decrease"/);
    assert.match(markup, /Balance /);
    assert.match(markup, /Shipped/);
    assert.match(markup, /-3/);
  }
});
