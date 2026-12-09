import assert from 'node:assert/strict';
import test from 'node:test';
import {formatExactAmount, parseExactAmount} from '../shared/money/exact-amount';

const policy = {unit: 'USD', scale: 2};
const amount = (minorUnits: string) => ({unit: 'USD', scale: 2, minorUnits});

test('exact amounts retain localized and large amounts without floating point or implied conversion', () => {
  for (const [raw, minorUnits] of [['۱۲۳٬۴۵۶٫۷۵', '12345675'], ['١٬٢٣٤٫٥', '123450'],
    ['9,007,199,254,740,993.01', '900719925474099301'], ['000.00', '0'], ['1', '100']]) {
    assert.deepEqual(parseExactAmount(raw, policy), {kind: 'valid', amount: amount(minorUnits)});
  }
  assert.equal(formatExactAmount(amount('900719925474099301'), policy), '9007199254740993.01');
  assert.equal(formatExactAmount(amount('5'), policy), '0.05');
  assert.equal(formatExactAmount(amount('100'), {unit: 'IRR', scale: 2}), null);
  assert.equal(formatExactAmount(amount('100'), {...policy, scale: 0}), null);
});

test('drafts, policy errors and invalid amounts never produce a submittable amount', () => {
  assert.deepEqual(parseExactAmount(' ', policy), {kind: 'empty'});
  assert.deepEqual(parseExactAmount('12.', policy), {kind: 'incomplete'});
  assert.deepEqual(parseExactAmount('−', {...policy, allowNegative: true}), {kind: 'incomplete'});
  for (const [raw, error] of [['-250', 'negative'], ['12.3.4', 'syntax'], ['12,34', 'syntax'], ['1,234٫50', 'syntax'],
    ['2e5', 'syntax'], ['1.001', 'precision'], ['1'.repeat(38), 'range']]) {
    assert.deepEqual(parseExactAmount(raw, policy), {kind: 'invalid', error});
  }
  assert.deepEqual(parseExactAmount('1', {...policy, scale: -1}), {kind: 'invalid', error: 'policy'});
  assert.deepEqual(parseExactAmount('1.0', {unit: 'IRR', scale: 0}), {kind: 'invalid', error: 'precision'});
  assert.deepEqual(parseExactAmount('−0.01', {...policy, allowNegative: true}), {kind: 'valid', amount: amount('-1')});
  assert.equal(formatExactAmount(amount('01'), policy), null);
  assert.equal(formatExactAmount(amount('-1'), policy), null);
});
