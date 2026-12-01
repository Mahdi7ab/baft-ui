import assert from 'node:assert/strict';
import test from 'node:test';
import {normalizeProgress} from '../shared/feedback/progress';

test('missing or nonfinite values leave native progress indeterminate even with a valid max', () => {
  for (const value of [undefined, null, NaN, Infinity, -Infinity]) {
    assert.equal(normalizeProgress(value), null);
    assert.equal(normalizeProgress(value, 100), null);
  }
});

test('an invalid maximum leaves even zero progress indeterminate', () => {
  for (const max of [0, -0, -1, NaN, Infinity, -Infinity]) {
    assert.equal(normalizeProgress(0, max), null);
    assert.equal(normalizeProgress(1, max), null);
  }
});

test('finite values use native units, default max to one and clamp at both boundaries', () => {
  assert.deepEqual(normalizeProgress(0), {value: 0, max: 1});
  assert.deepEqual(normalizeProgress(0.25), {value: 0.25, max: 1});
  assert.deepEqual(normalizeProgress(2), {value: 1, max: 1});
  assert.deepEqual(normalizeProgress(-3, 10), {value: 0, max: 10});
  assert.deepEqual(normalizeProgress(2.5, 10), {value: 2.5, max: 10});
  assert.deepEqual(normalizeProgress(4, 0.5), {value: 0.5, max: 0.5});
});
