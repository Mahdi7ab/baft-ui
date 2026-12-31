import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {colorContrastModel, normalizeHexColor} from '../shared/color-contrast';
import {lollipopModel} from '../shared/lollipop-chart';
import {BaftColorContrast, BaftLollipopChart} from '../react';
import {BaftColorContrast as VueContrast, BaftLollipopChart as VueLollipop} from '../vue';
import {BaftColorPicker} from '../react/entry-controls';

test('opaque hex contrast uses WCAG thresholds before truncating the display', () => {
  assert.equal(normalizeHexColor(' #a3f '), '#AA33FF');
  for (const color of ['red', '#1234', '#12345678', '123456', null]) assert.equal(normalizeHexColor(color), null);
  const blackWhite = colorContrastModel('#000', '#fff', 'en');
  assert.equal(blackWhite.valid, true);
  if (!blackWhite.valid) return;
  assert.equal(blackWhite.ratio, 21);
  assert.equal(blackWhite.displayRatio, '21.00');
  assert.deepEqual(blackWhite.normal, {aa: true, aaa: true});
  const borderline = colorContrastModel('#777777', '#FFFFFF', 'en');
  assert.equal(borderline.valid, true);
  if (!borderline.valid) return;
  assert.equal(borderline.displayRatio, '4.47');
  assert.deepEqual(borderline.normal, {aa: false, aaa: false});
  assert.deepEqual(borderline.large, {aa: true, aaa: false});
  const same = colorContrastModel('#abc', '#aabbcc', 'en');
  assert.ok(same.valid && same.ratio === 1 && !same.large.aa);
  assert.equal(colorContrastModel('#fff8', '#000').valid, false);
});

test('lollipop scales include zero, preserve order and handle extreme values', () => {
  const m = lollipopModel([{label: 'South', value: -10}, {label: 'West', value: 0}, {label: 'North', value: 30}], 'en');
  assert.equal(m.error, null);
  assert.deepEqual([m.min, m.max, m.zero], ['-10', '30', 25]);
  assert.deepEqual(m.rows?.map(({start, width, end}) => [start, width, end]), [[0, 25, 0], [25, 0, 25], [25, 75, 100]]);
  assert.equal(lollipopModel([{label: 'Zero', value: 0}]).zero, 50);
  const extreme = lollipopModel([{label: 'Low', value: -Number.MAX_VALUE}, {label: 'High', value: Number.MAX_VALUE}]);
  assert.equal(extreme.zero, 50);
  assert.deepEqual(extreme.rows?.map(row => row.end), [0, 100]);
  assert.ok(lollipopModel([]).error);
  for (const value of [NaN, Infinity, -Infinity]) assert.ok(lollipopModel([{label: 'Invalid', value}]).error);
  assert.ok(lollipopModel([{label: ' ', value: 1}]).error);
});

test('React and Vue expose readable results and hide decorative graphics', async () => {
  const color = {label: 'Contrast', foreground: '#777', background: '#fff', locale: 'en'};
  const chart = {label: 'Sales', locale: 'en', points: [{label: 'South', value: -10}, {label: 'North', value: 30}]};
  for (const html of [renderToStaticMarkup(<BaftColorContrast {...color}/>),
    await renderToString(createSSRApp(() => h(VueContrast, color)))]) {
    assert.match(html, /aria-label="Text contrast requirements"/);
    assert.match(html, /4\.47:1/); assert.match(html, /Normal text/); assert.match(html, /Fail/);
    assert.match(html, /aria-hidden="true"/);
  }
  for (const html of [renderToStaticMarkup(<BaftLollipopChart {...chart}/>),
    await renderToString(createSSRApp(() => h(VueLollipop, chart)))]) {
    assert.match(html, /South/); assert.match(html, /-10/); assert.match(html, /Scale/);
    assert.match(html, /bf-lollipop__track" aria-hidden="true"/);
  }
  assert.match(renderToStaticMarkup(<BaftColorContrast {...color} foreground="invalid"/>), /Enter two/);
});

test('palette swatches expose visible hex labels while retaining their accessible names', () => {
  const html = renderToStaticMarkup(<BaftColorPicker label="Color" value="#2563EB" locale="en" palette={['#2563EB', '#fff']}/>);
  assert.match(html, /aria-label="Select color #2563EB"/);
  assert.match(html, /<bdi aria-hidden="true">#2563EB<\/bdi>/);
  assert.match(html, /<bdi aria-hidden="true">#FFFFFF<\/bdi>/);
});
