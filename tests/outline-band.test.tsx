import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftPageOutline, BaftRangeBandChart} from '../react';
import {BaftPageOutline as VueOutline, BaftRangeBandChart as VueBand} from '../vue';
import {outlineModel, type BaftOutlineItem} from '../shared/page-outline';
import {rangeBandModel, type BaftRangeBandPoint} from '../shared/range-band-chart';

const items: readonly BaftOutlineItem[] = [
  {id: 'intro', label: 'Introduction'}, {id: 'setup', label: 'Setup'},
  {id: 'config', label: 'Configuration', depth: 1}, {id: 'examples', label: 'Examples'},
];
const points: readonly BaftRangeBandPoint[] = [
  {label: 'Mon', low: -10, high: 0, value: -5}, {label: 'Tue', low: 0, high: 10, value: 5},
  {label: 'Wed', low: null, high: null}, {label: 'Thu', low: 2, high: 8, value: 4},
];

test('outline preserves hierarchy, active ancestors and safe fragment links', () => {
  const m = outlineModel(items, 'config', 'en');
  assert.equal(m.error, null);
  if (m.error !== null) return;
  assert.deepEqual(m.roots.map(n => n.id), ['intro', 'setup', 'examples']);
  assert.equal(m.roots[1].ancestor, true);
  assert.equal(m.roots[1].children[0].active, true);
  assert.equal(m.roots[0].ancestor, false);
  assert.equal(outlineModel([{id: 'بخش-۱', label: 'بخش'}], undefined, 'fa').roots[0].href, '#%D8%A8%D8%AE%D8%B4-%DB%B1');
  for (const invalid of [
    [{id: 'a', label: 'A', depth: 1}], [{id: 'a', label: 'A'}, {id: 'b', label: 'B', depth: 2}],
    [{id: 'a', label: 'A'}, {id: 'a', label: 'B'}], [{id: 'two words', label: 'A'}],
    [{id: 'a', label: ' ', depth: 0}], [{id: 'a', label: 'A', depth: -1}],
    [{id: String.fromCharCode(0xd800), label: 'A'}],
  ]) assert.equal(outlineModel(invalid, undefined, 'en').error, 'The outline structure is invalid.');
  assert.equal(outlineModel([], undefined, 'en').error, 'No headings to display.');
});

test('range bands preserve gaps, handle extreme values and reject invalid intervals', () => {
  const m = rangeBandModel(points, 'en');
  assert.equal(m.error, null);
  if (m.error !== null) return;
  assert.equal(m.bands.length, 1);
  assert.equal(m.values.length, 1);
  assert.equal(m.rows[2].lowY, null);
  assert.equal(m.rows[2].value, 'No data');
  assert.deepEqual([m.rows[0].lowY, m.rows[1].highY], [92, 8]);
  const rtl = rangeBandModel(points, 'fa', true);
  if (rtl.error === null) assert.deepEqual([rtl.rows[0].x, rtl.rows[3].x], [95, 5]);
  for (const [low, high] of [[-Number.MAX_VALUE, Number.MAX_VALUE], [0, 0], [1, 1 + Number.EPSILON]]) {
    const result = rangeBandModel([{label: 'A', low, high}], 'en');
    assert.equal(result.error, null);
    if (result.error === null) assert.ok(Number.isFinite(result.rows[0].lowY) && Number.isFinite(result.rows[0].highY));
  }
  for (const point of [
    {label: 'A', low: 3, high: 2}, {label: 'A', low: null, high: 1}, {label: 'A', low: 1, high: Infinity},
    {label: 'A', low: 1, high: 2, value: 3}, {label: 'A', low: null, high: null, value: 1},
  ]) assert.equal(rangeBandModel([point], 'en').error, 'The chart data is invalid.');
  assert.equal(rangeBandModel([points[0], points[0]], 'en').error, 'The chart data is invalid.');
  assert.equal(rangeBandModel([{label: 'A', low: null, high: null}], 'en').error, 'No data to display.');
});

test('React and Vue expose native navigation and a labeled data table', async () => {
  const vue = (node: ReturnType<typeof h>) => renderToString(createSSRApp(() => node));
  const outline = {label: 'On this page', items, activeId: 'config', locale: 'en'};
  for (const html of [renderToStaticMarkup(<BaftPageOutline {...outline}/>), await vue(h(VueOutline, outline))]) {
    assert.match(html, /<nav[^>]+aria-label="On this page"/);
    assert.match(html, /href="#config"[^>]+aria-current="location"/);
    assert.match(html, /href="#setup"[^>]+data-ancestor/);
    assert.match(html, /lang="en" dir="ltr"/);
  }
  const chart = {label: 'Forecast', points, locale: 'en'};
  for (const html of [renderToStaticMarkup(<BaftRangeBandChart {...chart}/>), await vue(h(VueBand, chart))]) {
    assert.match(html, /<summary>Data table<\/summary>/);
    assert.match(html, /<caption[^>]*>Forecast<\/caption>/);
    assert.match(html, /No data/);
    assert.match(html, /aria-hidden="true"/);
  }
});
