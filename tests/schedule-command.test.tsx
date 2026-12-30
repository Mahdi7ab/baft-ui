import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {BaftCommandPalette, BaftScheduleCalendar} from '../react';
import {commandPaletteModel, type BaftCommand} from '../shared/command-palette';
import {scheduleCalendarModel} from '../shared/schedule-calendar';
import {dateEdges, readDate, writeDate} from '../shared/calendar/systems';

const events = [
  {id: 'late', title: 'Late', date: '2026-05-18', start: '14:00'},
  {id: 'early', title: 'Early', date: '2026-05-18', start: '09:00', end: '10:00'},
  {id: 'next', title: 'Next', date: '2026-05-19', disabled: true},
];
const commands: readonly BaftCommand[] = [
  {id: 'show', label: 'نمایش گزارش', group: 'گزارش‌ها', keywords: ['report ۱۲']},
  {id: 'off', label: 'بایگانی', disabled: true},
];

test('schedule uses civil dates across calendar systems and groups events in time order', () => {
  for (const calendar of ['jalali', 'gregorian', 'islamic-civil'] as const) {
    const model = scheduleCalendarModel('2026-05-18', events, '2026-05-18', calendar, 'en');
    assert.equal(model.error, null);
    if (model.error !== null) continue;
    const cells = model.rows.flat().filter(cell => cell !== null);
    assert.equal(new Set(model.dates).size, model.dates.length);
    assert.equal(model.weekdays.length, 7);
    assert.equal(cells.find(cell => cell.iso === '2026-05-18')?.count, 2);
    assert.equal(cells.find(cell => cell.iso === '2026-05-19')?.count, 1);
    assert.deepEqual(model.selectedEvents.map(event => event.id), ['early', 'late']);
    assert.ok(model.selectedLabel && model.previous && model.next);
    assert.notDeepEqual(readDate(calendar, model.next)?.slice(0, 2), readDate(calendar, '2026-05-18')?.slice(0, 2));
    const {first, last} = dateEdges(calendar);
    const start = scheduleCalendarModel(writeDate(calendar, ...first)!, [], undefined, calendar);
    const end = scheduleCalendarModel(writeDate(calendar, ...last)!, [], undefined, calendar);
    assert.equal(start.error === null && start.previous, null);
    assert.equal(end.error === null && end.next, null);
  }
});

test('schedule rejects invalid data and handles a selection outside the displayed month', () => {
  for (const args of [
    ['2026-02-30', events, undefined], ['2026-05-18', [...events, events[0]], undefined],
    ['2026-05-18', [{id: 'bad', title: 'Bad', date: '2026-05-18', end: '10:00'}], undefined],
    ['2026-05-18', events, 'not-a-date'],
  ] as const) assert.ok(scheduleCalendarModel(args[0], args[1], args[2]).error);
  const model = scheduleCalendarModel('2026-05-18', events, '2026-08-10', 'gregorian', 'en');
  assert.equal(model.error, null);
  if (model.error === null) {assert.equal(model.selected, null); assert.deepEqual(model.selectedEvents, []);}
  const markup = renderToStaticMarkup(<BaftScheduleCalendar label="Schedule" month="2026-05-18"
    selectedDate="2026-05-18" events={events} calendar="gregorian" locale="en"/>);
  assert.match(markup, /aria-pressed="true"/);
  assert.equal((markup.match(/tabindex="0"/g) ?? []).length, 1);
  assert.match(markup, /Early/);
});

test('command search folds Persian variants, matches groups and keywords, and validates IDs', () => {
  assert.deepEqual(commandPaletteModel(commands, 'نمايش').items.map(c => c.id), ['show']);
  assert.deepEqual(commandPaletteModel(commands, 'report 12').items.map(c => c.id), ['show']);
  assert.deepEqual(commandPaletteModel(commands, 'گزارشها').items.map(c => c.id), ['show']);
  assert.deepEqual(commandPaletteModel(commands, 'missing').items, []);
  assert.ok(commandPaletteModel([...commands, commands[0]], '').error);
  assert.ok(commandPaletteModel([{id: '', label: 'Missing ID'}], '').error);
  const markup = renderToStaticMarkup(<BaftCommandPalette label="Commands" commands={commands} open={false} locale="en"/>);
  assert.match(markup, /<dialog/);
  assert.doesNotMatch(markup, /<dialog[^>]* open/);
  assert.match(markup, /disabled=""/);
});
