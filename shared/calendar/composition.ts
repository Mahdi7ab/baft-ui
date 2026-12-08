import { choices, labels, optionText, readValue, selectPart, titles, writeValue, type BaftCalendar, type BaftCalendarLocale, type Parts, type PickerKind } from './index';

export type CalendarKind = PickerKind | 'range' | 'datetime';
export interface BaftDateRange { from: string; to: string }
export type CalendarValue = string | BaftDateRange;
export type Bound = string | null | undefined;
export const pickerTitles = { ...titles, range: 'بازه تاریخ', datetime: 'تاریخ و زمان' };
const englishTitles = {date: 'Date', time: 'Time', range: 'Date range', datetime: 'Date and time'};
const englishLabels = {date: ['Year', 'Month', 'Day'], time: ['Hour', 'Minute']};
const clearLabels = {
  en: {date: 'Clear date', time: 'Clear time', range: 'Clear date range', datetime: 'Clear date and time'},
  fa: {date: 'پاک کردن تاریخ', time: 'پاک کردن زمان', range: 'پاک کردن بازه تاریخ', datetime: 'پاک کردن تاریخ و زمان'},
};
export const pickerTitle = (kind: CalendarKind, locale?: BaftCalendarLocale) => (locale === 'en' ? englishTitles : pickerTitles)[kind];
export const pickerClearLabel = (kind: CalendarKind, locale?: BaftCalendarLocale) => clearLabels[locale === 'en' ? 'en' : 'fa'][kind];
const groups: Record<CalendarKind, readonly PickerKind[]> = {
  date: ['date'], time: ['time'], range: ['date', 'date'], datetime: ['date', 'time'],
};
export function fields(kind: CalendarKind, locale?: BaftCalendarLocale) {
  return groups[kind].flatMap((group, g) => (locale === 'en' ? englishLabels : labels)[group].map((label, i) => ({
    group, index: i, offset: g * 3, label: kind !== 'range' ? label : locale === 'en'
      ? `${g ? 'End' : 'Start'} ${label.toLowerCase()}` : `${label} ${g ? 'پایان' : 'آغاز'}`,
  })));
}
export type Field = ReturnType<typeof fields>[number];
export const fieldText = (field: Field, n: number, calendar?: BaftCalendar, locale?: BaftCalendarLocale) => optionText(field.group, field.index, n, calendar, locale);

export function encode(kind: CalendarKind, parts: Parts, calendar: BaftCalendar = 'jalali'): CalendarValue | null {
  if (kind === 'date' || kind === 'time') return writeValue(kind, parts, calendar);
  const from = writeValue('date', parts, calendar), to = writeValue(kind === 'range' ? 'date' : 'time', parts.slice(3), calendar);
  if (!from || !to) return null;
  return kind === 'datetime' ? `${from}T${to}` : from <= to ? {from, to} : null;
}
export function decode(kind: CalendarKind, value: unknown, calendar: BaftCalendar = 'jalali'): Parts {
  if (kind === 'date' || kind === 'time') return readValue(kind, value, calendar);
  const range = value as Partial<BaftDateRange> | null;
  const split = typeof value === 'string' ? value.split('T') : [];
  const parts = kind === 'range' ? [...readValue('date', range?.from, calendar), ...readValue('date', range?.to, calendar)]
    : [...readValue('date', split[0], calendar), ...readValue('time', split.length === 2 ? split[1] : null)];
  return encode(kind, parts, calendar) ? parts : parts.map(() => null);
}

// Bound comparisons operate only on validated fixed-width civil strings or their
// corresponding numeric selector prefixes. No Date is constructed from a date-time.
export function limits(kind: CalendarKind, min?: Bound, max?: Bound, requested?: BaftCalendar) {
  const calendar: BaftCalendar = kind !== 'time' && (requested === 'gregorian' || requested === 'islamic-civil') ? requested : 'jalali';
  const unit = kind === 'range' ? 'date' : kind;
  function parse(raw: Bound, end: boolean) {
    if (raw == null) return undefined;
    const text = unit === 'datetime' && raw.length === 10 ? `${raw}T${end ? '23:59' : '00:00'}` : raw;
    const parts = decode(unit, text, calendar);
    return encode(unit, parts, calendar) === text ? {text, parts} : null;
  }
  const lo = parse(min, false), hi = parse(max, true);
  return {calendar, lo, hi, invalid: lo === null || hi === null || !!(lo && hi && lo.text > hi.text)};
}
type Limits = ReturnType<typeof limits>;
export function validation(kind: CalendarKind, value: unknown, bounds: Limits) {
  if (bounds.invalid) return {calendarBounds: true};
  if (value == null || value === '') return null;
  const canonical = encode(kind, decode(kind, value, bounds.calendar), bounds.calendar);
  if (canonical == null) return { [{date:'isoDate',time:'time24',range:'dateRange',datetime:'localDateTime'}[kind]]: true };
  const from = typeof canonical === 'string' ? canonical : canonical.from;
  const to = typeof canonical === 'string' ? canonical : canonical.to;
  if (bounds.lo && from < bounds.lo.text) return {min: {min: bounds.lo.text, actual: from}};
  if (bounds.hi && to > bounds.hi.text) return {max: {max: bounds.hi.text, actual: to}};
  return null;
}
function comparePrefix(prefix: Parts, bound?: Parts) {
  if (!bound) return 0;
  for (let i = 0; i < prefix.length; i++) {
    if (prefix[i] == null) return 0;
    const diff = prefix[i]! - bound[i]!;
    if (diff) return diff;
  }
  return 0;
}
export function options(kind: CalendarKind, parts: Parts, f: Field, bounds: Limits) {
  if (bounds.invalid) return [];
  const available = choices(f.group, parts.slice(f.offset), f.index, bounds.calendar);
  let lo = bounds.lo?.parts, hi = bounds.hi?.parts;
  if (kind === 'range') {
    const other = parts.slice(f.offset ? 0 : 3, f.offset ? 3 : 6);
    if (writeValue('date', other, bounds.calendar)) {
      if (f.offset && (!lo || comparePrefix(other, lo) > 0)) lo = other;
      if (!f.offset && (!hi || comparePrefix(other, hi) < 0)) hi = other;
    }
  }
  if (!lo && !hi) return available;
  const prefix = parts.slice(kind === 'range' ? f.offset : 0, f.offset + f.index);
  return available.filter(n => comparePrefix([...prefix,n], lo) >= 0 && comparePrefix([...prefix,n], hi) <= 0);
}
export function edit(kind: CalendarKind, parts: Parts, index: number, raw: string, bounds: Limits): Parts {
  if (raw === '') return decode(kind, null, bounds.calendar);
  const list = fields(kind), f = list[index];
  if (!f || !options(kind, parts, f, bounds).includes(Number(raw))) return parts;
  const next = parts.slice();
  next.splice(f.offset, labels[f.group].length, ...selectPart(f.group, parts.slice(f.offset), f.index, raw, bounds.calendar).slice(0, labels[f.group].length));
  // Changing a more significant field may invalidate later selections. Preserve
  // the other range endpoint; ask for a new suffix rather than emitting a guess.
  for (const later of list.slice(index + 1)) {
    if (kind === 'range' && later.offset !== f.offset) break;
    const i = later.offset + later.index;
    if (next[i] != null && !options(kind, next, later, bounds).includes(next[i]!)) next[i] = null;
  }
  return next;
}
