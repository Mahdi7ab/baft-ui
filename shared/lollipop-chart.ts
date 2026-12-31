import {controlLocale} from './control-locale';

export interface BaftLollipopPoint {label: string; value: number}

/** A zero-inclusive scale for signed comparisons. Input order is retained. */
export function lollipopModel(points: readonly BaftLollipopPoint[], locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {empty: 'داده‌ای برای نمایش وجود ندارد.', invalid: 'داده‌های نمودار معتبر نیستند.', scale: 'مقیاس', zero: 'صفر'}
    : {empty: 'No data to display.', invalid: 'The chart data is invalid.', scale: 'Scale', zero: 'Zero'};
  if (!Array.isArray(points)) return {text, error: text.invalid};
  if (!points.length) return {text, error: text.empty};
  if (points.some(point => !point || typeof point.label !== 'string' || !point.label.trim() || !Number.isFinite(point.value)))
    return {text, error: text.invalid};
  let min = 0, max = 0;
  for (const {value} of points) {min = Math.min(min, value); max = Math.max(max, value);}
  const scale = Math.max(Math.abs(min), Math.abs(max));
  // Normalize first to avoid overflow when the data spans both numeric extremes.
  const position = (value: number) => scale === 0 ? 50 :
    100 * ((value / scale - min / scale) / (max / scale - min / scale));
  const zero = position(0);
  const rows = points.map(({label, value}) => {
    const end = position(value);
    return {label, value: format.format(value), start: Math.min(zero, end), width: Math.abs(end - zero), end};
  });
  return {text, error: null, min: format.format(min), max: format.format(max), zeroLabel: format.format(0), zero, rows};
}
