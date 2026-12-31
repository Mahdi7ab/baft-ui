import {controlLocale} from './control-locale';
import {formatDate} from './calendar/grid';
import {shiftCalendarMonth} from './calendar/navigation';
import {dateEdges, dateMonthLength, readDate, writeDate, type BaftCalendar} from './calendar/systems';
import type {BaftDateRange} from './calendar/composition';

export const baftDateRangePresetIds = ['today', 'last-7-days', 'month-to-date', 'previous-month'] as const;
export type BaftDateRangePreset = typeof baftDateRangePresetIds[number];
const day = 86_400_000;
const iso = (stamp: number) => new Date(stamp).toISOString().slice(0, 10);

/** Inclusive Gregorian civil dates. The host supplies today in its own time zone. */
export function resolveDateRangePreset(preset: BaftDateRangePreset, today: string, calendar: BaftCalendar = 'gregorian'): BaftDateRange | null {
  if (!['gregorian', 'jalali', 'islamic-civil'].includes(calendar) || !readDate(calendar, today)) return null;
  if (preset === 'today') return {from: today, to: today};
  if (preset === 'last-7-days') {
    const from = iso(Date.parse(today + 'T00:00:00Z') - 6 * day);
    return readDate(calendar, from) ? {from, to: today} : null;
  }
  if (preset !== 'month-to-date' && preset !== 'previous-month') return null;
  const anchor = preset === 'previous-month' ? shiftCalendarMonth(calendar, today, -1) : today;
  if (!anchor) return null;
  const parts = readDate(calendar, anchor)!;
  const current = readDate(calendar, today)!;
  const [year, month] = parts;
  if (preset === 'previous-month' && year === current[0] && month === current[1]) return null;
  const {first, last} = dateEdges(calendar);
  const firstDay = year === first[0] && month === first[1] ? first[2] : 1;
  const lastDay = year === last[0] && month === last[1] ? last[2] : dateMonthLength(calendar, year, month);
  const from = writeDate(calendar, year, month, firstDay);
  const to = preset === 'month-to-date' ? today : writeDate(calendar, year, month, lastDay);
  return from && to ? {from, to} : null;
}

export function dateRangePresetsModel(today: string, value: BaftDateRangePreset | null, calendar: BaftCalendar | undefined, locale = 'fa',
  presets: readonly BaftDateRangePreset[] = baftDateRangePresetIds, min?: string, max?: string) {
  const {fa} = controlLocale(locale);
  const system = calendar ?? (fa ? 'jalali' : 'gregorian');
  const text = fa ? {invalid: 'بازه‌های پیشنهادی معتبر نیستند.', empty: 'بازه‌ای برای نمایش وجود ندارد.',
    unavailable: 'خارج از محدودهٔ مجاز', current: 'بازهٔ انتخاب‌شده در دسترس نیست.'} :
    {invalid: 'The date range presets are invalid.', empty: 'No presets to display.',
      unavailable: 'Outside the allowed dates', current: 'The selected range is unavailable.'};
  const labels: Record<BaftDateRangePreset, string> = fa ?
    {today: 'امروز', 'last-7-days': '۷ روز اخیر', 'month-to-date': 'ماه جاری تا امروز', 'previous-month': 'ماه گذشته'} :
    {today: 'Today', 'last-7-days': 'Last 7 days', 'month-to-date': 'Month to date', 'previous-month': 'Previous month'};
  if (!['gregorian', 'jalali', 'islamic-civil'].includes(system) || typeof today !== 'string' || !readDate(system, today)
    || (min !== undefined && (typeof min !== 'string' || !readDate(system, min)))
    || (max !== undefined && (typeof max !== 'string' || !readDate(system, max))) || (min && max && min > max)
    || !Array.isArray(presets) || presets.length > baftDateRangePresetIds.length
    || Array.from(presets).some(id => !baftDateRangePresetIds.includes(id)) || new Set(presets).size !== presets.length) {
    return {text, error: text.invalid} as const;
  }
  const options = (presets as readonly BaftDateRangePreset[]).map(id => {
    const range = resolveDateRangePreset(id, today, system);
    const disabled = !range || !!(min && range.from < min) || !!(max && range.to > max);
    const description = range ? formatDate(range.from, system, fa ? 'fa' : 'en')
      + (range.from === range.to ? '' : ' – ' + formatDate(range.to, system, fa ? 'fa' : 'en')) : '';
    return {id, label: labels[id], range, disabled, description};
  });
  const selected = options.find(option => option.id === value && !option.disabled)?.id ?? null;
  return {text, error: null, options, selected, unavailable: !!value && !selected} as const;
}
