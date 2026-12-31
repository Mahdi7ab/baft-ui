import {controlLocale} from './control-locale';

export interface BaftSlopeSeries {
  label: string;
  /** Null represents a missing observation. */
  start: number | null;
  end: number | null;
}

/** Compare two periods on one scale. Missing observations never produce a line. */
export function slopeChartModel(periods: readonly [string, string], series: readonly BaftSlopeSeries[],
  locale = 'fa', dir?: 'rtl' | 'ltr') {
  const {fa, format} = controlLocale(locale);
  const direction = dir ?? (fa ? 'rtl' : 'ltr');
  const text = fa
    ? {invalid: 'داده‌های نمودار معتبر نیستند.', empty: 'داده‌ای برای نمایش وجود ندارد.', series: 'مجموعه',
      missing: 'بدون داده', scale: 'مقیاس'}
    : {invalid: 'The chart data is invalid.', empty: 'No data to display.', series: 'Series', missing: 'No data', scale: 'Scale'};
  const labelValid = (value: unknown) => typeof value === 'string' && !!value.trim();
  if (!Array.isArray(periods) || periods.length !== 2 || !periods.every(labelValid) || periods[0] === periods[1] ||
    !Array.isArray(series) || series.length > 4 || series.some(item => !item || !labelValid(item.label) ||
      (item.start !== null && !Number.isFinite(item.start)) || (item.end !== null && !Number.isFinite(item.end))) ||
    new Set(series.map(item => item.label)).size !== series.length) return {text, direction, error: text.invalid} as const;
  const values = series.flatMap(item => [item.start, item.end]).filter((value): value is number => value !== null);
  if (!values.length) return {text, direction, error: text.empty} as const;
  const min = Math.min(...values), max = Math.max(...values), scale = Math.max(Math.abs(min), Math.abs(max)) || 1;
  const span = max - min;
  const y = (value: number | null) => {
    if (value === null) return null;
    if (min === max) return 50;
    // Scaling first avoids overflow when the observations span both numeric extremes.
    const fraction = Number.isFinite(span) ? (value - min) / span :
      (value / scale - min / scale) / (max / scale - min / scale);
    return 94 - 88 * Math.max(0, Math.min(1, fraction));
  };
  const startX = direction === 'rtl' ? 92 : 8, endX = 100 - startX;
  const rows = series.map((item, index) => {
    const startY = y(item.start), endY = y(item.end);
    return {label: item.label, index, startY, endY, start: item.start === null ? text.missing : format.format(item.start),
      end: item.end === null ? text.missing : format.format(item.end),
      path: startY === null || endY === null ? null : `M ${startX} ${startY} L ${endX} ${endY}`};
  });
  return {text, direction, error: null, periods, rows, startX, endX, min: format.format(min), max: format.format(max)} as const;
}
