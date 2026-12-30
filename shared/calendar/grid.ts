import {dateEdges, dateMonthLength, dateMonthName, readDate, writeDate, type BaftCalendar, type BaftCalendarLocale} from './systems';
import {optionText, readValue, writeValue, type Parts} from './index';
import {encode, fields, isRange, options, rangeUnit, type CalendarKind, type limits} from './composition';
import {shiftCalendarMonth} from './navigation';

type Bounds = ReturnType<typeof limits>;
const DAY = 86_400_000;
const stamp = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
const isoAt = (ms: number) => new Date(ms).toISOString().slice(0, 10);
export function localToday() {
  const now = new Date();
  return isoAt(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
}
export const clampDate = (iso: string, min: string, max: string) => iso < min ? min : iso > max ? max : iso;

/** Date fields start at 0, and at 3 or 5 for the end of a range. */
export function dateOffsets(kind: CalendarKind): readonly number[] {
  if (kind === 'time' || kind === 'timerange') return [];
  return kind === 'range' ? [0, 3] : kind === 'datetimerange' ? [0, 5] : [0];
}
export function selectedDate(parts: Parts, offset: number, calendar: BaftCalendar) {
  return writeValue('date', parts.slice(offset, offset + 3), calendar);
}
export function dateBounds(kind: CalendarKind, parts: Parts, offset: number, bounds: Bounds) {
  const {first, last} = dateEdges(bounds.calendar);
  let min = bounds.lo?.text.slice(0, 10) ?? writeDate(bounds.calendar, ...first)!;
  let max = bounds.hi?.text.slice(0, 10) ?? writeDate(bounds.calendar, ...last)!;
  if (isRange(kind)) {
    const other = selectedDate(parts, offset === 0 ? (kind === 'range' ? 3 : 5) : 0, bounds.calendar);
    if (other && offset === 0 && other < max) max = other;
    if (other && offset !== 0 && other > min) min = other;
  }
  return {min, max};
}
export function pickDate(kind: CalendarKind, parts: Parts, offset: number, iso: string, bounds: Bounds): Parts {
  const date = readDate(bounds.calendar, iso), range = dateBounds(kind, parts, offset, bounds);
  if (bounds.invalid || !date || !dateOffsets(kind).includes(offset) || iso < range.min || iso > range.max) return parts;
  const next = parts.slice();
  next.splice(offset, 3, ...date);
  // A new day can invalidate an existing time at a bound. Keep the date and
  // ask for the remaining time instead of guessing a replacement.
  let invalidSuffix = false;
  for (const field of fields(kind)) {
    const i = field.offset + field.index;
    if (i < offset + 3 || (isRange(kind) && i >= (offset === 0 ? (kind === 'range' ? 3 : 5) : next.length))) continue;
    if (invalidSuffix || (next[i] != null && !options(kind, next, field, bounds).includes(next[i]!))) {
      next[i] = null;
      invalidSuffix = true;
    }
  }
  return next;
}

const weekdays = {
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  fa: ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'],
};
const shortDays = {en: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'], fa: ['ی', 'د', 'س', 'چ', 'پ', 'ج', 'ش']};
export function calendarGrid(calendar: BaftCalendar, active: string, min: string, max: string, locale?: BaftCalendarLocale) {
  const [year, month] = readDate(calendar, active)!;
  const weekStart = calendar === 'gregorian' ? 0 : 6, lang = locale === 'en' ? 'en' : 'fa';
  const dates = Array.from({length: dateMonthLength(calendar, year, month)}, (_, i) => writeDate(calendar, year, month, i + 1));
  const first = dates.findIndex(Boolean);
  const pad = (new Date(stamp(dates[first]!) - first * DAY).getUTCDay() - weekStart + 7) % 7;
  const cells = [...Array<null>(pad).fill(null), ...dates.map((iso, i) => iso && ({
    iso, number: optionText('date', 2, i + 1, calendar, locale),
    label: formatDate(iso, calendar, locale), disabled: iso < min || iso > max,
  }))];
  while (cells.length % 7) cells.push(null);
  return {
    year, month, weekStart,
    weekdays: Array.from({length: 7}, (_, i) => {
      const day = (weekStart + i) % 7;
      return {name: weekdays[lang][day], short: shortDays[lang][day]};
    }),
    rows: Array.from({length: cells.length / 7}, (_, i) => cells.slice(i * 7, i * 7 + 7)),
  };
}
export function formatDate(iso: string, calendar: BaftCalendar, locale?: BaftCalendarLocale) {
  const [year, month, day] = readDate(calendar, iso)!;
  const number = (n: number) => optionText('date', 2, n, calendar, locale);
  const monthName = dateMonthName(calendar, month, locale);
  return locale === 'en' ? `${monthName} ${day}, ${year}` : `${number(day)} ${monthName} ${number(year)}`;
}
export function moveCalendarDate(calendar: BaftCalendar, active: string, key: string, shift: boolean, rtl: boolean, min: string, max: string) {
  const weekStart = calendar === 'gregorian' ? 0 : 6;
  let next: string | null;
  if (key === 'PageUp' || key === 'PageDown') {
    next = shiftCalendarMonth(calendar, active, (key === 'PageUp' ? -1 : 1) * (shift ? 12 : 1));
  } else {
    if (shift) return null;
    const day = (new Date(stamp(active)).getUTCDay() - weekStart + 7) % 7;
    const delta = ({ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1, ArrowUp: -7, ArrowDown: 7,
      Home: -day, End: 6 - day} as Record<string, number>)[key];
    if (delta === undefined) return null;
    next = isoAt(stamp(active) + delta * DAY);
  }
  return next ? clampDate(next, min, max) : null;
}
export function changeCalendarPage(calendar: BaftCalendar, active: string, year: number, month: number, min: string, max: string) {
  const current = readDate(calendar, active)!;
  const delta = (year - current[0]) * 12 + month - current[1];
  return clampDate(shiftCalendarMonth(calendar, active, delta) ?? active, min, max);
}
export function dateSelectionText(parts: Parts, offset: number, calendar: BaftCalendar, locale?: BaftCalendarLocale) {
  const date = selectedDate(parts, offset, calendar);
  return date ? formatDate(date, calendar, locale) : null;
}
export const dateParts = (iso: string, calendar: BaftCalendar) => readValue('date', iso, calendar);
