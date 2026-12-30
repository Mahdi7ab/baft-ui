import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftFunnelChart, BaftBulletChart, type BaftBulletBand} from '../react';
import {BaftFunnelChart as VueFunnel, BaftBulletChart as VueBullet} from '../vue';
import {funnelModel} from '../shared/funnel-chart';
import {bulletModel} from '../shared/bullet-chart';

const stages = [{label: 'Visitors', value: 100}, {label: 'Checkout', value: 40}, {label: 'Orders', value: 20}];
const bands: BaftBulletBand[] = [{label: 'Low', end: 40, tone: 'low'}, {label: 'Good', end: 100, tone: 'high'}];

test('funnel shows the share of the first stage and conversion from the previous stage', () => {
  const m = funnelModel(stages, 'en');
  assert.equal(m.error, null);
  assert.deepEqual(m.rows.map(({width, share, previous}) => [width, share, previous]), [
    [100, '100%', null], [40, '40%', '40%'], [20, '20%', '50%'],
  ]);
  assert.deepEqual(funnelModel([{label: 'A', value: 0}, {label: 'B', value: 0}], 'en').rows
    .map(({share, previous}) => [share, previous]), [['—', null], ['—', '—']]);
  assert.ok(funnelModel([], 'en').error);
  for (const invalid of [[{label: 'A', value: -1}], [{label: 'A', value: NaN}],
    [{label: 'A', value: 1}, {label: 'B', value: 2}], [{label: '', value: 1}]]) {
    assert.equal(funnelModel(invalid, 'en').error, 'The funnel stages are invalid.');
  }
});

test('bullet clamps the graphic while retaining out-of-scale values and validates bands', () => {
  const m = bulletModel({value: 120, target: -10, min: 0, max: 100, bands, locale: 'en'});
  assert.equal(m.error, null);
  assert.deepEqual([m.actual, m.target, m.actualPosition, m.targetPosition, m.actualStatus, m.targetStatus],
    ['120', '-10', 100, 0, 'Above scale', 'Below scale']);
  assert.deepEqual(m.ranges?.map(({offset, width, from, to}) => [offset, width, from, to]),
    [[0, 40, '0', '40'], [40, 60, '40', '100']]);
  assert.ok(bulletModel({value: 1, target: 2, min: 5, max: 5}).error);
  assert.ok(bulletModel({value: Infinity, target: 1}).error);
  assert.ok(bulletModel({value: 1, target: 2, bands: [bands[1], bands[0]]}).error);
  assert.ok(bulletModel({value: 1, target: 2, bands: [{label: 'Bad', end: 101, tone: 'low'}]}).error);
  const extreme = bulletModel({value: 0, target: Number.MAX_VALUE, min: -Number.MAX_VALUE, max: Number.MAX_VALUE});
  assert.deepEqual([extreme.actualPosition, extreme.targetPosition], [50, 100]);
});

test('React and Vue expose textual values and hide decorative chart graphics', async () => {
  const funnel = {label: 'Conversion', stages, locale: 'en'};
  const bullet = {label: 'Delivery', value: 72, target: 80, bands, locale: 'en'};
  for (const html of [renderToStaticMarkup(<BaftFunnelChart {...funnel}/>),
    await renderToString(createSSRApp(() => h(VueFunnel, funnel)))]) {
    assert.match(html, /role="list"/); assert.match(html, /aria-hidden="true"/);
    assert.match(html, /From previous stage/); assert.match(html, /50%/);
  }
  for (const html of [renderToStaticMarkup(<BaftBulletChart {...bullet}/>),
    await renderToString(createSSRApp(() => h(VueBullet, bullet)))]) {
    assert.match(html, /Actual/); assert.match(html, /Target/); assert.match(html, /Scale/);
    assert.match(html, /Quality bands/); assert.match(html, /aria-hidden="true"/);
  }
});
