import {test} from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {createEnvironmentInjector, runInInjectionContext} from '@angular/core';
import '@angular/compiler';
import {BaftPagination as RP, BaftProgressRing as RR, BaftSlider as RS, BaftSwitch as RW} from '../react';
import {BaftPagination as VP, BaftProgressRing as VR, BaftSlider as VS, BaftSwitch as VW} from '../vue';
import {BaftSliderComponent} from '../angular/slider';
import {BaftSwitchComponent} from '../angular/switch';
import {paginationModel} from '../shared/pagination';
import {sliderModel} from '../shared/slider';
import {progressRingModel} from '../shared/progress-ring';

test('pagination includes the current page and endpoints with bounded gaps', () => {
  assert.deepEqual(paginationModel(1, 0).items, []);
  assert.deepEqual(paginationModel(5, 20).items, [1, 'start-gap', 4, 5, 6, 'end-gap', 20]);
  assert.equal(paginationModel(99, 3).current, 3);
  assert.equal(paginationModel(-1, 3).previous, false);
  assert.equal(paginationModel(1, NaN).next, false);
  for (let total = 1; total <= 40; total++) for (let page = 1; page <= total; page++) for (let siblings = 0; siblings <= 2; siblings++) {
    const m = paginationModel(page, total, siblings);
    const numbers = m.items.filter((item): item is number => typeof item === 'number');
    assert.ok(numbers.includes(1) && numbers.includes(page) && numbers.includes(total));
    assert.deepEqual(numbers, [...new Set(numbers)].sort((a, b) => a - b));
    assert.ok(m.items.length <= 11);
  }
});

test('slider snaps to valid steps and progress handles unknown or invalid values', () => {
  assert.equal(sliderModel(.3, 0, 1, .1, 'en').value, .3);
  assert.equal(sliderModel(1000000000000001, 1000000000000000, 1000000000000005, 1).value, 1000000000000001);
  assert.equal(sliderModel(11, 0, 10, 3).value, 9);
  assert.equal(sliderModel(-20, -10, 10, 5).value, -10);
  assert.equal(sliderModel(NaN, 2, 8, 0).value, 2);
  assert.equal(sliderModel(10, 8, 2).value, 8);
  assert.equal(progressRingModel(null, 100, 'en').text, 'In progress');
  assert.equal(progressRingModel(200, 100, 'en').text, '100%');
  assert.equal(progressRingModel(1, 0).fraction, null);
});

test('React and Vue render labeled native controls and accessible progress', async () => {
  const react = renderToStaticMarkup(<><RW label="Alerts" checked/><RS label="Volume" value={35} step={5} locale="en"/>
    <RP page={2} totalPages={10} locale="en"/><RR label="Upload" value={25} locale="en"/></>);
  const vue = await renderToString(createSSRApp({render: () => h('div', [h(VW, {label: 'Alerts', modelValue: true}),
    h(VS, {label: 'Volume', modelValue: 35, step: 5, locale: 'en'}), h(VP, {page: 2, totalPages: 10, locale: 'en'}),
    h(VR, {label: 'Upload', value: 25, locale: 'en'})])}));
  for (const html of [react, vue]) {
    assert.match(html, /type="checkbox" role="switch"/);
    assert.match(html, /type="range"[^>]*value="35"/);
    assert.match(html, /aria-current="page"/);
    assert.match(html, /role="progressbar"[^>]*aria-valuenow="25"/);
    assert.match(html, /25%/);
  }
  const unknown = renderToStaticMarkup(<RR label="Upload" locale="en"/>);
  assert.doesNotMatch(unknown, /aria-valuenow/);
});

test('Angular form writes and disabled state do not emit user changes', () => {
  const injector = createEnvironmentInjector([], null!);
  try { runInInjectionContext(injector, () => {
    const changes: unknown[] = [];
    const toggle = new BaftSwitchComponent(), slider = new BaftSliderComponent();
    toggle.registerOnChange(value => changes.push(value)); slider.registerOnChange(value => changes.push(value));
    toggle.writeValue(true); slider.writeValue(35); toggle.setDisabledState(true); slider.setDisabledState(true);
    toggle.writeValue(null); slider.writeValue(null);
    assert.deepEqual(changes, []);
  }); } finally { injector.destroy(); }
});
