import {dateEdges, dateMonthLength, dateMonthName, readDate, writeDate, type BaftCalendar, type BaftCalendarLocale} from './systems';

export type {BaftCalendar, BaftCalendarLocale} from './systems';
export type PickerKind = 'date' | 'time';
export type Parts = readonly (number | null)[];
const sequence = (start: number, length: number) => Array.from({length}, (_, i) => start + i);
const hours = sequence(0, 24), minutes = sequence(0, 60);
const pad = (n: number) => String(n).padStart(2, '0');
const persian = (s: string) => s.replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

export function readValue(kind: PickerKind, value: unknown, calendar: BaftCalendar = 'jalali'): Parts {
  if (typeof value === 'string') {
    if (kind === 'time' && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) return value.split(':').map(Number);
    if (kind === 'date') return readDate(calendar, value) ?? [null, null, null];
  }
  return kind === 'date' ? [null, null, null] : [null, null];
}
export function writeValue(kind: PickerKind, parts: Parts, calendar: BaftCalendar = 'jalali'): string | null {
  const [a, b, c] = parts;
  if (a == null || b == null) return null;
  if (kind === 'time') return hours.includes(a) && minutes.includes(b) ? `${pad(a)}:${pad(b)}` : null;
  return c == null ? null : writeDate(calendar, a, b, c);
}
export function choices(kind: PickerKind, parts: Parts, index: number, calendar: BaftCalendar = 'jalali'): readonly number[] {
  if (kind === 'time') return index === 0 ? hours : minutes;
  const {first, last} = dateEdges(calendar);
  const [year, month] = parts;
  if (index === 0) return sequence(first[0], last[0] - first[0] + 1);
  if (index === 1) {
    const min = year === first[0] ? first[1] : 1, max = year === last[0] ? last[1] : 12;
    return sequence(min, max - min + 1);
  }
  if (year == null || month == null) return [];
  const min = year === first[0] && month === first[1] ? first[2] : 1;
  const max = year === last[0] && month === last[1] ? last[2] : dateMonthLength(calendar, year, month);
  return sequence(min, max - min + 1);
}
export function selectPart(kind: PickerKind, parts: Parts, index: number, raw: string, calendar: BaftCalendar = 'jalali'): Parts {
  if (raw === '') return readValue(kind, null, calendar);
  const next = [...parts];
  if (!choices(kind, parts, index, calendar).includes(Number(raw))) return parts;
  next[index] = Number(raw);
  if (kind === 'date' && next[0] != null && next[1] != null && next[2] != null) {
    next[2] = Math.min(next[2], dateMonthLength(calendar, next[0], next[1]));
  }
  return next;
}
export const labels = {date: ['سال', 'ماه', 'روز'], time: ['ساعت', 'دقیقه']};
export const titles = {date: 'تاریخ', time: 'زمان'};
export function optionText(kind: PickerKind, index: number, n: number, calendar: BaftCalendar = 'jalali', locale?: BaftCalendarLocale) {
  if (kind === 'date' && index === 1) return dateMonthName(calendar, n, locale);
  const number = kind === 'time' ? pad(n) : String(n);
  return locale === 'en' ? number : persian(number);
}
