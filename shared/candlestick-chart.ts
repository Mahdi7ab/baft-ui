import {controlLocale} from './control-locale';

/** A daily OHLC observation. Dates are Gregorian civil dates in YYYY-MM-DD form. */
export interface BaftCandle {date: string; open: number; high: number; low: number; close: number}

export function candlestickModel(values: readonly BaftCandle[], locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {invalid: 'داده‌های نمودار شمعی معتبر نیستند.', empty: 'داده‌ای برای نمایش وجود ندارد.', up: 'افزایش', down: 'کاهش',
      flat: 'بدون تغییر', details: 'مشاهدهٔ داده‌ها', date: 'تاریخ', open: 'بازشدن', high: 'بیشترین', low: 'کمترین',
      close: 'بسته‌شدن', scroll: 'برای دیدن همهٔ روزها نمودار را افقی پیمایش کنید.'}
    : {invalid: 'The candlestick data is invalid.', empty: 'There is no data to display.', up: 'Rise', down: 'Fall',
      flat: 'Unchanged', details: 'View data', date: 'Date', open: 'Open', high: 'High', low: 'Low',
      close: 'Close', scroll: 'Scroll horizontally to see all days.'};
  const dates = new Set<string>();
  if (!Array.isArray(values)) return {text, error: text.invalid} as const;
  for (const item of values) {
    if (!item || typeof item.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(item.date) ||
      item.date.startsWith('0000') || dates.has(item.date) || ![item.open, item.high, item.low, item.close].every(Number.isFinite) ||
      item.high < Math.max(item.open, item.close) || item.low > Math.min(item.open, item.close)) return {text, error: text.invalid} as const;
    const date = new Date(item.date + 'T00:00:00Z');
    if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== item.date) return {text, error: text.invalid} as const;
    dates.add(item.date);
  }
  const sorted = [...values].sort((a, b) => a.date.localeCompare(b.date));
  if (!sorted.length) return {text, error: null, rows: [], candles: [], ticks: [], labels: [], minWidth: 0} as const;
  let low = Infinity, high = -Infinity;
  for (const item of sorted) {low = Math.min(low, item.low); high = Math.max(high, item.high);}
  const scale = Math.max(Math.abs(low), Math.abs(high)) || 1, span = high - low;
  const position = (n: number) => low === high ? 50 : Math.max(0, Math.min(100, 100 * (1 -
    (Number.isFinite(span) ? (n - low) / span : (n / scale - low / scale) / (high / scale - low / scale)))));
  const language = format.resolvedOptions().locale;
  const datesLong = new Intl.DateTimeFormat(language, {calendar: fa ? 'persian' : 'gregory', timeZone: 'UTC',
    year: 'numeric', month: 'long', day: 'numeric'});
  const datesShort = new Intl.DateTimeFormat(language, {calendar: fa ? 'persian' : 'gregory', timeZone: 'UTC', month: 'short', day: 'numeric'});
  const compact = new Intl.NumberFormat(language, {notation: 'compact', maximumFractionDigits: 2});
  const scientific = new Intl.NumberFormat(language, {notation: 'scientific', maximumSignificantDigits: 17});
  const shortScientific = new Intl.NumberFormat(language, {notation: 'scientific', maximumSignificantDigits: 4});
  const number = (n: number) => (n !== 0 && (Math.abs(n) < .0001 || Math.abs(n) >= 1e9) ? scientific : format).format(n);
  const tickNumber = (n: number) => (n !== 0 && (Math.abs(n) < .0001 || Math.abs(n) >= 1e12) ? shortScientific : compact).format(n);
  const rows = sorted.map(item => ({date: item.date, dateLabel: datesLong.format(new Date(item.date + 'T00:00:00Z')),
    open: number(item.open), high: number(item.high), low: number(item.low), close: number(item.close)}));
  const candles = sorted.map((item, i) => {
    const open = position(item.open), close = position(item.close), top = position(item.high), bottom = position(item.low);
    return {date: item.date, x: (i + .5) / sorted.length * 100, top, height: Math.max(0, bottom - top),
      bodyTop: Math.min(open, close), bodyHeight: Math.abs(open - close),
      direction: item.close > item.open ? 'up' : item.close < item.open ? 'down' : 'flat'};
  });
  const ticks = low === high ? [{y: 50, label: tickNumber(low)}] : Array.from({length: 5}, (_, i) => {
    const fraction = i / 4, value = low * fraction + high * (1 - fraction);
    return {y: fraction * 100, label: tickNumber(value)};
  });
  const plotWidth = Math.max(10, sorted.length * 1.5);
  const step = Math.max(1, Math.ceil(sorted.length / Math.min(5, Math.floor(plotWidth / 5))));
  const labels = sorted.flatMap((item, i) => i % step === 0 ? [{x: (i + .5) / sorted.length * 100,
    label: datesShort.format(new Date(item.date + 'T00:00:00Z'))}] : []);
  return {text, error: null, rows, candles, ticks, labels, minWidth: plotWidth + 5} as const;
}
