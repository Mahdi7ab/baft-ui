import {controlLocale} from './control-locale';

export type BaftMetricChangeFormat = 'percent' | 'absolute';
export type BaftMetricBetter = 'higher' | 'lower';
export type BaftMetricDirection = 'up' | 'down' | 'flat' | 'unknown';

export function metricChangeModel(value: number | null | undefined, previous: number | null | undefined,
  format: BaftMetricChangeFormat = 'percent', better: BaftMetricBetter = 'higher', locale = 'fa') {
  const {fa} = controlLocale(locale);
  const labels = fa
    ? {up: 'افزایش', down: 'کاهش', flat: 'بدون تغییر', unknown: 'داده ناموجود', unavailable: 'درصد قابل محاسبه نیست',
      positive: 'تغییر مطلوب', negative: 'تغییر نامطلوب'}
    : {up: 'Increase', down: 'Decrease', flat: 'No change', unknown: 'Data unavailable', unavailable: 'Percentage unavailable',
      positive: 'Favorable', negative: 'Unfavorable'};
  const delta = typeof value === 'number' && typeof previous === 'number' ? value - previous : NaN;
  const direction: BaftMetricDirection = !Number.isFinite(delta) ? 'unknown' : delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat';
  const tone = direction === 'up' ? better === 'higher' ? 'positive' : 'negative'
    : direction === 'down' ? better === 'lower' ? 'positive' : 'negative' : 'neutral';
  const description = labels[direction] + (tone === 'neutral' ? '' : ' · ' + labels[tone]);
  if (direction === 'unknown') return {direction, tone, description: labels.unknown, display: '—'};
  if (format === 'percent' && previous === 0)
    return {direction, tone, description: description + ' · ' + labels.unavailable, display: '—'};
  const amount = format === 'percent' ? delta / Math.abs(previous || 1) : delta;
  if (!Number.isFinite(amount)) return {direction, tone, description: description + ' · ' + labels.unavailable, display: '—'};
  const options: Intl.NumberFormatOptions = {style: format === 'percent' ? 'percent' : 'decimal',
    maximumFractionDigits: 2, signDisplay: 'exceptZero'};
  let formatter: Intl.NumberFormat;
  try {formatter = new Intl.NumberFormat(locale, options);} catch {formatter = new Intl.NumberFormat('fa', options);}
  const tiny = direction !== 'flat' && Math.abs(amount) < (format === 'percent' ? .0001 : .01);
  const threshold = format === 'percent' ? .0001 : .01;
  const display = tiny ? '< ' + formatter.formatToParts(threshold).filter(part => part.type !== 'plusSign').map(part => part.value).join('')
    : formatter.format(amount);
  return {direction, tone, description, display};
}
