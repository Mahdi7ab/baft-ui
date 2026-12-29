import {test} from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {heatmapModel} from '../shared/heatmap';
import {ratingModel} from '../shared/rating';
import {BaftHeatmap as ReactHeatmap} from '../react/heatmap';
import {BaftRating as ReactRating} from '../react/rating';
import {BaftHeatmap as VueHeatmap} from '../vue/display/heatmap';
import {BaftRating as VueRating} from '../vue/display/rating';

const data = {label: 'Shift orders', locale: 'en', columns: ['A', 'B', 'C'],
  rows: [{label: 'Morning', values: [0, 5, 10]}, {label: 'Evening', values: [null, NaN, 15]}]};

test('heatmap scales finite values, preserves gaps and clamps explicit bounds', () => {
  const model = heatmapModel({...data, min: 0, max: 10});
  assert.deepEqual(model.data[0].cells.map(cell => cell?.level), [0, 2, 4]);
  assert.deepEqual(model.data[1].cells.map(cell => cell?.level ?? null), [null, null, 4]);
  assert.equal(model.data[1].cells[2]?.point.value, 15);
  assert.equal(heatmapModel({...data, rows: []}).hasValues, false);
  assert.equal(heatmapModel({...data, rows: [{label: 'A', values: [3, 3, 3]}]}).data[0].cells[0]?.level, 2);
});

test('rating bounds values and supplies localized accessible labels', () => {
  assert.equal(ratingModel(20, 5, 'en').current, 5);
  assert.equal(ratingModel(-1, 0, 'en').count, 1);
  assert.equal(ratingModel(NaN, Infinity).count, 5);
  assert.equal(ratingModel(3, 5, 'en').describe(3), '3 of 5');
});

test('React and Vue render semantic heatmaps and native rating controls', async () => {
  const react = renderToStaticMarkup(<><ReactHeatmap {...data} interactive/><ReactRating label="Rating" locale="en" value={3}/></>);
  const vue = await renderToString(createSSRApp({render: () => h('div', [
    h(VueHeatmap, {...data, interactive: true}), h(VueRating, {label: 'Rating', locale: 'en', value: 3}),
  ])}));
  for (const html of [react, vue]) {
    assert.match(html, /scope="col"/);
    assert.match(html, /scope="row"/);
    assert.match(html, /aria-label="Morning · A: 0"/);
    assert.match(html, /No data/);
    assert.match(html, /type="radio"/);
    assert.match(html, /3 of 5/);
  }
  assert.match(renderToStaticMarkup(<ReactRating label="Rating" locale="en" value={3} readOnly/>), /role="img"/);
});
