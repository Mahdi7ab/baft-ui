export type BaftCalendar = 'jalali' | 'gregorian' | 'islamic-civil';
export type BaftCalendarLocale = 'fa' | 'en';
type DateParts = [year: number, month: number, day: number];

const dayMs = 86_400_000;
const firstJalaliYear = 1200;
const afterLastJalaliYear = 1600;
const monthNames: Record<BaftCalendar, readonly string[]> = {
  jalali: 'فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند'.split(' '),
  gregorian: 'ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر'.split(' '),
  'islamic-civil': ['محرم', 'صفر', 'ربیع‌الاول', 'ربیع‌الثانی', 'جمادی‌الاول', 'جمادی‌الثانی', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذی‌القعده', 'ذی‌الحجه'],
};
const englishMonthNames: Record<BaftCalendar, readonly string[]> = {
  jalali: 'Farvardin Ordibehesht Khordad Tir Mordad Shahrivar Mehr Aban Azar Dey Bahman Esfand'.split(' '),
  gregorian: 'January February March April May June July August September October November December'.split(' '),
  'islamic-civil': ['Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', 'Shaban', 'Ramadan', 'Shawwal', 'Dhu al-Qidah', 'Dhu al-Hijjah'],
};
export const dateMonthName = (system: BaftCalendar, month: number, locale?: BaftCalendarLocale) =>
  (locale === 'en' ? englishMonthNames : monthNames)[system][month - 1];

let persianCalendar: Intl.DateTimeFormat | undefined;
function jalaliParts(stamp: number): DateParts {
  if (!persianCalendar) {
    const formatter = new Intl.DateTimeFormat('en', {calendar: 'persian', numberingSystem: 'latn', timeZone: 'UTC', year: 'numeric', month: 'numeric', day: 'numeric'});
    if (formatter.resolvedOptions().calendar !== 'persian') throw new Error('Persian calendar support is required');
    persianCalendar = formatter;
  }
  const parts = persianCalendar.formatToParts(stamp);
  const number = (key: string) => Number(parts.find(part => part.type === key)?.value);
  return [number('year'), number('month'), number('day')];
}

// March 25 is in Farvardin throughout the selectable range. Count back to Nowruz
// with UTC day arithmetic; never interpret a model string as a local instant.
const starts = new Map<number, number>();
function jalaliYearStart(year: number): number {
  const cached = starts.get(year);
  if (cached !== undefined) return cached;
  const anchor = Date.UTC(year + 621, 2, 25);
  const [y, m, d] = jalaliParts(anchor);
  if (y !== year || m !== 1) throw new Error('Unsupported Persian calendar mapping');
  const start = anchor - (d - 1) * dayMs;
  starts.set(year, start);
  return start;
}

// Tabular Hijri with the Friday civil epoch (1948440 JDN), 11 leap years per
// 30-year cycle. This is not Umm al-Qura or a moon-sighting calendar.
const hijriEpoch = Date.UTC(622, 6, 19);
const hijriYearOffset = (year: number) => 354 * (year - 1) + Math.floor((3 + 11 * year) / 30);
const hijriMonthOffset = (month: number) => 29 * (month - 1) + Math.floor(month / 2);

export function dateMonthLength(system: BaftCalendar, year: number, month: number): number {
  switch (system) {
    case 'gregorian': return new Date(Date.UTC(year, month, 0)).getUTCDate();
    case 'islamic-civil':
      if (month === 12) return hijriYearOffset(year + 1) - hijriYearOffset(year) - hijriMonthOffset(12);
      return hijriMonthOffset(month + 1) - hijriMonthOffset(month);
    case 'jalali': return month <= 6 ? 31 : month < 12 ? 30 : (jalaliYearStart(year + 1) - jalaliYearStart(year)) / dayMs - 336;
  }
}

function partsAt(system: BaftCalendar, stamp: number): DateParts {
  if (system === 'jalali') return jalaliParts(stamp);
  if (system === 'gregorian') {
    const date = new Date(stamp);
    return [date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate()];
  }
  const days = (stamp - hijriEpoch) / dayMs;
  const year = Math.floor((30 * days + 10646) / 10631);
  const dayOfYear = days - hijriYearOffset(year);
  let month = 1;
  while (month < 12 && hijriMonthOffset(month + 1) <= dayOfYear) month++;
  return [year, month, dayOfYear - hijriMonthOffset(month) + 1];
}

// All displays use the original Jalali picker's civil window. The first/last
// years of the other calendars can therefore be partial.
const windowStart = () => jalaliYearStart(firstJalaliYear);
const windowEnd = () => jalaliYearStart(afterLastJalaliYear) - dayMs;
const isSupportedStamp = (stamp: number) => stamp >= windowStart() && stamp <= windowEnd();
const isoDate = (stamp: number) => new Date(stamp).toISOString().slice(0, 10);
const edges = new Map<BaftCalendar, {first: DateParts; last: DateParts}>();
export function dateEdges(system: BaftCalendar) {
  const cached = edges.get(system);
  if (cached) return cached;
  const result = {first: partsAt(system, windowStart()), last: partsAt(system, windowEnd())};
  edges.set(system, result);
  return result;
}

export function readDate(system: BaftCalendar, value: string): DateParts | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split('-').map(Number);
  const stamp = Date.UTC(year, month - 1, day);
  return isSupportedStamp(stamp) && isoDate(stamp) === value ? partsAt(system, stamp) : null;
}

export function writeDate(system: BaftCalendar, year: number, month: number, day: number): string | null {
  const {first, last} = dateEdges(system);
  if (!Number.isInteger(year) || year < first[0] || year > last[0] || !Number.isInteger(month) || month < 1 || month > 12
    || !Number.isInteger(day) || day < 1 || day > dateMonthLength(system, year, month)) return null;
  let stamp: number;
  switch (system) {
    case 'gregorian': stamp = Date.UTC(year, month - 1, day); break;
    case 'islamic-civil': stamp = hijriEpoch + (hijriYearOffset(year) + hijriMonthOffset(month) + day - 1) * dayMs; break;
    case 'jalali': stamp = jalaliYearStart(year) + (Math.min(month - 1, 6) * 31 + Math.max(month - 7, 0) * 30 + day - 1) * dayMs; break;
  }
  return isSupportedStamp(stamp) ? isoDate(stamp) : null;
}
