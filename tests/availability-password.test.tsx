import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {availabilityModel, type BaftAvailabilitySlot} from '../shared/availability-picker';
import {passwordRequirementsModel} from '../shared/password-requirements';
import {BaftAvailabilityPicker, BaftPasswordRequirements} from '../react';
import {BaftAvailabilityPicker as VueAvailability, BaftPasswordRequirements as VueRequirements} from '../vue';

const slots: BaftAvailabilitySlot[] = [
  {id: 'next', date: '2026-04-07', time: '14:00'},
  {id: 'late', date: '2026-04-06', time: '11:30', disabled: true},
  {id: 'early', date: '2026-04-06', time: '09:00'},
];

test('availability identifies a list containing only disabled slots', () => {
  const model = availabilityModel([{id: 'a', date: '2026-04-06', time: '09:00', disabled: true}], null, 'en');
  assert.ok(model.error === null && model.noneAvailable);
});

test('availability is sorted, localized and preserves unavailable selections', () => {
  for (const locale of ['en', 'fa']) for (const calendar of ['gregorian', 'jalali', 'islamic-civil'] as const) {
    const model = availabilityModel(slots, 'early', locale, calendar);
    assert.equal(model.error, null);
    if (model.error !== null) continue;
    assert.deepEqual(model.groups.map(day => day.date), ['2026-04-06', '2026-04-07']);
    assert.deepEqual(model.groups[0].slots.map(slot => [slot.id, slot.disabled]), [['early', false], ['late', true]]);
    assert.equal(model.selected, 'early');
    assert.equal(model.unavailable, false);
    assert.ok(model.groups[0].slots[0].accessible.includes(model.groups[0].label));
    for (const value of ['late', 'removed']) {
      const stale = availabilityModel(slots, value, locale, calendar);
      assert.ok(stale.error === null && stale.unavailable && stale.selected === null);
    }
  }
  assert.deepEqual(slots.map(slot => slot.id), ['next', 'late', 'early']);
  const empty = availabilityModel([], null, 'en');
  assert.ok(empty.error === null && empty.groups.length === 0);
});

test('availability rejects malformed, duplicate and excessive input', () => {
  const invalid: unknown[] = [
    null, [null], Array(1), [{...slots[0], id: ''}], [{...slots[0], date: '2026-02-30'}],
    [{...slots[0], time: '24:00'}], [{...slots[0], time: '9:00'}], [{...slots[0], disabled: 'yes'}],
    [slots[0], {...slots[1], id: 'next'}], [slots[0], {...slots[0], id: 'other'}],
    Array.from({length: 501}, (_, i) => ({...slots[0], id: String(i)})),
  ];
  for (const value of invalid) assert.ok(availabilityModel(value as BaftAvailabilitySlot[], null, 'en').error, String(value));
  assert.ok(availabilityModel(slots, null, 'en', 'bad' as never).error);
});

test('password requirements use Unicode and validate policies', () => {
  const policy = {minLength: 4, requireLetter: true, requireNumber: true, requireSymbol: true};
  const result = passwordRequirementsModel('آب۳✨', policy, 'en');
  assert.ok(result.error === null);
  assert.equal(result.met, 4);
  assert.equal(result.summary, '4 of 4 requirements met.');
  const partial = passwordRequirementsModel('😀', policy, 'en');
  assert.ok(partial.error === null);
  assert.deepEqual(partial.checks.map(check => check.met), [false, false, false, true]);
  const defaultPolicy = passwordRequirementsModel('', undefined, 'en');
  assert.ok(defaultPolicy.error === null && defaultPolicy.checks[0].label.includes('12'));
  for (const minLength of [0, -1, 129, 1.5, NaN, Infinity]) assert.ok(passwordRequirementsModel('', {minLength}, 'en').error);
  assert.ok(passwordRequirementsModel('', {requireNumber: 'yes' as never}, 'en').error);
  assert.ok(passwordRequirementsModel(null as never, policy, 'en').error);
});

test('React and Vue server output labels slots and never exposes password-derived state', async () => {
  const react = renderToStaticMarkup(<><BaftAvailabilityPicker label="Appointments" slots={slots} value="early"
    name="appointment" required locale="en" timeZoneLabel="Tehran"/>
    <BaftPasswordRequirements value="secret123!" policy={{minLength: 4, requireNumber: true}} descriptionId="policy" locale="en"/></>);
  const vue = await renderToString(createSSRApp({render: () => h('div', [
    h(VueAvailability, {label: 'Appointments', slots, modelValue: 'early', name: 'appointment', required: true, locale: 'en', timeZoneLabel: 'Tehran'}),
    h(VueRequirements, {value: 'secret123!', policy: {minLength: 4, requireNumber: true}, descriptionId: 'policy', locale: 'en'}),
  ])}));
  for (const html of [react, vue]) {
    assert.match(html, /Appointments/);
    assert.match(html, /name="appointment"/);
    assert.match(html, /aria-describedby="[^"]+-zone"/);
    assert.match(html, /aria-label="[^"]+"/);
    assert.match(html, /disabled/);
    assert.match(html, /id="policy"/);
    assert.match(html, /0 of 2 requirements met/);
    assert.doesNotMatch(html, /secret123!/);
  }
});
