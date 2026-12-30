import {test} from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {APP_ID, DOCUMENT, createEnvironmentInjector, runInInjectionContext} from '@angular/core';
import '@angular/compiler';
import {BaftAlert as RA, BaftSegmentedControl as RS, BaftTagInput as RT, BaftTooltip as RH} from '../react';
import {BaftAlert as VA, BaftSegmentedControl as VS, BaftTagInput as VT, BaftTooltip as VH} from '../vue';
import {BaftSegmentedControlComponent} from '../angular/segmented-control';
import {BaftTagInputComponent} from '../angular/tag-input';
import {addTags, tagLabels} from '../shared/tag-input';
import {segmentOptions} from '../shared/segments';

test('tags normalize and deduplicate, preserve rejected input, and respect limits', () => {
  assert.deepEqual(addTags(['One'], ' one, Two، Three\nFour ', 3), {
    tags: ['One', 'Two', 'Three'], remainder: 'one, Four', issue: 'limit',
  });
  assert.deepEqual(addTags([], ' e\u0301, é,  ', 3), {tags: ['é'], remainder: 'é', issue: 'duplicate'});
  assert.deepEqual(addTags([], 'x', 0), {tags: [], remainder: 'x', issue: 'limit'});
  assert.equal(tagLabels('fa-IR').add, 'افزودن');
  assert.equal(tagLabels('en').add, 'Add');
});

test('segments keep the first option for each value', () => {
  assert.deepEqual(segmentOptions([{value: 'a', label: 'A'}, {value: 'a', label: 'Again'}, {value: 'b', label: 'B', disabled: true}]),
    [{value: 'a', label: 'A'}, {value: 'b', label: 'B', disabled: true}]);
});

test('React and Vue render semantic alerts, radio groups, tags and tooltip triggers', async () => {
  const options = [{value: 'a', label: 'A'}, {value: 'b', label: 'B', disabled: true}];
  const react = renderToStaticMarkup(<><RA title="Warning" message="Delayed" tone="warning" urgent onDismiss={() => {}} dismissLabel="Close"/>
    <RS label="Period" value="a" options={options}/><RT label="Tags" value={['Shipping']} locale="en"/>
    <RH label="Help" text="Details"/></>);
  const vue = await renderToString(createSSRApp({render: () => h('div', [
    h(VA, {title: 'Warning', message: 'Delayed', tone: 'warning', urgent: true, dismissible: true, dismissLabel: 'Close'}),
    h(VS, {label: 'Period', modelValue: 'a', options}), h(VT, {label: 'Tags', modelValue: ['Shipping'], locale: 'en'}),
    h(VH, {label: 'Help', text: 'Details'}),
  ])}));
  for (const html of [react, vue]) {
    assert.match(html, /role="alert"/);
    assert.match(html, /type="radio"[^>]*checked/);
    assert.match(html, /type="radio"[^>]*disabled/);
    assert.match(html, /Remove Shipping/);
    assert.match(html, /aria-label="Help"/);
    assert.match(html, /aria-label="Close"/);
    assert.equal((html.match(/<svg aria-hidden="true" focusable="false"/g) ?? []).length, 3, 'Icon buttons use decorative glyphs');
    assert.match(html, /role="tooltip"[^>]*hidden|hidden[^>]*role="tooltip"/);
  }
});

test('Angular form writes and disabled state do not emit user changes', () => {
  const injector = createEnvironmentInjector([{provide: APP_ID, useValue: 'ng'}, {provide: DOCUMENT, useValue: {} as Document}], null!);
  try { runInInjectionContext(injector, () => {
    const changes: unknown[] = [];
    const segments = new BaftSegmentedControlComponent(), tags = new BaftTagInputComponent();
    segments.registerOnChange(value => changes.push(value)); tags.registerOnChange(value => changes.push(value));
    segments.writeValue('a'); tags.writeValue(['a']); segments.setDisabledState(true); tags.setDisabledState(true);
    segments.writeValue(null); tags.writeValue(null);
    assert.deepEqual(changes, []);
    let touched = 0;
    tags.registerOnTouched(() => {touched++;});
    const touch = (tags as unknown as {touch(event: FocusEvent): void}).touch.bind(tags);
    const child = {}, root = {contains: (node: unknown) => node === child};
    touch({currentTarget: root, relatedTarget: child} as unknown as FocusEvent);
    touch({currentTarget: root, relatedTarget: null} as unknown as FocusEvent);
    assert.equal(touched, 1, 'Only leaving the complete tag input marks the form touched');
  }); } finally { injector.destroy(); }
});
