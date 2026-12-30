import {controlLocale} from './control-locale';

export interface BaftRadarSeries {label: string; values: readonly number[]}

/** All axes share a zero-based scale. Four series and twelve axes keep the plot readable. */
export function radarModel(axes: readonly string[], series: readonly BaftRadarSeries[], max = 100, locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {invalid: 'داده‌های نمودار رادار معتبر نیستند.', empty: 'داده‌ای برای نمایش وجود ندارد.', scale: 'مقیاس',
      axes: 'شاخص‌ها', details: 'مشاهدهٔ داده‌ها', axis: 'شاخص', scroll: 'در صورت نیاز جدول را افقی پیمایش کنید.'}
    : {invalid: 'The radar chart data is invalid.', empty: 'There is no data to display.', scale: 'Scale',
      axes: 'Metrics', details: 'View data', axis: 'Metric', scroll: 'Scroll horizontally if needed.'};
  if (!Array.isArray(axes) || !Array.isArray(series) || !Number.isFinite(max) || max <= 0) return {text, error: text.invalid} as const;
  if (!axes.length && !series.length) return {text, error: text.empty} as const;
  if (axes.length < 3 || axes.length > 12 || series.length > 4 ||
    axes.some(a => typeof a !== 'string' || !a.trim()) || new Set(axes.map(a => a.trim())).size !== axes.length) return {text, error: text.invalid} as const;
  if (!series.length) return {text, error: text.empty} as const;
  if (series.some(s => !s || typeof s.label !== 'string' || !s.label.trim() || !Array.isArray(s.values) ||
    s.values.length !== axes.length || s.values.some((v: number) => !Number.isFinite(v) || v < 0 || v > max)) ||
    new Set(series.map(s => s.label.trim())).size !== series.length) return {text, error: text.invalid} as const;
  const language = format.resolvedOptions().locale;
  const scientific = new Intl.NumberFormat(language, {notation: 'scientific', maximumSignificantDigits: 17});
  const number = (n: number) => (n !== 0 && (n < .0001 || n >= 1e9) ? scientific : format).format(n);
  const point = (i: number, radius: number) => {
    const angle = -Math.PI / 2 + i * Math.PI * 2 / axes.length;
    return {x: +(120 + Math.cos(angle) * radius).toFixed(3), y: +(120 + Math.sin(angle) * radius).toFixed(3)};
  };
  const points = (radius: number) => axes.map((_, i) => {const p = point(i, radius); return p.x + ',' + p.y;}).join(' ');
  const spokes = axes.map((axis, i) => ({label: axis.trim(), index: format.format(i + 1), end: point(i, 84), labelAt: point(i, 104)}));
  const plots = series.map((s: BaftRadarSeries) => ({label: s.label.trim(), points: s.values.map((v, i) => {
    const p = point(i, v / max * 84); return p.x + ',' + p.y;
  }).join(' '), values: s.values.map(number)}));
  return {text, error: null, scale: number(max), zero: number(0), spokes, rings: [21, 42, 63, 84].map(points), plots} as const;
}
