import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftRadarChart, BaftSankeyChart} from '../react';
import {BaftRadarChart as VueRadar, BaftSankeyChart as VueSankey} from '../vue';
import {radarModel} from '../shared/radar-chart';
import {sankeyModel, type BaftFlowLink} from '../shared/sankey-chart';

const axes = ['Design', 'Speed', 'Quality', 'Cost'];
const series = [{label: 'A', values: [100, 50, 0, 25]}, {label: 'B', values: [20, 80, 90, 30]}];
const sources = [{id: 'a', label: 'Web'}, {id: 'b', label: 'Store'}, {id: 'c', label: 'Unused'}];
const targets = [{id: 'x', label: 'Shipping'}, {id: 'y', label: 'Pickup'}];
const links: BaftFlowLink[] = [{source: 'a', target: 'x', value: 30}, {source: 'a', target: 'y', value: 10},
  {source: 'b', target: 'y', value: 60}, {source: 'c', target: 'x', value: 0}];

test('radar uses a common scale and preserves metric and series order', () => {
  const m = radarModel(axes, series, 100, 'en');
  assert.equal(m.error, null);
  assert.equal(m.scale, '100');
  assert.equal(m.rings?.length, 4);
  assert.deepEqual(m.spokes?.map(s => s.label), axes);
  assert.deepEqual(m.plots?.map(p => p.label), ['A', 'B']);
  assert.equal(m.plots?.[0].points, '120,36 162,120 120,120 99,120');
  assert.ok(radarModel(axes, series, 0, 'en').error);
  assert.ok(radarModel(['A', 'B'], series, 100, 'en').error);
  assert.ok(radarModel(['A', 'A', 'B'], [], 100, 'en').error);
  assert.ok(radarModel(axes, [{label: 'A', values: [1]}], 100, 'en').error);
  for (const v of [-1, NaN, Infinity, 101]) {
    assert.ok(radarModel(axes, [{label: 'A', values: [v, 0, 0, 0]}], 100, 'en').error);
  }
  assert.ok(radarModel([], [], 100, 'fa').error);
});

test('flow allocates proportional ribbons and reserves space for labels', () => {
  const m = sankeyModel(sources, targets, links, 'en');
  assert.equal(m.error, null);
  assert.equal(m.total, '100');
  assert.deepEqual(m.left?.map(n => n.id), ['a', 'b']);
  assert.deepEqual(m.rows?.map(r => r.value), ['30', '10', '60']);
  assert.equal(m.ribbons?.length, 3);
  const sizes = m.ribbons!.map(r => r.size);
  assert.ok(Math.abs(sizes[0] / sizes[2] - .5) < .000001);
  for (const nodes of [m.left!, m.right!]) {
    let last = 0;
    for (const n of nodes) {
      assert.ok(n.top >= last - .000001 && n.top + n.band <= 100.000001 && n.size >= 0);
      last = n.top + n.band;
    }
  }
  assert.equal(links[0].value, 30);
  assert.ok(sankeyModel(sources, targets, [], 'en').error);
  for (const bad of [[...links, links[0]], [{source: 'missing', target: 'x', value: 1}],
    [{source: 'a', target: 'x', value: -1}], [{source: 'a', target: 'x', value: Infinity}],
    [{source: 'a', target: 'x', value: Number.MAX_VALUE}, {source: 'b', target: 'y', value: Number.MAX_VALUE}]]) {
    assert.ok(sankeyModel(sources, targets, bad, 'en').error);
  }
  assert.ok(sankeyModel([sources[0], sources[0]], targets, links, 'en').error);
});

test('React and Vue expose chart labels and data tables with native disclosures', async () => {
  const radar = {label: 'Metrics', axes, series, locale: 'en', dir: 'ltr' as const};
  const flow = {label: 'Flow', sources, targets, links, locale: 'en', dir: 'ltr' as const};
  for (const html of [renderToStaticMarkup(<BaftRadarChart {...radar}/>), await renderToString(createSSRApp(() => h(VueRadar, radar)))]) {
    assert.match(html, /<summary>View data<\/summary>/);
    assert.match(html, /data-series="1"/);
    assert.match(html, /scope="row"/);
    assert.match(html, /Collaboration|Quality/);
  }
  for (const html of [renderToStaticMarkup(<BaftSankeyChart {...flow}/>), await renderToString(createSSRApp(() => h(VueSankey, flow)))]) {
    assert.match(html, /role="region"/);
    assert.match(html, /<summary>View data<\/summary>/);
    assert.match(html, /scope="col"/);
    assert.match(html, /Shipping/);
  }
});
