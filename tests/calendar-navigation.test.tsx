import assert from 'node:assert/strict';
import test from 'node:test';
import {shiftCalendarMonth} from '../shared/calendar/navigation';
import {dateEdges, readDate, writeDate} from '../shared/calendar/systems';

test('calendar paging keeps the day where possible and clamps leap days in each calendar', () => {
  assert.equal(shiftCalendarMonth('gregorian', '2024-01-31', 1), '2024-02-29');
  assert.equal(shiftCalendarMonth('gregorian', '2024-02-29', 12), '2025-02-28');
  assert.equal(shiftCalendarMonth('gregorian', '2025-01-31', -1), '2024-12-31');
  assert.equal(shiftCalendarMonth('jalali', '2025-03-20', 1), '2025-04-19');
  assert.deepEqual(readDate('jalali', shiftCalendarMonth('jalali', '2025-03-20', -12)!), [1402, 12, 29]);
  const hijri = writeDate('islamic-civil', 1446, 1, 30)!;
  assert.deepEqual(readDate('islamic-civil', shiftCalendarMonth('islamic-civil', hijri, 1)!), [1446, 2, 29]);
  assert.equal(shiftCalendarMonth('gregorian', '2024-02-30', 1), null);
  assert.equal(shiftCalendarMonth('gregorian', '2024-01-01', 1.5), null);
});

test('calendar paging respects partial boundary years and months', () => {
  for (const system of ['jalali', 'gregorian', 'islamic-civil'] as const) {
    const {first, last} = dateEdges(system);
    const start = writeDate(system, ...first)!;
    const end = writeDate(system, ...last)!;
    assert.equal(shiftCalendarMonth(system, start, -1), start);
    assert.equal(shiftCalendarMonth(system, end, 1), end);
    assert.equal(shiftCalendarMonth(system, start, -12), start);
    assert.equal(shiftCalendarMonth(system, end, 12), end);
    for (const date of [shiftCalendarMonth(system, start, 1), shiftCalendarMonth(system, end, -1)]) {
      assert.ok(date && readDate(system, date));
    }
  }
});
