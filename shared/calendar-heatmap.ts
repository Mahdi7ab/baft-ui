import {controlLocale} from './control-locale';

export interface BaftCalendarHeatmapValue {date: string; value: number}
export type BaftWeekStart = 0 | 1 | 2 | 3 | 4 | 5 | 6;
const dayMs = 86_400_000;

/** Gregorian civil dates are calculated in UTC, independently of the browser time zone. */
export function calendarHeatmapModel(year: number, values: readonly BaftCalendarHeatmapValue[] | null | undefined, locale = 'fa', weekStartsOn?: BaftWeekStart) {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {invalid: 'داده‌های تقویم معتبر نیستند.', none: 'بدون داده', low: 'کم', high: 'زیاد', scale: 'مقیاس', year: 'سال میلادی',
      details: 'مشاهدهٔ داده‌های روزانه', date: 'تاریخ', value: 'مقدار', scroll: 'برای دیدن همهٔ هفته‌ها، تقویم را افقی پیمایش کنید.'}
    : {invalid: 'The calendar data is invalid.', none: 'No data', low: 'Low', high: 'High', scale: 'Scale', year: 'Gregorian year',
      details: 'View daily data', date: 'Date', value: 'Value', scroll: 'Scroll horizontally to see all weeks.'};
  const startDay = weekStartsOn ?? (fa ? 6 : 1);
  if (!Number.isInteger(year) || year < 1 || year > 9999 || !Number.isInteger(startDay) || startDay < 0 || startDay > 6 ||
    !Array.isArray(values)) return {text, error: text.invalid};
  const yearText = String(year).padStart(4, '0'), first = Date.parse(yearText + '-01-01T00:00:00Z');
  const last = Date.parse(yearText + '-12-31T00:00:00Z');
  if (!Number.isFinite(first) || !Number.isFinite(last)) return {text, error: text.invalid};
  const byDate = new Map<string, number>();
  let max = 0;
  for (const item of values) {
    if (!item || typeof item.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(item.date) ||
      !item.date.startsWith(yearText + '-') || byDate.has(item.date) || !Number.isFinite(item.value) || item.value < 0) return {text, error: text.invalid};
    const time = Date.parse(item.date + 'T00:00:00Z');
    if (!Number.isFinite(time) || new Date(time).toISOString().slice(0, 10) !== item.date) return {text, error: text.invalid};
    byDate.set(item.date, item.value); max = Math.max(max, item.value);
  }
  const dateFormat = new Intl.DateTimeFormat(format.resolvedOptions().locale, {calendar: 'gregory', timeZone: 'UTC', year: 'numeric', month: 'short', day: 'numeric'});
  const monthFormat = new Intl.DateTimeFormat(format.resolvedOptions().locale, {calendar: 'gregory', timeZone: 'UTC', month: 'short'});
  const weekdayFormat = new Intl.DateTimeFormat(format.resolvedOptions().locale, {calendar: 'gregory', timeZone: 'UTC', weekday: 'short'});
  const weekdays = Array.from({length: 7}, (_, i) => weekdayFormat.format(new Date(Date.UTC(2023, 0, 1 + (startDay + i) % 7))));
  const offset = (new Date(first).getUTCDay() - startDay + 7) % 7;
  const days = Math.round((last - first) / dayMs) + 1, weeks = Math.ceil((offset + days) / 7);
  const cells = Array.from({length: weeks}, (_, week) => {
    let month = '';
    const dates = Array.from({length: 7}, (_, weekday) => {
      const index = week * 7 + weekday - offset;
      if (index < 0 || index >= days) return null;
      const date = new Date(first + index * dayMs), iso = date.toISOString().slice(0, 10);
      if (index === 0 || date.getUTCDate() === 1) month = monthFormat.format(date);
      const value = byDate.get(iso);
      const level = value == null ? 'missing' : value === 0 || max === 0 ? 0 : Math.min(4, Math.ceil(value / max * 4));
      return {iso, dateLabel: dateFormat.format(date), valueLabel: value == null ? null : format.format(value), level};
    });
    return {month, dates};
  });
  const rows = [...byDate].sort(([a], [b]) => a.localeCompare(b)).map(([iso, value]) => ({
    iso, dateLabel: dateFormat.format(new Date(iso + 'T00:00:00Z')), value: format.format(value),
  }));
  const yearLabel = new Intl.NumberFormat(format.resolvedOptions().locale, {useGrouping: false}).format(year);
  const levels = max > 0 ? [0, 1, 2, 3, 4] : byDate.size ? [0] : [];
  return {text, error: null, weekdays, weeks: cells, rows, levels, yearLabel, max: format.format(max), zero: format.format(0)};
}
