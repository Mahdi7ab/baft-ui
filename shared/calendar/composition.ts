import { choices, labels, optionText, readValue, selectPart, titles, writeValue, type BaftCalendar, type BaftCalendarLocale, type Parts, type PickerKind } from './index';

export type CalendarKind = PickerKind | 'range' | 'datetime' | 'timerange' | 'datetimerange';
export interface BaftDateRange { from: string; to: string }
/** Local, minute-precision times in HH:mm format. The end must follow the start. */
export type BaftTimeRange = BaftDateRange;
/** Gregorian local date-times in YYYY-MM-DDTHH:mm format, without a time zone. */
export type BaftDateTimeRange = BaftDateRange;
export type CalendarValue = string | BaftDateRange;
export type Bound = string | null | undefined;
export const pickerTitles = { ...titles, range: 'بازه تاریخ', datetime: 'تاریخ و زمان', timerange: 'بازه زمان', datetimerange: 'بازه تاریخ و زمان' };
const englishTitles = {date: 'Date', time: 'Time', range: 'Date range', datetime: 'Date and time', timerange: 'Time range', datetimerange: 'Date and time range'};
const englishLabels = {date: ['Year', 'Month', 'Day'], time: ['Hour', 'Minute']};
const clearLabels = {
  en: {date: 'Clear date', time: 'Clear time', range: 'Clear date range', datetime: 'Clear date and time', timerange: 'Clear time range', datetimerange: 'Clear date and time range'},
  fa: {date: 'پاک کردن تاریخ', time: 'پاک کردن زمان', range: 'پاک کردن بازه تاریخ', datetime: 'پاک کردن تاریخ و زمان', timerange: 'پاک کردن بازه زمان', datetimerange: 'پاک کردن بازه تاریخ و زمان'},
};
export const pickerTitle = (kind: CalendarKind, locale?: BaftCalendarLocale) => (locale === 'en' ? englishTitles : pickerTitles)[kind];
export const pickerClearLabel = (kind: CalendarKind, locale?: BaftCalendarLocale) => clearLabels[locale === 'en' ? 'en' : 'fa'][kind];
const groups: Record<CalendarKind, readonly PickerKind[]> = {
  date: ['date'], time: ['time'], range: ['date', 'date'], datetime: ['date', 'time'],
  timerange: ['time', 'time'], datetimerange: ['date', 'time', 'date', 'time'],
};
export const isRange = (kind: CalendarKind): kind is 'range' | 'timerange' | 'datetimerange' =>
  kind === 'range' || kind === 'timerange' || kind === 'datetimerange';
export const rangeUnit = (kind: 'range' | 'timerange' | 'datetimerange') =>
  kind === 'range' ? 'date' : kind === 'timerange' ? 'time' : 'datetime';
const unitSize = (unit: PickerKind | 'datetime') => unit === 'date' ? 3 : unit === 'time' ? 2 : 5;
export function rangeSections(kind: 'range' | 'timerange' | 'datetimerange', locale?: BaftCalendarLocale) {
  const unit = rangeUnit(kind), size = unitSize(unit);
  const labels = locale === 'en'
    ? {date: ['Start date', 'End date'], time: ['Start time', 'End time'], datetime: ['Start date and time', 'End date and time']}
    : {date: ['تاریخ آغاز', 'تاریخ پایان'], time: ['زمان آغاز', 'زمان پایان'], datetime: ['تاریخ و زمان آغاز', 'تاریخ و زمان پایان']};
  return labels[unit].map((label, index) => ({label, offset: index * size, size}));
}

export function fields(kind: CalendarKind, locale?: BaftCalendarLocale) {
  let offset = 0;
  return groups[kind].flatMap((group, g) => {
    const start = offset;
    offset += labels[group].length;
    const end = kind === 'datetimerange' ? g >= 2 : g > 0;
    return (locale === 'en' ? englishLabels : labels)[group].map((label, i) => ({
      group, index: i, offset: start, label: !isRange(kind) ? label : locale === 'en'
        ? `${end ? 'End' : 'Start'} ${label.toLowerCase()}` : `${label} ${end ? 'پایان' : 'آغاز'}`,
    }));
  });
}
export type Field = ReturnType<typeof fields>[number];
export const fieldText = (field: Field, n: number, calendar?: BaftCalendar, locale?: BaftCalendarLocale) => optionText(field.group, field.index, n, calendar, locale);

