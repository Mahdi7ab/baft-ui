import assert from 'node:assert/strict';
import {test} from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {sparklineModel, sparklineText} from '../shared/sparkline';
import {numberStepperModel, numberStepperText} from '../shared/number-stepper';
import {copyButtonLabels, copyText} from '../shared/clipboard';
import {BaftSparkline as ReactSparkline} from '../react/sparkline';
import {BaftNumberStepper as ReactStepper} from '../react/number-stepper';
import {BaftCopyButton as ReactCopy} from '../react/copy-button';
import {BaftSparkline as VueSparkline} from '../vue/display/sparkline';
import {BaftNumberStepper as VueStepper} from '../vue/number-stepper';
import {BaftCopyButton as VueCopy} from '../vue/display/copy-button';

test('sparkline preserves gaps, finite ranges, singleton points and localized summaries', () => {
  const model = sparklineModel([2, 4, null, 3, NaN, 1, 5, Infinity]);
  assert.equal(model.count, 5);
  assert.deepEqual([model.min, model.max, model.last, model.trend], [1, 5, 5, 'up']);
  assert.equal((model.path.match(/M/g) ?? []).length, 3);
  assert.equal(model.dots.length, 1);
  assert.deepEqual(sparklineModel([7]).dots, [{x: 80, y: 22}]);
  assert.equal(sparklineModel([3, 3]).path, 'M3 22 L157 22');
  assert.equal(sparklineModel([null, NaN, Infinity]).count, 0);
  assert.doesNotMatch(sparklineModel([-Number.MAX_VALUE, Number.MAX_VALUE]).path, /NaN|Infinity/);
  assert.equal(sparklineModel([4, -1]).trend, 'down');
  assert.match(sparklineText(model, 'en').summary, /Latest 5, minimum 1, maximum 5, trend increasing/);
  assert.match(sparklineText(model, 'fa').summary, /آخرین مقدار/);
  assert.match(sparklineText(sparklineModel([]), 'en').summary, /No data/);
});

test('number stepper clamps and handles decimal steps and invalid configuration', () => {
  assert.deepEqual(numberStepperModel(0.2, 0, 0.3, 0.1), {current: 0.2, previous: 0.1, next: 0.3});
  assert.deepEqual(numberStepperModel(10, 0, 5, 2), {current: 5, previous: 3, next: 5});
  assert.deepEqual(numberStepperModel(-5, 0, 5, 2), {current: 0, previous: 0, next: 2});
  assert.deepEqual(numberStepperModel(NaN, NaN, NaN, -1), {current: 0, previous: 0, next: 1});
  assert.deepEqual(numberStepperModel(5, 10, 3, 1), {current: 10, previous: 10, next: 10});
  assert.equal(numberStepperModel(1000000000000000).next, 1000000000000001);
  assert.equal(numberStepperModel(0.1, 0, undefined, 0.2).next, 0.3);
  assert.equal(numberStepperModel(0.1234567890123456, 0, undefined, 1e-16).next, 0.1234567890123457);
  assert.equal(numberStepperModel(Number.MAX_VALUE).next, Number.MAX_VALUE);
  assert.equal(numberStepperText(2, 'Quantity', 'en').increase, 'Increase Quantity');
  assert.equal(numberStepperText(2, 'تعداد', 'fa').decrease, 'کاهش تعداد');
});

test('clipboard reports success, denial and unsupported environments', async () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  try {
    let copied = '';
    Object.defineProperty(globalThis, 'navigator', {configurable: true, value: {clipboard: {writeText: async (text: string) => {copied = text;}}}});
    assert.equal(await copyText('ORD-1042'), true);
    assert.equal(copied, 'ORD-1042');
    Object.defineProperty(globalThis, 'navigator', {configurable: true, value: {clipboard: {writeText: async () => {throw Error('denied');}}}});
    assert.equal(await copyText('text'), false);
    Object.defineProperty(globalThis, 'navigator', {configurable: true, value: {}});
    assert.equal(await copyText('text'), false);
    assert.equal(copyButtonLabels('en').failed, 'Copy failed.');
    assert.equal(copyButtonLabels('fa').copy, 'کپی');
  } finally {
    if (original) Object.defineProperty(globalThis, 'navigator', original);
    else Reflect.deleteProperty(globalThis, 'navigator');
  }
});

test('React and Vue render equivalent accessible compact controls', async () => {
  const values = [1, null, 3];
  const react = renderToStaticMarkup(<>
    <ReactSparkline label="Visits" values={values} locale="en"/>
    <ReactStepper label="Quantity" value={0} min={0} max={2} name="quantity" locale="en" onValueChange={() => {}}/>
    <ReactCopy text="ID" locale="en"/>
  </>);
  const vue = await renderToString(createSSRApp({render: () => h('div', [
    h(VueSparkline, {label: 'Visits', values, locale: 'en'}),
    h(VueStepper, {label: 'Quantity', modelValue: 0, min: 0, max: 2, name: 'quantity', locale: 'en'}),
    h(VueCopy, {text: 'ID', locale: 'en'}),
  ])}));
  for (const html of [react, vue]) {
    assert.match(html, /Latest 3, minimum 1, maximum 3, trend increasing/);
    assert.match(html, /aria-label="Decrease Quantity"/);
    assert.match(html, /aria-disabled="true"/);
    assert.match(html, /name="quantity"/);
    assert.match(html, /role="status"/);
    assert.match(html, /aria-live="polite"/);
    assert.match(html, /type="button"/);
  }
});
