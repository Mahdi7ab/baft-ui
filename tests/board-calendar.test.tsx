import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftKanbanBoard, BaftCalendarHeatmap} from '../react';
import {BaftKanbanBoard as VueBoard, BaftCalendarHeatmap as VueCalendar} from '../vue';
import {boardMove, kanbanModel} from '../shared/kanban-board';
import {calendarHeatmapModel} from '../shared/calendar-heatmap';

const columns = [{id: 'todo', label: 'To do'}, {id: 'done', label: 'Done'}];
const cards = [{id: 'a', columnId: 'todo', title: 'Review'}, {id: 'b', columnId: 'todo', title: 'Ship'}];

test('board groups in source order, validates IDs and requests only valid moves', () => {
  const model = kanbanModel(columns, cards, 'en');
  assert.equal(model.error, null);
  assert.deepEqual(model.groups?.map(group => [group.id, group.cards.map(card => card.id), group.count]),
    [['todo', ['a', 'b'], '2 cards'], ['done', [], '0 cards']]);
  assert.deepEqual(boardMove(columns, cards, 'a', 'done'), {cardId: 'a', fromColumnId: 'todo', toColumnId: 'done'});
  for (const [card, target] of [['a', 'todo'], ['a', 'missing'], ['missing', 'done']]) assert.equal(boardMove(columns, cards, card, target), null);
  assert.ok(kanbanModel([columns[0], columns[0]], cards, 'en').error);
  assert.ok(kanbanModel(columns, [cards[0], cards[0]], 'en').error);
  assert.ok(kanbanModel(columns, [{...cards[0], columnId: 'missing'}], 'en').error);
  assert.ok(kanbanModel(columns, [{...cards[0], title: ' '}], 'en').error);
  assert.ok(kanbanModel([], [], 'en').error);
  assert.equal(kanbanModel(columns, [], 'en').error, null);
});

test('calendar uses Gregorian civil dates, respects week starts and distinguishes zero from missing', () => {
  const model = calendarHeatmapModel(2024, [
    {date: '2024-02-29', value: 10}, {date: '2024-01-01', value: 0}, {date: '2024-01-02', value: 2},
  ], 'en', 1);
  assert.equal(model.error, null);
  const days = model.weeks!.flatMap(week => week.dates).filter(day => day !== null);
  assert.equal(days.length, 366);
  assert.deepEqual(days.slice(0, 3).map(day => [day.iso, day.level]), [['2024-01-01', 0], ['2024-01-02', 1], ['2024-01-03', 'missing']]);
  assert.equal(days.find(day => day.iso === '2024-02-29')?.level, 4);
  assert.deepEqual(model.rows?.map(row => row.iso), ['2024-01-01', '2024-01-02', '2024-02-29']);
  assert.equal(model.weekdays?.[0], 'Mon');
  assert.equal(calendarHeatmapModel(2024, [], 'en', 0).weeks?.[0].dates.filter(Boolean).length, 6);
  assert.equal(calendarHeatmapModel(2024, [], 'fa').weeks?.[0].dates.filter(Boolean).length, 5);
  assert.equal(calendarHeatmapModel(1, [], 'en').error, null);
  assert.equal(calendarHeatmapModel(9999, [], 'en').error, null);
  assert.deepEqual(calendarHeatmapModel(2024, [], 'en').levels, []);
  assert.deepEqual(calendarHeatmapModel(2024, [{date: '2024-01-01', value: 0}], 'en').levels, [0]);
  assert.equal(model.yearLabel, '2024');
});

test('calendar rejects invalid, duplicate, out-of-year and non-finite values', () => {
  for (const values of [
    [{date: '2023-02-29', value: 1}], [{date: '2024-02-30', value: 1}], [{date: '2024-2-01', value: 1}],
    [{date: '2025-01-01', value: 1}], [{date: '2024-01-01', value: -1}], [{date: '2024-01-01', value: NaN}],
    [{date: '2024-01-01', value: Infinity}], [{date: '2024-01-01', value: 1}, {date: '2024-01-01', value: 2}],
  ]) assert.ok(calendarHeatmapModel(2024, values, 'en').error);
  for (const year of [0, 10000, 2024.5, NaN]) assert.ok(calendarHeatmapModel(year, [], 'en').error);
  assert.ok(calendarHeatmapModel(2024, [], 'en', 7 as never).error);
});

test('React and Vue expose labeled move controls and an accessible daily data table', async () => {
  const board = {label: 'Workflow', columns, cards, locale: 'en', movable: true, disabled: true};
  const calendar = {label: 'Activity', year: 2024, locale: 'en', values: [{date: '2024-02-29', value: 3}]};
  for (const html of [renderToStaticMarkup(<BaftKanbanBoard {...board}/>),
    await renderToString(createSSRApp(() => h(VueBoard, board)))]) {
    assert.match(html, /aria-label="Move to: Review"/);
    assert.match(html, /disabled/);
    assert.match(html, /No cards/);
    assert.doesNotMatch(html, /draggable="true"/);
  }
  for (const html of [renderToStaticMarkup(<BaftCalendarHeatmap {...calendar}/>),
    await renderToString(createSSRApp(() => h(VueCalendar, calendar)))]) {
    assert.match(html, /role="region"/);
    assert.match(html, /Gregorian year/);
    assert.match(html, /<summary>View daily data<\/summary>/);
    assert.match(html, /datetime="2024-02-29"/i);
    assert.match(html, /scope="row"/);
  }
});