export function encode(kind: CalendarKind, parts: Parts, calendar: BaftCalendar = 'jalali'): CalendarValue | null {
  if (kind === 'date' || kind === 'time') return writeValue(kind, parts, calendar);
  if (isRange(kind)) {
    const unit = rangeUnit(kind), size = unitSize(unit);
    const from = encode(unit, parts.slice(0, size), calendar), to = encode(unit, parts.slice(size), calendar);
    return typeof from === 'string' && typeof to === 'string' && from <= to ? {from, to} : null;
  }
  const date = writeValue('date', parts, calendar), time = writeValue('time', parts.slice(3), calendar);
  return date && time ? `${date}T${time}` : null;
}
export function decode(kind: CalendarKind, value: unknown, calendar: BaftCalendar = 'jalali'): Parts {
  if (kind === 'date' || kind === 'time') return readValue(kind, value, calendar);
  if (isRange(kind)) {
    const range = value as Partial<BaftDateRange> | null, unit = rangeUnit(kind);
    const parts = [...decode(unit, range?.from, calendar), ...decode(unit, range?.to, calendar)];
    return encode(kind, parts, calendar) ? parts : parts.map(() => null);
  }
  const split = typeof value === 'string' ? value.split('T') : [];
  const parts = [...readValue('date', split[0], calendar), ...readValue('time', split.length === 2 ? split[1] : null, calendar)];
  return encode(kind, parts, calendar) ? parts : parts.map(() => null);
}

// Compare validated civil strings without applying a time zone.
export function limits(kind: CalendarKind, min?: Bound, max?: Bound, requested?: BaftCalendar) {
  const unit = isRange(kind) ? rangeUnit(kind) : kind;
  const calendar: BaftCalendar = unit !== 'time' && (requested === 'gregorian' || requested === 'islamic-civil') ? requested : 'jalali';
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
  if (canonical == null) return { [{date:'isoDate',time:'time24',range:'dateRange',datetime:'localDateTime',timerange:'timeRange',datetimerange:'dateTimeRange'}[kind]]: true };
  const from = typeof canonical === 'string' ? canonical : canonical.from;
  const to = typeof canonical === 'string' ? canonical : canonical.to;
  if (bounds.lo && from < bounds.lo.text) return {min: {min: bounds.lo.text, actual: from}};
  if (bounds.hi && to > bounds.hi.text) return {max: {max: bounds.hi.text, actual: to}};
  return null;
}
/** Provide a useful explanation when an invalid model or limit is supplied. */
export function validationMessage(kind: CalendarKind, issue: ReturnType<typeof validation>, locale?: BaftCalendarLocale) {
  if (!issue) return undefined;
  const english = locale === 'en';
  const isolate = (value: string) => `\u2066${value}\u2069`;
  if ('calendarBounds' in issue) return english ? 'The allowed limits are invalid.' : 'حدود مجاز معتبر نیستند.';
  if ('min' in issue && issue.min) return english ? `Choose a value at or after ${isolate(issue.min.min)}.` : `مقداری برابر یا پس از ${isolate(issue.min.min)} انتخاب کنید.`;
  if ('max' in issue && issue.max) return english ? `Choose a value at or before ${isolate(issue.max.max)}.` : `مقداری برابر یا پیش از ${isolate(issue.max.max)} انتخاب کنید.`;
  if (isRange(kind)) return english ? 'Choose a valid start and end. The end must be at or after the start.'
    : 'آغاز و پایان معتبری انتخاب کنید. پایان باید برابر یا پس از آغاز باشد.';
  return english ? 'Choose a valid value.' : 'مقدار معتبری انتخاب کنید.';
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
  let lo = bounds.lo?.parts, hi = bounds.hi?.parts, base = 0;
  if (isRange(kind)) {
    const unit = rangeUnit(kind), size = unitSize(unit);
    base = f.offset >= size ? size : 0;
    const other = parts.slice(base ? 0 : size, base ? size : size * 2);
    if (encode(unit, other, bounds.calendar)) {
      if (base && (!lo || comparePrefix(other, lo) > 0)) lo = other;
      if (!base && (!hi || comparePrefix(other, hi) < 0)) hi = other;
    }
  }
  if (!lo && !hi) return available;
  const prefix = parts.slice(base, f.offset + f.index);
  return available.filter(n => comparePrefix([...prefix,n], lo) >= 0 && comparePrefix([...prefix,n], hi) <= 0);
}
export function edit(kind: CalendarKind, parts: Parts, index: number, raw: string, bounds: Limits): Parts {
  if (raw === '') return decode(kind, null, bounds.calendar);
  const list = fields(kind), f = list[index];
  if (!f || !options(kind, parts, f, bounds).includes(Number(raw))) return parts;
  const next = parts.slice();
  next.splice(f.offset, labels[f.group].length, ...selectPart(f.group, parts.slice(f.offset), f.index, raw, bounds.calendar).slice(0, labels[f.group].length));
  // Preserve the other endpoint and request a new suffix if an edit invalidates it.
  for (const later of list.slice(index + 1)) {
    if (isRange(kind)) {
      const size = unitSize(rangeUnit(kind));
      if (Math.floor(later.offset / size) !== Math.floor(f.offset / size)) break;
    }
    const i = later.offset + later.index;
    if (next[i] != null && !options(kind, next, later, bounds).includes(next[i]!)) next[i] = null;
  }
  return next;
}
