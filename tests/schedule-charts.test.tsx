import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftParetoChart, BaftGanttChart} from '../react';
import {BaftParetoChart as VuePareto, BaftGanttChart as VueGantt} from '../vue';
import {paretoModel} from '../shared/pareto-chart';
import {ganttModel, type BaftGanttTask} from '../shared/gantt-chart';

test('Pareto orders stably, calculates cumulative shares, and handles zero and invalid data', () => {
  const model = paretoModel([{label: 'A', value: 2}, {label: 'B', value: 5}, {label: 'C', value: 2}, {label: 'D', value: 1}], 'en');
  assert.equal(model.error, null);
  assert.deepEqual(model.rows?.map(row => [row.label, row.share, row.height]), [
    ['B', '50%', 1], ['A', '70%', .4], ['C', '90%', .4], ['D', '100%', .2],
  ]);
  assert.equal(paretoModel([{label: 'Zero', value: 0}], 'en').rows?.[0].share, '0%');
  assert.ok(paretoModel([], 'en').error);
  assert.ok(paretoModel([{label: 'A', value: -1}], 'en').error);
  assert.ok(paretoModel([{label: 'A', value: Infinity}], 'en').error);
  assert.ok(paretoModel([{label: 'A', value: Number.MAX_VALUE}, {label: 'B', value: Number.MAX_VALUE}], 'en').error);
});

test('Gantt uses inclusive civil days and validates dates, IDs and progress', () => {
  const tasks: BaftGanttTask[] = [
    {id: 'a', label: 'Review', start: '2024-02-28', end: '2024-02-29', progress: 50},
    {id: 'b', label: 'Ship', start: '2024-03-01', end: '2024-03-01', progress: 0},
  ];
  const model = ganttModel(tasks, 'en');
  assert.equal(model.error, null);
  assert.deepEqual(model.rows?.map(row => [row.offset, row.width, row.progressLabel]), [[0, 2 / 3 * 100, '50%'], [2 / 3 * 100, 1 / 3 * 100, '0%']]);
  assert.equal(model.first, '2024-02-28'); assert.equal(model.last, '2024-03-01');
  assert.ok(ganttModel([], 'en').error);
  for (const invalid of [
    {...tasks[0], start: '2023-02-29'}, {...tasks[0], end: '2024-02-27'}, {...tasks[0], start: '2024-2-28'},
    {...tasks[0], progress: 101}, {...tasks[0], progress: NaN}, {...tasks[0], id: ''},
  ]) assert.ok(ganttModel([invalid], 'en').error);
  assert.ok(ganttModel([tasks[0], tasks[0]], 'en').error);
});

test('React and Vue render chart text alternatives and machine-readable task dates', async () => {
  const items = [{label: 'Shipping', value: 2}, {label: 'Review', value: 1}];
  const tasks = [{id: 'a', label: 'Review', start: '2026-05-02', end: '2026-05-04', progress: 50}];
  for (const html of [
    renderToStaticMarkup(<BaftParetoChart label="Delays" locale="en" items={items}/>),
    await renderToString(createSSRApp(() => h(VuePareto, {label: 'Delays', locale: 'en', items}))),
  ]) {
    assert.match(html, /<summary>View chart data<\/summary>/);
    assert.match(html, /scope="row"/); assert.match(html, /100%/); assert.match(html, /role="region"/);
  }
  for (const html of [
    renderToStaticMarkup(<BaftGanttChart label="Schedule" locale="en" tasks={tasks}/>),
    await renderToString(createSSRApp(() => h(VueGantt, {label: 'Schedule', locale: 'en', tasks}))),
  ]) {
    assert.match(html, /datetime="2026-05-02"/i); assert.match(html, /datetime="2026-05-04"/i);
    assert.match(html, /50%/); assert.match(html, /aria-hidden="true"/);
  }
});
