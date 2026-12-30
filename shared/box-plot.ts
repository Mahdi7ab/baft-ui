import {controlLocale} from './control-locale';

/** Whiskers and quartiles are supplied by the caller. Outliers lie outside the whiskers. */
export interface BaftBoxSummary {min: number; q1: number; median: number; q3: number; max: number; outliers?: readonly number[]}

export function boxPlotModel(summary: BaftBoxSummary | null | undefined, locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {invalid: 'خلاصهٔ آماری معتبر نیست.', min: 'حد پایین', q1: 'چارک اول', median: 'میانه', q3: 'چارک سوم', max: 'حد بالا', outliers: 'داده‌های پرت'}
    : {invalid: 'The statistical summary is invalid.', min: 'Lower whisker', q1: 'First quartile', median: 'Median', q3: 'Third quartile', max: 'Upper whisker', outliers: 'Outliers'};
  if (!summary) return {text, error: text.invalid};
  const {min, q1, median, q3, max, outliers = []} = summary;
  const points = [min, q1, median, q3, max];
  if (!points.every(Number.isFinite) || points.some((v, i) => i > 0 && v < points[i - 1]) ||
    !Array.isArray(outliers) || outliers.some(v => !Number.isFinite(v) || (v >= min && v <= max))) return {text, error: text.invalid};
  let low = min, high = max;
  for (const value of outliers) {low = Math.min(low, value); high = Math.max(high, value);}
  const span = high - low, scale = Math.max(Math.abs(low), Math.abs(high)) || 1;
  const position = (n: number) => low === high ? 50 : Math.max(0, Math.min(100, 100 * (Number.isFinite(span)
    ? (n - low) / span : (n / scale - low / scale) / (high / scale - low / scale))));
  const scientific = new Intl.NumberFormat(format.resolvedOptions().locale, {notation: 'scientific', maximumSignificantDigits: 17});
  const number = (n: number) => (n !== 0 && (Math.abs(n) < 0.0001 || Math.abs(n) >= 1e7) ? scientific : format).format(n);
  const labels = [text.min, text.q1, text.median, text.q3, text.max];
  return {text, error: null, points: points.map((n, i) => ({label: labels[i], value: number(n), position: position(n)})),
    outliers: outliers.map(n => ({value: number(n), position: position(n)}))};
}
