import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {baftWeekdays, durationPickerModel, formatBaftDuration, toggleWeekday, weekdayPickerModel} from '../shared/scheduling-inputs';
import {BaftDurationPicker, BaftWeekdayPicker} from '../react';
import {BaftDurationPicker as VueDuration, BaftWeekdayPicker as VueWeekdays} from '../vue';

test('weekday selection uses ISO order independently of display order and locale', () => {
  const fa = weekdayPickerModel([7, 1], 'fa');
  const en = weekdayPickerModel([7, 1], 'en', 7);
  assert.equal(fa.days[0].day, 6);
  assert.equal(en.days[0].label, 'Sunday');
  assert.deepEqual(en.selected, [1, 7]);
  assert.deepEqual(toggleWeekday([7, 1], 3), [1, 3, 7]);
  assert.deepEqual(toggleWeekday([7, 1], 7), [1]);
  assert.ok(weekdayPickerModel([1, 1], 'en').invalid);
  assert.ok(weekdayPickerModel([8] as never, 'en').invalid);
  assert.ok(weekdayPickerModel([], 'en', 0 as never).invalid);
  assert.deepEqual(baftWeekdays, [1, 2, 3, 4, 5, 6, 7]);
});

test('durations represent elapsed seconds and reject malformed or duplicate options', () => {
  assert.equal(formatBaftDuration(0, 'en'), '0 seconds');
  assert.equal(formatBaftDuration(3661, 'en'), '1 hour, 1 minute, 1 second');
  assert.equal(formatBaftDuration(86400, 'en'), '24 hours');
  assert.match(formatBaftDuration(90, 'fa')!, /دقیقه.*ثانیه/);
  for (const value of [-1, 1.5, Infinity, NaN]) assert.equal(formatBaftDuration(value), null);
  assert.ok(durationPickerModel([60, 60], null, 'en').invalid);
  assert.ok(durationPickerModel([60, -1], null, 'en').invalid);
  assert.ok(durationPickerModel([60], 90, 'en').unavailable);
  assert.equal(durationPickerModel([0, 60], 0, 'en').selected, 0);
});

test('React and Vue render labeled native controls and selected values on the server', async () => {
  const react = renderToStaticMarkup(<><BaftWeekdayPicker label="Days" locale="en" value={[1, 7]} name="days"/>
    <BaftDurationPicker label="Duration" locale="en" value={0} options={[0, 60]} name="seconds"/></>);
  const vue = await renderToString(createSSRApp({render: () => h('div', [
    h(VueWeekdays, {label: 'Days', locale: 'en', modelValue: [1, 7], name: 'days'}),
    h(VueDuration, {label: 'Duration', locale: 'en', modelValue: 0, options: [0, 60], name: 'seconds'}),
  ])}));
  for (const html of [react, vue]) {
    assert.match(html, /<legend>Days<\/legend>/);
    assert.match(html, /<input(?=[^>]*value="1")(?=[^>]*checked)[^>]*>/);
    assert.match(html, /<option(?=[^>]*value="0")(?=[^>]*selected)[^>]*>/);
    assert.match(html, /0 seconds/);
  }
});
