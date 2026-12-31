import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftSlopeChart, BaftSyncStatus} from '../react';
import {BaftSlopeChart as VueSlope} from '../vue/display';
import {BaftSyncStatus as VueSync} from '../vue/feedback';
import {slopeChartModel} from '../shared/slope-chart';
import {syncStatusModel, type BaftSyncState} from '../shared/sync-status';

test('sync freshness uses the supplied clock and preserves explicit states', () => {
  const model = (state: BaftSyncState, last: number | null, threshold?: number) =>
    syncStatusModel(state, last, 10_000, threshold, 'en');
  assert.equal(model('synced', 9_001, 1_000).status, 'synced');
  assert.equal(model('synced', 9_000, 1_000).status, 'stale');
  assert.equal(model('synced', 10_000, 0).status, 'stale');
  for (const state of ['syncing', 'offline', 'error'] as const) {
    assert.equal(model(state, 0, 1).status, state);
    assert.equal(model(state, 0, 1).canRetry, state !== 'syncing');
  }
  assert.equal(model('synced', 0, -1).status, 'synced');
  assert.equal(model('synced', 0, Infinity).status, 'synced');
  assert.equal(model('synced', 10_001, 1).time, undefined);
  assert.equal(model('synced', NaN, 1).time, undefined);
  assert.equal(model('synced', null, 1).showTime, false);
  assert.equal(syncStatusModel('bad' as BaftSyncState, 0, 10_000).status, 'unknown');
  assert.equal(model('synced', 0, 1).canRetry, true);
});

test('slope chart validates data, preserves missing values, and scales extreme numbers', () => {
  const periods = ['Before', 'After'] as const;
  const model = slopeChartModel(periods, [
    {label: 'A', start: -10, end: 10}, {label: 'B', start: null, end: 0},
  ], 'en');
  assert.equal(model.error, null);
  if (model.error !== null) return;
  assert.equal(model.direction, 'ltr');
  assert.equal(model.rows[0].startY, 94);
  assert.equal(model.rows[0].endY, 6);
  assert.equal(model.rows[1].path, null);
  assert.equal(model.rows[1].start, 'No data');
  for (const [start, end] of [[-Number.MAX_VALUE, Number.MAX_VALUE], [1, 1 + Number.EPSILON], [0, 0]]) {
    const result = slopeChartModel(periods, [{label: 'A', start, end}], 'fa');
    assert.equal(result.error, null);
    if (result.error !== null) continue;
    assert.equal(result.startX, 92);
    assert.ok(Number.isFinite(result.rows[0].startY) && Number.isFinite(result.rows[0].endY));
    if (start === end) assert.equal(result.rows[0].startY, 50);
  }
  assert.equal(slopeChartModel(periods, [], 'en').error, 'No data to display.');
  for (const series of [
    [{label: 'A', start: NaN, end: 1}],
    [{label: 'A', start: 1, end: 2}, {label: 'A', start: 2, end: 3}],
    Array.from({length: 5}, (_, i) => ({label: String(i), start: 1, end: 2})),
  ]) assert.equal(slopeChartModel(periods, series, 'en').error, 'The chart data is invalid.');
  assert.equal(slopeChartModel(['Same', 'Same'], [], 'en').error, 'The chart data is invalid.');
});

test('React and Vue expose a chart table and an optional live retry status', async () => {
  const chart = {label: 'Orders', locale: 'en', periods: ['Before', 'After'] as const,
    series: [{label: 'A', start: 1, end: null}]};
  const sync = {label: 'Orders', locale: 'en', state: 'synced' as const, now: 10_000,
    lastSyncedAt: 0, staleAfterMs: 1_000, announce: true, retryable: true, onRetry: () => {}};
  const renderVue = (node: ReturnType<typeof h>) => renderToString(createSSRApp(() => node));
  for (const markup of [renderToStaticMarkup(<BaftSlopeChart {...chart}/>), await renderVue(h(VueSlope, chart))]) {
    assert.match(markup, /<table/);
    assert.match(markup, /scope="row"/);
    assert.match(markup, /No data/);
    assert.doesNotMatch(markup, /class="bf-slope__line"/);
  }
  for (const markup of [renderToStaticMarkup(<BaftSyncStatus {...sync}/>), await renderVue(h(VueSync, sync))]) {
    assert.match(markup, /data-state="stale"/);
    assert.match(markup, /role="status"/);
    assert.match(markup, /<time[^>]*datetime="1970-01-01T00:00:00.000Z"/i);
    assert.match(markup, /aria-label="Retry · Orders"/);
  }
  assert.doesNotMatch(renderToStaticMarkup(<BaftSyncStatus {...sync} lastSyncedAt={10_000}/>), /tabindex="0"/);
});
