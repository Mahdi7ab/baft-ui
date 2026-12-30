import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftCandlestickChart, BaftOrgChart} from '../react';
import {BaftCandlestickChart as VueCandles, BaftOrgChart as VueOrg} from '../vue';
import {candlestickModel, type BaftCandle} from '../shared/candlestick-chart';
import {orgChartModel, type BaftOrgNode} from '../shared/org-chart';

const values: BaftCandle[] = [
  {date: '2026-05-20', open: 10, high: 12, low: 8, close: 9},
  {date: '2026-05-18', open: 8, high: 11, low: 7, close: 10},
  {date: '2026-05-19', open: 10, high: 10, low: 10, close: 10},
];
const nodes: BaftOrgNode[] = [{id: 'lead', name: 'Lead', children: [
  {id: 'design', name: 'Design', role: 'Designer', children: [{id: 'junior', name: 'Junior', disabled: true}]},
  {id: 'engineering', name: 'Engineering'},
]}];

test('candlesticks sort dates and produce bounded geometry for rising, falling and flat prices', () => {
  const m = candlestickModel(values, 'en');
  assert.equal(m.error, null);
  assert.deepEqual(m.candles?.map(c => [c.date, c.direction]), [
    ['2026-05-18', 'up'], ['2026-05-19', 'flat'], ['2026-05-20', 'down'],
  ]);
  assert.equal(values[0].date, '2026-05-20');
  for (const c of m.candles!) {
    assert.ok(c.x > 0 && c.x < 100 && c.top >= 0 && c.top + c.height <= 100.000001);
    assert.ok(c.bodyTop >= c.top - .000001 && c.bodyTop + c.bodyHeight <= c.top + c.height + .000001);
  }
  assert.equal(m.ticks?.length, 5);
  assert.equal(m.minWidth, 15);
  assert.equal(m.labels?.length, 2);
  const flat = candlestickModel([values[2]], 'fa');
  assert.equal(flat.ticks?.length, 1);
  assert.equal(flat.candles?.[0].top, 50);
  const extreme = candlestickModel([{date: '2024-02-29', open: -Number.MAX_VALUE, low: -Number.MAX_VALUE,
    high: Number.MAX_VALUE, close: Number.MAX_VALUE}], 'en');
  assert.ok(extreme.candles?.every(c => [c.x, c.top, c.height, c.bodyTop, c.bodyHeight].every(Number.isFinite)));
  assert.deepEqual(candlestickModel([], 'en').rows, []);
});

test('candlesticks reject duplicate dates, invalid civil dates and inconsistent prices', () => {
  const v = values[0];
  for (const list of [[v, v], [{...v, date: '2026-02-30'}], [{...v, date: '0000-01-01'}],
    [{...v, high: 8}], [{...v, low: 10}], [{...v, open: NaN}], [{...v, close: Infinity}]]) {
    assert.ok(candlestickModel(list, 'en').error);
  }
});

test('organization chart validates IDs, depth and cycles while preserving the input', () => {
  const m = orgChartModel(nodes, 'en', 2);
  assert.equal(m.error, null);
  assert.equal(m.roots?.[0].children[0].children[0].depth, 2);
  assert.equal(m.roots?.[0].reports, 'Direct reports (2)');
  assert.equal(nodes[0].children?.[0].name, 'Design');
  assert.deepEqual(orgChartModel([], 'en').roots, []);
  const cyclic: BaftOrgNode = {id: 'a', name: 'A'};
  cyclic.children = [cyclic];
  let deep: BaftOrgNode = {id: 'last', name: 'Last'};
  for (let i = 0; i < 34; i++) deep = {id: String(i), name: 'Member', children: [deep]};
  for (const list of [[cyclic], [deep], [nodes[0], nodes[0]], [{id: '', name: 'A'}], [{id: 'a', name: ' '}]]) {
    assert.ok(orgChartModel(list, 'en').error);
  }
  for (const depth of [-1, 1.5, 33, NaN]) assert.ok(orgChartModel(nodes, 'en', depth).error);
});

test('React and Vue provide native disclosures, price data and accessible member selection', async () => {
  const candle = {label: 'Prices', values, locale: 'en', dir: 'ltr' as const};
  const org = {label: 'Team', nodes, locale: 'en', selectable: true, selectedId: 'design'};
  for (const html of [renderToStaticMarkup(<BaftCandlestickChart {...candle}/>),
    await renderToString(createSSRApp(() => h(VueCandles, candle)))]) {
    assert.match(html, /data-direction="up"/);
    assert.match(html, /data-direction="down"/);
    assert.match(html, /data-direction="flat"/);
    assert.match(html, /<summary>View data<\/summary>/);
    assert.match(html, /scope="row"/);
    assert.match(html, /dateTime="2026-05-18"|datetime="2026-05-18"/i);
  }
  for (const html of [renderToStaticMarkup(<BaftOrgChart {...org}/>),
    await renderToString(createSSRApp(() => h(VueOrg, org)))]) {
    assert.match(html, /aria-pressed="true"/);
    assert.match(html, /disabled/);
    assert.match(html, /Direct reports \(2\)/);
    assert.equal((html.match(/<details open/g) || []).length, 1);
  }
});
