import {dateEdges, dateMonthLength, readDate, writeDate, type BaftCalendar} from './systems';

/** Move by calendar months, keeping the day when possible and respecting the civil window. */
export function shiftCalendarMonth(system: BaftCalendar, iso: string, delta: number): string | null {
  const parts = readDate(system, iso);
  if (!parts || !Number.isSafeInteger(delta)) return null;
  const [year, month, day] = parts;
  const index = year * 12 + month - 1 + delta;
  if (!Number.isSafeInteger(index)) return null;
  const targetYear = Math.floor(index / 12);
  const targetMonth = index - targetYear * 12 + 1;
  const {first, last} = dateEdges(system);
  if (targetYear < first[0] || (targetYear === first[0] && targetMonth < first[1])) return writeDate(system, ...first);
  if (targetYear > last[0] || (targetYear === last[0] && targetMonth > last[1])) return writeDate(system, ...last);
  const minDay = targetYear === first[0] && targetMonth === first[1] ? first[2] : 1;
  const maxDay = targetYear === last[0] && targetMonth === last[1]
    ? last[2] : dateMonthLength(system, targetYear, targetMonth);
  return writeDate(system, targetYear, targetMonth, Math.max(minDay, Math.min(day, maxDay)));
}
