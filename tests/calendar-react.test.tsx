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
