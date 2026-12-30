import {controlLocale} from './control-locale';

/** Equal-width bins. The last interval includes its upper boundary. */
export function histogramModel(values: readonly number[] | null | undefined, binCount = 8, locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {empty: 'داده‌ای برای نمایش وجود ندارد.', invalid: 'داده‌ها یا تعداد بازه‌ها معتبر نیستند.',
      details: 'مشاهدهٔ داده‌های بازه‌ها', lower: 'حد پایین', upper: 'حد بالا', count: 'تعداد', note: 'حد پایین هر بازه و حد بالای آخرین بازه شامل می‌شوند.'}
    : {empty: 'No data to display.', invalid: 'The data or bin count is invalid.',
      details: 'View bin data', lower: 'Lower bound', upper: 'Upper bound', count: 'Count', note: 'Each interval includes its lower bound. The last also includes its upper bound.'};
  if (!Number.isInteger(binCount) || binCount < 1 || binCount > 40 || (values != null && !Array.isArray(values))) {
    return {text, error: text.invalid};
  }
  if (!values?.length) return {text, error: text.empty};
  let min = Infinity, max = -Infinity;
  for (const value of values) {
    if (!Number.isFinite(value)) return {text, error: text.invalid};
    min = Math.min(min, value); max = Math.max(max, value);
  }
  const scientific = new Intl.NumberFormat(format.resolvedOptions().locale, {notation: 'scientific', maximumSignificantDigits: 17});
  const number = (n: number) => (n !== 0 && (Math.abs(n) < 0.0001 || Math.abs(n) >= 1e7) ? scientific : format).format(n);
  const scale = Math.max(Math.abs(min), Math.abs(max)) || 1;
  const edges = [min];
  if (min !== max) {
    for (let i = 1; i < binCount; i++) {
      const t = i / binCount, raw = ((min / scale) * (1 - t) + (max / scale) * t) * scale;
      // Remove interpolation noise at ordinary decimal boundaries, retaining
      // the original boundary when rounding would collapse a narrow interval.
      const rounded = Number(raw.toPrecision(15));
      const edge = Number.isFinite(rounded) && rounded > edges[edges.length - 1] && rounded < max ? rounded : raw;
      // Very close floating-point values may not have distinct intermediate boundaries.
      if (edge > edges[edges.length - 1] && edge < max) edges.push(edge);
    }
    edges.push(max);
  } else edges.push(max);
  const counts = Array<number>(edges.length - 1).fill(0);
  for (const value of values) {
    let lo = 0, hi = counts.length - 1;
    while (lo < hi) {
      const mid = Math.ceil((lo + hi) / 2);
      if (value >= edges[mid]) lo = mid; else hi = mid - 1;
    }
    counts[lo]++;
  }
  const peak = Math.max(...counts);
  return {text, error: null, min: number(min), max: number(max), peak: format.format(peak),
    bins: counts.map((count, i) => ({lower: number(edges[i]), upper: number(edges[i + 1]),
      count: format.format(count), height: count / peak * 100, last: i === counts.length - 1}))};
}
