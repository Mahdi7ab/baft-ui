import {test} from 'node:test';
import assert from 'node:assert/strict';
import {feedbackLabels, feedbackNumber} from '../shared/feedback/pattern-labels';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {ConfirmDialog as ReactConfirm} from '../react/patterns/confirm-dialog';
import {ConfirmDialog as VueConfirm} from '../vue/feedback/patterns';

test('feedback labels default to Persian and provide the same keys in English', () => {
  assert.equal(feedbackLabels().close, 'بستن');
  assert.equal(feedbackLabels('en').close, 'Close');
  assert.deepEqual(Object.keys(feedbackLabels('en')).sort(), Object.keys(feedbackLabels('fa')).sort());
});

test('feedback numbers use the selected language', () => {
  assert.equal(feedbackNumber(1234.5, 'en'), '1,234.5');
  assert.notEqual(feedbackNumber(1234.5, 'fa'), feedbackNumber(1234.5, 'en'));
});

test('confirmation tables and actions follow the selected language in React and Vue', async () => {
  const data = {
    title: 'Review changes', message: 'Continue?', thresholdPercent: 12.5,
    codeChanges: [{productId: 1, productName: 'Paper', newCode: 'P-2'}],
    priceWarnings: [{id: 1, name: 'Paper', oldPrice: '10', newPrice: '12', increasePercent: 20}],
  };
  for (const locale of ['en', 'fa'] as const) {
    const labels = feedbackLabels(locale);
    const react = renderToStaticMarkup(React.createElement(ReactConfirm, {data, locale, onResult: () => {}}));
    const vue = await renderToString(createSSRApp({render: () => h(VueConfirm, {data, locale})}));
    for (const html of [react, vue]) {
      for (const label of [labels.codeChanges, labels.priceWarnings, labels.noCode, labels.cancel, labels.confirm]) {
        assert.ok(html.includes(label), label);
      }
      assert.ok(html.includes(`lang="${locale}"`));
      assert.ok(html.includes(`${feedbackNumber(20, locale)}${labels.percent}`));
    }
  }
});
