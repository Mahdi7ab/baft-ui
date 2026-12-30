import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {BaftDateTimeRangePicker, BaftTimeRangePicker} from '../react/calendar';
import {decode, edit, encode, fields, limits, options, validation, validationMessage} from '../shared/calendar/composition';
import {calendarGrid, changeCalendarPage, dateBounds, moveCalendarDate, pickDate} from '../shared/calendar/grid';

test('time ranges are inclusive, ordered and never wrap across midnight', () => {
  const kind = 'timerange', bounds = limits(kind, '09:15', '17:30');
  const range = {from: '09:15', to: '17:30'}, parts = decode(kind, range);
  assert.deepEqual(encode(kind, parts), range);
  assert.equal(validation(kind, range, bounds), null);
  assert.deepEqual(options(kind, parts, fields(kind)[1], bounds).slice(0, 2), [15,16]);
  assert.deepEqual(options(kind, parts, fields(kind)[3], bounds).slice(-2), [29,30]);
  for (const bad of [{from:'23:00',to:'01:00'}, {from:'09:15Z',to:'17:30'}, {from:'09:15',to:'17:30:00'}, {from:'9:15',to:'17:30'}]) {
    assert.ok(validation(kind, bad, bounds));
  }
  assert.ok(validation(kind, {from:'09:14',to:'10:00'}, bounds)?.min);
  assert.ok(validation(kind, {from:'17:30',to:'17:31'}, bounds)?.max);
  assert.equal(validation(kind, {from:'12:00',to:'12:00'}, bounds), null);
});

test('date-time ranges preserve local minute precision and restrict both endpoints across calendars', () => {
  const kind = 'datetimerange', range = {from:'2025-03-20T23:58',to:'2025-03-21T00:02'};
  for (const calendar of ['jalali','gregorian','islamic-civil'] as const) {
    const bounds = limits(kind, '2025-03-20T23:58', '2025-03-21T00:02', calendar);
    const parts = decode(kind, range, calendar), segments = fields(kind, 'en');
    assert.deepEqual(encode(kind, parts, calendar), range);
    assert.deepEqual(segments.map(f => f.label), ['Start year','Start month','Start day','Start hour','Start minute',
      'End year','End month','End day','End hour','End minute']);
    assert.deepEqual(options(kind, parts, segments[4], bounds), [58,59]);
    assert.deepEqual(options(kind, parts, segments[9], bounds), [0,1,2]);
    assert.deepEqual(encode(kind, edit(kind, parts, 4, '59', bounds), calendar), {...range, from:'2025-03-20T23:59'});
    assert.ok(validation(kind, {...range, to:'2025-03-21T00:02Z'}, bounds));
    assert.ok(validation(kind, {from:range.to,to:range.from}, bounds));
    assert.ok(validation(kind, {...range, from:'2025-03-20T23:57'}, bounds)?.min);
  }
  assert.equal(validation(kind, {from:'2025-03-21T23:59',to:'2025-03-21T23:59'}, limits(kind,'2025-03-21','2025-03-21')), null);
  assert.ok(limits(kind, '2025-03-22', '2025-03-21').invalid);
});

test('calendar grids navigate in both directions and clamp to civil limits', () => {
  const grid = calendarGrid('gregorian','2024-02-29','2024-02-15','2024-03-10','en');
  assert.equal(grid.rows.flat().filter(day => day?.iso === '2024-02-29').length, 1);
  assert.equal(grid.rows.flat().find(day => day?.iso === '2024-02-14')?.disabled, true);
  assert.equal(moveCalendarDate('gregorian','2024-02-29','ArrowLeft',false,true,'2024-02-15','2024-03-10'), '2024-03-01');
  assert.equal(moveCalendarDate('gregorian','2024-02-15','ArrowLeft',false,false,'2024-02-15','2024-03-10'), '2024-02-15');
  assert.equal(changeCalendarPage('gregorian','2024-01-31',2024,2,'2024-01-15','2025-03-10'), '2024-02-29');
  assert.equal(moveCalendarDate('jalali','2025-03-20','PageDown',false,false,'2025-03-19','2025-04-30'), '2025-04-19');
});

test('calendar date edits preserve the other endpoint and reset times invalidated by a bound', () => {
  const kind = 'datetimerange', bounds = limits(kind, '2025-03-20T12:00', '2025-03-22T10:00', 'gregorian');
  const parts = decode(kind, {from:'2025-03-21T09:00',to:'2025-03-22T10:00'}, 'gregorian');
  assert.deepEqual(dateBounds(kind, parts, 0, bounds), {min:'2025-03-20',max:'2025-03-22'});
  const next = pickDate(kind, parts, 0, '2025-03-20', bounds);
  assert.deepEqual(next.slice(0,5), [2025,3,20,null,null]);
  assert.deepEqual(next.slice(5), parts.slice(5));
  assert.equal(encode(kind, next, 'gregorian'), null);
  assert.equal(pickDate(kind, parts, 5, '2025-03-20', bounds), parts);
});

test('new React range controls submit canonical endpoints and expose invalid values', () => {
  const time = renderToStaticMarkup(<BaftTimeRangePicker name="hours" defaultValue={{from:'09:00',to:'17:00'}} />);
  assert.match(time, /name="hours.from" value="09:00"/);
  assert.match(time, /name="hours.to" value="17:00"/);
  const date = renderToStaticMarkup(<BaftDateTimeRangePicker showCalendar name="booking"
    value={{from:'2025-03-21T17:00',to:'2025-03-21T09:00'}} />);
  assert.match(date, /aria-invalid="true"/);
  assert.match(date, /آغاز و پایان معتبری انتخاب کنید/);
  assert.match(date, /name="booking.from" value=""/);
  assert.match(date, /aria-expanded="false"/);
});

test('invalid limits and out-of-bounds values have localized explanations', () => {
  const bounds = limits('datetimerange', '2025-03-20T09:00', '2025-03-21T17:00');
  const issue = validation('datetimerange', {from:'2025-03-20T08:59',to:'2025-03-21T12:00'}, bounds);
  assert.match(validationMessage('datetimerange', issue, 'en')!, /at or after.*2025-03-20T09:00/);
  assert.match(validationMessage('date', validation('date', null, limits('date','invalid')))!, /حدود مجاز/);
  assert.equal(validationMessage('date', null), undefined);
});
