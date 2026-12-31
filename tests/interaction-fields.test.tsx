import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {BaftImageCompare} from '../react/image-compare';
import {BaftCopyField} from '../react/copy-field';
import {BaftImageCompare as VueCompare} from '../vue/image-compare';
import {BaftCopyField as VueCopyField} from '../vue/copy-field';
import {compareLabels, comparePointerValue, compareValue} from '../shared/image-compare';

test('image comparison bounds values and follows the reading direction', () => {
  assert.deepEqual([-1, 0, 24.6, 100, 105, NaN].map(compareValue), [0, 0, 25, 100, 100, 50]);
  assert.equal(comparePointerValue(125, 100, 100, false), 25);
  assert.equal(comparePointerValue(125, 100, 100, true), 75);
  assert.equal(comparePointerValue(125, 100, 0, true), 50);
  assert.match(compareLabels('en-US').value(25, 'Before'), /Before, 25 percent/);
});

test('comparison images and copy fields have semantic labels in server-rendered adapters', async () => {
  const props = {label: 'Packaging', locale: 'en', before: {src: '/before.svg', alt: 'Open', label: 'Before'},
    after: {src: '/after.svg', alt: 'Sealed', label: 'After'}, defaultValue: 25};
  const compare = [renderToStaticMarkup(<BaftImageCompare {...props}/>),
    await renderToString(createSSRApp(() => h(VueCompare, props)))];
  for (const html of compare) {
    assert.match(html, /alt="Open"/); assert.match(html, /alt="Sealed"/);
    assert.match(html, /aria-valuetext="Before, 25 percent"/); assert.match(html, /type="range"/);
  }
  const fields = [renderToStaticMarkup(<BaftCopyField label="Order ID" value="ORD-42" locale="en"/>),
    await renderToString(createSSRApp(() => h(VueCopyField, {label: 'Order ID', value: 'ORD-42', locale: 'en'})))];
  for (const html of fields) {
    assert.match(html, /readonly/i); assert.match(html, /aria-label="Copy · Order ID"/);
    assert.match(html, /role="status"/);
  }
});
