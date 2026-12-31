import {controlLocale} from './control-locale';

/** ISO weekdays, with Monday = 1 and Sunday = 7. */
export const baftWeekdays = [1, 2, 3, 4, 5, 6, 7] as const;
export type BaftWeekday = typeof baftWeekdays[number];

const weekdayNames = {
  fa: ['دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه', 'یکشنبه'],
  en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
};

export function weekdayPickerModel(value: readonly BaftWeekday[], locale = 'fa', weekStartsOn?: BaftWeekday) {
  const {fa, format} = controlLocale(locale);
  const first = weekStartsOn ?? (fa ? 6 : 1);
  const validDay = (day: unknown): day is BaftWeekday => baftWeekdays.includes(day as BaftWeekday);
  const text = fa ? {all: 'انتخاب همه', clear: 'پاک کردن', invalid: 'روزهای انتخاب‌شده معتبر نیستند.',
    count: (n: number) => `${format.format(n)} روز انتخاب شده`} :
    {all: 'Select all', clear: 'Clear', invalid: 'The selected weekdays are invalid.',
      count: (n: number) => `${format.format(n)} ${n === 1 ? 'day' : 'days'} selected`};
  const valid = Array.isArray(value) && Array.from(value).every(validDay) && new Set(value).size === value.length;
  const selected = valid ? baftWeekdays.filter(day => value.includes(day)) : [];
  const days = Array.from({length: 7}, (_, index) => {
    const day = ((Math.max(1, validDay(first) ? first : 1) - 1 + index) % 7 + 1) as BaftWeekday;
    return {day, label: weekdayNames[fa ? 'fa' : 'en'][day - 1], checked: selected.includes(day)};
  });
  return {days, selected, text, invalid: !valid || !validDay(first)};
}

/** Return ISO-ordered values regardless of the displayed first weekday. */
export function toggleWeekday(value: readonly BaftWeekday[], day: BaftWeekday): BaftWeekday[] {
  if (!baftWeekdays.includes(day)) return baftWeekdays.filter(item => value.includes(item));
  return baftWeekdays.filter(item => item === day ? !value.includes(item) : value.includes(item));
}

export const defaultDurationSeconds = [60, 300, 900, 1800, 3600] as const;

/** Durations are elapsed seconds, independent of time zones and clock changes. */
export function formatBaftDuration(seconds: number, locale = 'fa'): string | null {
  if (!Number.isSafeInteger(seconds) || seconds < 0) return null;
  const {fa, format} = controlLocale(locale);
  const units = fa ? ['ساعت', 'دقیقه', 'ثانیه'] : ['hour', 'minute', 'second'];
  const parts = [Math.floor(seconds / 3600), Math.floor(seconds % 3600 / 60), seconds % 60];
  return parts.map((n, i) => n || (seconds === 0 && i === 2) ?
    `${format.format(n)} ${units[i]}${!fa && n !== 1 ? 's' : ''}` : '').filter(Boolean).join(fa ? ' و ' : ', ');
}

export function durationPickerModel(options: readonly number[], value: number | null, locale = 'fa') {
  const {fa} = controlLocale(locale);
  const text = fa ? {placeholder: 'مدت را انتخاب کنید', empty: 'مدتی برای انتخاب وجود ندارد.', invalid: 'گزینه‌های مدت معتبر نیستند.',
    unavailable: 'مدت انتخاب‌شده در فهرست موجود نیست.'} :
    {placeholder: 'Choose a duration', empty: 'No durations are available.', invalid: 'The duration options are invalid.',
      unavailable: 'The selected duration is not available.'};
  const valid = Array.isArray(options) && Array.from(options).every(n => Number.isSafeInteger(n) && n >= 0)
    && new Set(options).size === options.length;
  const items = valid ? options.map(seconds => ({seconds, label: formatBaftDuration(seconds, locale)!})) : [];
  const selected = value !== null && items.some(item => item.seconds === value) ? value : null;
  return {text, items, selected, invalid: !valid, unavailable: value !== null && selected === null};
}
