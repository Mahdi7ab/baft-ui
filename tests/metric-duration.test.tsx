import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {metricChangeModel} from '../shared/metric-change';
import {durationDisplayModel} from '../shared/duration-display';
import {BaftMetricChange} from '../react/metric-change';
import {BaftDurationDisplay} from '../react/duration-display';
import {BaftMetricChange as VueMetric} from '../vue/metric-change';
import {BaftDurationDisplay as VueDuration} from '../vue/duration-display';

test('metric changes distinguish direction, desirability, zero baselines and missing data', () => {
  const up = metricChangeModel(112, 100, 'percent', 'higher', 'en');
  assert.deepEqual([up.direction, up.tone, up.display], ['up', 'positive', '+12%']);
  const down = metricChangeModel(80, 100, 'percent', 'lower', 'en');
  assert.deepEqual([down.direction, down.tone, down.display], ['down', 'positive', '-20%']);
  assert.equal(metricChangeModel(-90, -100, 'percent', 'higher', 'en').display, '+10%');
  assert.equal(metricChangeModel(0, 0, 'percent', 'higher', 'en').display, '—');
  assert.equal(metricChangeModel(5, 0, 'percent', 'higher', 'en').description, 'Increase · Favorable · Percentage unavailable');
  assert.equal(metricChangeModel(5, 0, 'absolute', 'lower', 'en').tone, 'negative');
  assert.equal(metricChangeModel(null, 4).direction, 'unknown');
  assert.equal(metricChangeModel(Infinity, 0).direction, 'unknown');
  assert.equal(metricChangeModel(1.00001, 1, 'percent', 'higher', 'en').display, '< 0.01%');
});

test('elapsed durations retain a machine-readable value and localized spoken units', async () => {
  assert.equal(durationDisplayModel(3725.9, 'en').dateTime, 'PT1H2M5S');
  assert.equal(durationDisplayModel(3725.9, 'en').clock, '1:02:05');
  assert.equal(durationDisplayModel(65, 'en').clock, '1:05');
  assert.equal(durationDisplayModel(0, 'en').dateTime, 'PT0S');
  assert.match(durationDisplayModel(65, 'fa').units, /دقیقه/);
  for (const seconds of [null, undefined, -1, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1])
    assert.equal(durationDisplayModel(seconds).available, false);
  const outputs = [renderToStaticMarkup(<BaftDurationDisplay seconds={65} locale="en"/>),
    await renderToString(createSSRApp(() => h(VueDuration, {seconds: 65, locale: 'en'})))];
  for (const html of outputs) {
    assert.match(html, /datetime="PT1M5S"/i);
    assert.match(html, /aria-hidden="true">1:05/);
    assert.match(html, /minute/); assert.match(html, /second/);
  }
  const metrics = [renderToStaticMarkup(<BaftMetricChange value={80} previous={100} better="lower" locale="en"/>),
    await renderToString(createSSRApp(() => h(VueMetric, {value: 80, previous: 100, better: 'lower', locale: 'en'})))];
  for (const html of metrics) {
    assert.match(html, /data-tone="positive"/); assert.match(html, /Decrease/); assert.match(html, /-20%/);
  }
});
