import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import assert from 'node:assert/strict';
import test from 'node:test';
import { BaftDatePicker, BaftTimePicker } from '../react/calendar';

test('Jalali selectors show Persian labels while form submission stays ISO', () => {
  const html = renderToStaticMarkup(<BaftDatePicker name="start" value="2025-03-20" />);
  for (const text of ['۱۴۰۳', 'اسفند', '۳۰']) assert.ok(html.includes(`selected="">${text}</option>`));
  assert.match(html, /name="start" value="2025-03-20"/);
  assert.doesNotMatch(renderToStaticMarkup(<BaftDatePicker name="start" value="2025-02-31" />), /2025-02-31/);
});
test('time supports uncontrolled initialization and whole-field disablement', () => {
  const html = renderToStaticMarkup(<BaftTimePicker disabled defaultValue="23:09" name="time" />);
  assert.match(html, /<fieldset[^>]*disabled/);
  for (const text of ['۲۳', '۰۹']) assert.ok(html.includes(`selected="">${text}</option>`));
  assert.match(html, /name="time" value="23:09"/);
});

test('composed React controls preserve bounded timezone-free native form values', async () => {
  const { BaftDateRangePicker, BaftDateTimePicker } = await import('../react/calendar');
  const range = renderToStaticMarkup(<BaftDateRangePicker name="trip" min="2025-03-20" max="2025-03-21" defaultValue={{from:'2025-03-20',to:'2025-03-21'}} />);
  assert.match(range,/name="trip.from" value="2025-03-20"/);
  assert.match(range,/name="trip.to" value="2025-03-21"/);
  assert.doesNotMatch(range,/value="1402"/);
  const invalid = renderToStaticMarkup(<BaftDateTimePicker name="when" min="2025-03-21T09:00" value="2025-03-21T08:59" />);
  assert.match(invalid,/aria-invalid="true"/);
  assert.match(invalid,/name="when" value=""/);
});

test('React pickers associate form errors with their labeled, focusable parts', () => {
  const html = renderToStaticMarkup(<BaftDatePicker name="when" firstControlId="delivery-date" error="Choose a date" />);
  assert.match(html, /<fieldset[^>]*aria-invalid="true"/);
  const messageId = html.match(/class="bf-calendar-error" id="([^"]+)">Choose a date<\/p>/)?.[1];
  assert.ok(messageId);
  assert.ok(html.includes(`<select id="delivery-date" aria-invalid="true" aria-describedby="${messageId}"`));
  assert.equal(html.split('id="delivery-date"').length, 2);
  assert.match(html, /name="when" value=""/);
});
