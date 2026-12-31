import {controlLocale} from './control-locale';

export interface BaftDumbbellPoint {
  label: string;
  from: number | null;
  to: number | null;
}

/** Compare two observations per category on a shared scale. */
export function dumbbellModel(points: readonly BaftDumbbellPoint[], locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {invalid: 'داده‌های نمودار معتبر نیستند.', empty: 'داده‌ای برای نمایش وجود ندارد.', missing: 'بدون داده', scale: 'مقیاس'}
    : {invalid: 'The chart data is invalid.', empty: 'No data to display.', missing: 'No data', scale: 'Scale'};
  if (!Array.isArray(points as unknown) || points.some(p => !p || typeof p.label !== 'string' || !p.label.trim() ||
    (p.from !== null && !Number.isFinite(p.from)) || (p.to !== null && !Number.isFinite(p.to))) ||
    new Set(points.map(p => p.label)).size !== points.length) return {text, error: text.invalid} as const;
  let min = Infinity, max = -Infinity;
  for (const point of points) for (const value of [point.from, point.to]) {
    if (value !== null) {min = Math.min(min, value); max = Math.max(max, value);}
  }
  if (min === Infinity) return {text, error: text.empty} as const;
  const span = max - min, scale = Math.max(Math.abs(min), Math.abs(max)) || 1;
  const position = (n: number | null) => {
    if (n === null) return null;
    if (min === max) return 50;
    const ratio = Number.isFinite(span) ? (n - min) / span : (n / scale - min / scale) / (max / scale - min / scale);
    return 100 * Math.max(0, Math.min(1, ratio));
  };
  const rows = points.map(({label, from, to}) => {
    const a = position(from), b = position(to);
    return {label, from: from === null ? text.missing : format.format(from), to: to === null ? text.missing : format.format(to),
      a, b, start: a === null || b === null ? null : Math.min(a, b), width: a === null || b === null ? 0 : Math.abs(a - b)};
  });
  return {text, error: null, rows, min: format.format(min), max: format.format(max)} as const;
}
