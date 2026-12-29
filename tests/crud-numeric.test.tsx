import React from 'react';
import { renderToStaticMarkup as html } from 'react-dom/server';
import test from 'node:test';
import assert from 'node:assert/strict';
import { GroupedNumberInput, PriceInput } from '../react/crud';
import { formatGroupedNumber, normalizeNumericInput, restoreNumericCaret } from '../shared/crud/numeric-format';

test('grouping preserves localized digits, fractional edits, sign and null', () => {
  assert.deepEqual(normalizeNumericInput('-۱۲٬٣٤٥٫۶۰'), {display: '-12,345.60', value: -12345.6});
  assert.deepEqual(normalizeNumericInput('1٫'), {display: '1.', value: 1});
  assert.deepEqual(normalizeNumericInput('-'), {display: '-', value: null});
  assert.deepEqual(normalizeNumericInput('-۴', {allowNegative: false}), {display: '4', value: 4});
  let caret: number | undefined;
  restoreNumericCaret({value: '1,234.5', setSelectionRange: (n: number) => caret = n}, '۱۲۳۴٫۵', 5);
  assert.equal(caret, 6);
});
test('numeric controls expose grouped text, decimal keyboard and native attributes', () => {
  for (const Control of [GroupedNumberInput, PriceInput]) {
    const markup = html(<Control aria-label="Quantity" className="custom-field" disabled value={12345.5} onValueChange={() => {}} />);
    for (const part of ['12,345.5', 'disabled', 'inputMode="decimal"', 'aria-label="Quantity"', 'class="bf-input custom-field"']) assert.ok(markup.includes(part));
  }
});

test('model writes do not reinterpret the exponent in small decimal values as digits', () => {
  assert.equal(formatGroupedNumber(1e-7), '0.0000001');
  assert.equal(formatGroupedNumber(Infinity), '');
});
