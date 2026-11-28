import test from 'node:test';
import assert from 'node:assert/strict';
import { readValue, writeValue, selectPart } from '../shared/calendar';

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
