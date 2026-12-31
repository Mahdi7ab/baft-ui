import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftActionBar, BaftDateCalendar} from '../react';
import {BaftActionBar as VueActionBar, BaftDateCalendar as VueDateCalendar} from '../vue';
import {actionBarItems, actionBarText} from '../shared/action-bar';
import {dateCalendarState} from '../shared/calendar/date-calendar';

test('calendar validates civil values and inclusive limits across display calendars', () => {
  for (const calendar of ['jalali', 'gregorian', 'islamic-civil'] as const) {
    const state = dateCalendarState('2025-03-21', '2025-03-01', '2025-04-30', calendar, 'en');
    assert.equal(state.selected, '2025-03-21'); assert.equal(state.message, undefined);
    assert.equal(state.min, '2025-03-01'); assert.equal(state.max, '2025-04-30');
    assert.equal(dateCalendarState('2025-03-01', '2025-03-01', '2025-04-30', calendar).selected, '2025-03-01');
    assert.equal(dateCalendarState('2025-05-01', '2025-03-01', '2025-04-30', calendar).selected, null);
  }
  assert.equal(dateCalendarState(null, 'bad', undefined).invalidBounds, true);
  assert.equal(dateCalendarState(null, '2025-04-01', '2025-03-01').invalidBounds, true);
  assert.ok(dateCalendarState('2025-02-31').message);
});

test('actions preserve first unique IDs and localize busy state', () => {
  const actions = [{id: 'save', label: 'Save'}, {id: 'save', label: 'Duplicate'}, {id: '', label: 'Empty'}, {id: 'cancel', label: 'Cancel'}];
  assert.deepEqual(actionBarItems(actions).map(item => item.label), ['Save', 'Cancel']);
  assert.equal(actionBarText('en').busy, 'Working…');
  assert.equal(actionBarText('fa').title, 'عملیات');
});

test('disabled action groups can retain the current focus without adding Tab stops', async () => {
  const props = {actions: [{id: 'save', label: 'Save'}], disabled: true, keepFocusWhenDisabled: true, locale: 'en'};
  const outputs = [renderToStaticMarkup(<BaftActionBar {...props} onAction={() => {}}/>),
    await renderToString(createSSRApp(() => h(VueActionBar, props)))];
  for (const html of outputs) {
    assert.match(html, /aria-disabled="true"/);
    assert.match(html, /tabindex="-1"/);
    assert.doesNotMatch(html, /<button[^>]*\sdisabled(?:[\s=>])/);
  }
});

test('server output renders visible dates, disabled actions and invalid bounds in React and Vue', async () => {
  const props = {value: '2025-03-21', min: '2025-03-01', max: '2025-04-30', calendar: 'gregorian' as const, locale: 'en' as const};
  const markup = renderToStaticMarkup(<BaftDateCalendar {...props}/>);
  assert.match(markup, /aria-pressed="true"/); assert.match(markup, /March 21, 2025/);
  assert.match(renderToStaticMarkup(<BaftDateCalendar min="bad" locale="en"/>), /allowed limits are invalid/);
  const actions = [{id: 'save', label: '<Save>', busy: true}];
  const bar = renderToStaticMarkup(<BaftActionBar actions={actions} onAction={() => {}} locale="en"/>);
  assert.match(bar, /aria-disabled="true"/); assert.match(bar, /&lt;Save&gt;/); assert.match(bar, /<small>Working…<\/small>/);
  assert.equal(renderToStaticMarkup(<BaftActionBar actions={[]} onAction={() => {}}/>), '');
  const vue = await renderToString(createSSRApp(() => h(VueDateCalendar, {...props, modelValue: props.value})));
  const vueBar = await renderToString(createSSRApp(() => h(VueActionBar, {actions, locale: 'en'})));
  assert.match(vue, /aria-pressed="true"/); assert.match(vueBar, /aria-disabled="true"/);
});
