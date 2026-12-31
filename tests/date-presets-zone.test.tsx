import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {dateRangePresetsModel, resolveDateRangePreset} from '../shared/date-range-presets';
import {supportedTimeZones, timeZonePickerModel} from '../shared/time-zone-picker';
import {readDate} from '../shared/calendar/systems';
import {BaftDateRangePresets, BaftTimeZonePicker} from '../react';
import {BaftDateRangePresets as VuePresets, BaftTimeZonePicker as VueZone} from '../vue';

test('date presets use inclusive civil dates and the requested calendar', () => {
  assert.deepEqual(resolveDateRangePreset('last-7-days', '2024-03-01'), {from: '2024-02-24', to: '2024-03-01'});
  assert.deepEqual(resolveDateRangePreset('previous-month', '2024-03-01'), {from: '2024-02-01', to: '2024-02-29'});
  assert.deepEqual(resolveDateRangePreset('month-to-date', '2024-03-01'), {from: '2024-03-01', to: '2024-03-01'});
  assert.deepEqual(resolveDateRangePreset('today', '2025-03-21', 'jalali'), {from: '2025-03-21', to: '2025-03-21'});
  assert.deepEqual(resolveDateRangePreset('previous-month', '2025-03-21', 'jalali'), {from: '2025-02-19', to: '2025-03-20'});
  for (const calendar of ['jalali', 'gregorian', 'islamic-civil'] as const) {
    const range = resolveDateRangePreset('previous-month', '2026-04-06', calendar)!;
    const from = readDate(calendar, range.from)!, to = readDate(calendar, range.to)!;
    assert.equal(from[2], 1); assert.equal(from[0], to[0]); assert.equal(from[1], to[1]);
    assert.ok(range.to < '2026-04-06');
  }
  assert.equal(resolveDateRangePreset('today', '2025-02-30'), null);
  assert.equal(resolveDateRangePreset('bad' as never, '2025-03-21'), null);
});

test('presets respect bounds, duplicate dates and malformed configuration', () => {
  const m = dateRangePresetsModel('2024-03-01', 'month-to-date', 'gregorian', 'en', undefined, '2024-03-01', '2024-03-31');
  assert.ok(m.error === null);
  assert.equal(m.selected, 'month-to-date');
  assert.equal(m.options.find(option => option.id === 'today')?.disabled, false);
  assert.equal(m.options.find(option => option.id === 'previous-month')?.disabled, true);
  const stale = dateRangePresetsModel('2024-03-01', 'previous-month', 'gregorian', 'en', undefined, '2024-03-01');
  assert.ok(stale.error === null && stale.unavailable && stale.selected === null);
  assert.ok(dateRangePresetsModel('bad', null, 'gregorian', 'en').error);
  assert.ok(dateRangePresetsModel('2024-03-01', null, 'gregorian', 'en', ['today', 'today']).error);
  assert.ok(dateRangePresetsModel('2024-03-01', null, 'gregorian', 'en', undefined, '2024-04-01', '2024-03-01').error);
  const empty = dateRangePresetsModel('2024-03-01', null, 'gregorian', 'en', []);
  assert.ok(empty.error === null && empty.options.length === 0);
});

test('time-zone offsets follow the supplied instant and invalid identifiers fail closed', () => {
  const zones = ['UTC', 'Asia/Tehran', 'America/New_York'];
  const winter = timeZonePickerModel(zones, 'America/New_York', 'en', Date.UTC(2026, 0, 1));
  const summer = timeZonePickerModel(zones, 'missing', 'en', Date.UTC(2026, 6, 1));
  assert.ok(winter.error === null && summer.error === null);
  const label = (model: typeof winter, id: string) => model.groups.flatMap(group => group.items).find(item => item.id === id)?.label;
  assert.match(label(winter, 'America/New_York')!, /UTC-5/);
  assert.match(label(summer, 'America/New_York')!, /UTC-4/);
  assert.match(label(winter, 'Asia/Tehran')!, /UTC\+3:30/);
  assert.equal(winter.selected, 'America/New_York'); assert.equal(summer.unavailable, true);
  assert.ok(winter.reference?.endsWith('UTC'));
  for (const zones of [['Mars/Olympus'], ['UTC', 'UTC'], ['not a zone'], [null] as never]) {
    assert.ok(timeZonePickerModel(zones, null, 'en').error);
  }
  assert.ok(timeZonePickerModel(['UTC'], null, 'en', NaN).error);
  const all = supportedTimeZones();
  assert.equal(all[0], 'UTC'); assert.equal(new Set(all).size, all.length);
  assert.equal(timeZonePickerModel(all, null, 'en').error, null);
});

test('React and Vue render native labels, descriptions and selected values on the server', async () => {
  const react = renderToStaticMarkup(<><BaftDateRangePresets label="Period" today="2026-04-06" value="last-7-days" locale="en"/>
    <BaftTimeZonePicker label="Zone" timeZones={['UTC', 'Asia/Tehran']} value="Asia/Tehran" referenceTime={Date.UTC(2026, 3, 6)} locale="en"/></>);
  const vue = await renderToString(createSSRApp({render: () => h('div', [
    h(VuePresets, {label: 'Period', today: '2026-04-06', modelValue: 'last-7-days', locale: 'en'}),
    h(VueZone, {label: 'Zone', timeZones: ['UTC', 'Asia/Tehran'], modelValue: 'Asia/Tehran', referenceTime: Date.UTC(2026, 3, 6), locale: 'en'}),
  ])}));
  for (const html of [react, vue]) {
    assert.match(html, /Last 7 days/); assert.match(html, /<input(?=[^>]*value="last-7-days")(?=[^>]*checked)[^>]*>/);
    assert.match(html, /<option(?=[^>]*value="Asia\/Tehran")(?=[^>]*selected)[^>]*>/); assert.match(html, /aria-describedby="[^"]+-reference"/);
    assert.match(html, /UTC\+3:30/);
  }
});
