import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftHistogramChart, BaftBoxPlot} from '../react';
import {BaftHistogramChart as VueHistogram, BaftBoxPlot as VueBox} from '../vue';
import {histogramModel} from '../shared/histogram-chart';
import {boxPlotModel} from '../shared/box-plot';

test('histogram bins include lower bounds and the final upper bound', () => {
  const model = histogramModel([0, 1, 2, 3, 4], 2, 'en');
  assert.equal(model.error, null);
  assert.deepEqual(model.bins?.map(b => [b.lower, b.upper, b.count, b.height]), [['0', '2', '2', 2 / 3 * 100], ['2', '4', '3', 100]]);
  assert.equal(histogramModel([5, 5], 8, 'en').bins?.length, 1);
  assert.ok(histogramModel([], 0).error); assert.ok(histogramModel([1, NaN]).error);
  assert.ok(histogramModel([1], 41).error);
  assert.deepEqual(histogramModel([8, 26], 5, 'en').bins?.map(b => b.upper), ['11.6', '15.2', '18.8', '22.4', '26']);
  const extreme = histogramModel([-Number.MAX_VALUE, 0, Number.MAX_VALUE], 2, 'en');
  assert.equal(extreme.error, null); assert.ok(extreme.bins?.every(b => Number.isFinite(b.height)));
});

test('box plot validates ordered summaries and places outliers on the shared scale', () => {
  const summary = {min: 1, q1: 2, median: 3, q3: 4, max: 5, outliers: [0, 6]};
  const model = boxPlotModel(summary, 'en');
  assert.equal(model.error, null);
  model.points?.forEach((p, i) => assert.ok(Math.abs(p.position - [100 / 6, 200 / 6, 50, 400 / 6, 500 / 6][i]) < 1e-10));
  assert.deepEqual(model.outliers?.map(p => p.position), [0, 100]);
  assert.ok(boxPlotModel({...summary, median: 8}).error);
  assert.ok(boxPlotModel({...summary, outliers: [3]}).error);
  assert.equal(boxPlotModel({min: 2, q1: 2, median: 2, q3: 2, max: 2}).points?.[0].position, 50);
});

test('React and Vue provide textual data for both chart types', async () => {
  const histogram = {label: 'Times', values: [1, 2, 3], binCount: 2, locale: 'en'};
  const box = {label: 'Times', summary: {min: 1, q1: 2, median: 3, q3: 4, max: 5, outliers: [7]}, locale: 'en'};
  for (const html of [renderToStaticMarkup(<BaftHistogramChart {...histogram}/>), await renderToString(createSSRApp(() => h(VueHistogram, histogram)))]) {
    assert.match(html, /View bin data/); assert.match(html, /<table>/); assert.match(html, /aria-hidden="true"/);
  }
  for (const html of [renderToStaticMarkup(<BaftBoxPlot {...box}/>), await renderToString(createSSRApp(() => h(VueBox, box)))]) {
    assert.match(html, /Median/); assert.match(html, /Outliers/); assert.match(html, /aria-hidden="true"/);
  }
});
