import test from 'node:test';
import assert from 'node:assert/strict';
import { choices, readValue, writeValue, selectPart } from '../shared/calendar';

test('Nowruz, leap Esfand and Gregorian leap day round trip without local dates', () => {
  for (const [iso, parts] of [['2024-03-20', [1403,1,1]], ['2025-03-20', [1403,12,30]], ['2025-03-21', [1404,1,1]], ['2024-02-29', [1402,12,10]]] as const) {
    assert.deepEqual(readValue('date', iso), parts);
    assert.equal(writeValue('date', parts), iso);
  }
  assert.equal(writeValue('date', [1402,12,30]), null);
  assert.deepEqual(selectPart('date', [1403,12,30], 0, '1404'), [1404,12,29]);
  for (const invalid of ['2023-02-29','2024-02-30','2024-13-01','2024-01-01T00:00:00Z','2024-1-1',new Date()])
    assert.deepEqual(readValue('date', invalid), [null,null,null]);
});
test('24-hour storage is canonical or empty', () => {
  for (const value of ['00:00','12:04','23:59']) assert.equal(writeValue('time', readValue('time', value)), value);
  for (const value of ['24:00','09:60','9:00','۱۲:۰۴','09:30:00']) assert.equal(writeValue('time', readValue('time', value)), null);
});

test('Gregorian picker follows the century leap rule; civil Hijri follows its own month lengths', () => {
  assert.equal(writeValue('date', [1900,2,29], 'gregorian'), null);
  assert.equal(writeValue('date', [2000,2,29], 'gregorian'), '2000-02-29');
  assert.deepEqual(selectPart('date', [2000,2,29], 0, '2001', 'gregorian'), [2001,2,28]);
  for (const [iso, parts] of [
    ['2024-07-07', [1445,12,30]], ['2024-07-08', [1446,1,1]], ['2025-03-20', [1446,9,20]],
    ['2025-06-26', [1446,12,29]], ['2025-06-27', [1447,1,1]],
  ] as const) {
    assert.deepEqual(readValue('date', iso, 'islamic-civil'), parts);
    assert.equal(writeValue('date', parts, 'islamic-civil'), iso);
  }
  assert.equal(writeValue('date', [1446,12,30], 'islamic-civil'), null);
  assert.equal(writeValue('date', [1446,2,30], 'islamic-civil'), null);
});

test('all displays round-trip the exact original civil window and offer only days inside it', () => {
  const start = writeValue('date', [1200,1,1])!;
  const end = writeValue('date', [1599,12,29])!;
  const last = writeValue('date', [1599,12,30]) ?? end;
  const day = 86_400_000;
  const before = new Date(Date.parse(start) - day).toISOString().slice(0,10);
  const after = new Date(Date.parse(last) + day).toISOString().slice(0,10);
  for (const calendar of ['jalali', 'gregorian', 'islamic-civil'] as const) {
    const firstParts = readValue('date', start, calendar), lastParts = readValue('date', last, calendar);
    assert.equal(writeValue('date', firstParts, calendar), start);
    assert.equal(writeValue('date', lastParts, calendar), last);
    assert.deepEqual(readValue('date', before, calendar), [null,null,null]);
    assert.deepEqual(readValue('date', after, calendar), [null,null,null]);
    const [, firstMonth, firstDay] = firstParts, [, lastMonth, lastDay] = lastParts;
    assert.equal(choices('date', firstParts, 1, calendar)[0], firstMonth);
    assert.equal(choices('date', firstParts, 2, calendar)[0], firstDay);
    assert.equal(choices('date', lastParts, 1, calendar).at(-1), lastMonth);
    assert.equal(choices('date', lastParts, 2, calendar).at(-1), lastDay);
  }
});
