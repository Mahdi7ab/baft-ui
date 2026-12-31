import {controlLocale} from './control-locale';

export interface BaftDivergingBar {label: string; value: number | null | undefined}

/** Use a symmetric scale so equal positive and negative magnitudes have equal lengths. */
export function divergingBarModel(values: readonly BaftDivergingBar[], locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa ? {invalid: 'داده‌های نمودار معتبر نیستند.', empty: 'داده‌ای برای نمایش وجود ندارد.',
    missing: 'بدون داده', negative: 'منفی', positive: 'مثبت', zero: 'صفر', scale: 'مقیاس'} :
    {invalid: 'The chart data is invalid.', empty: 'No data to display.', missing: 'No data',
      negative: 'Negative', positive: 'Positive', zero: 'Zero', scale: 'Scale'};
  if (!Array.isArray(values) || (values as readonly BaftDivergingBar[]).some(item => !item ||
    typeof item.label !== 'string' || !item.label.trim() || (item.value != null && !Number.isFinite(item.value)))) {
    return {text, error: text.invalid} as const;
  }
  const data = values as readonly BaftDivergingBar[];
  const max = data.reduce((n, item) => Math.max(n, Math.abs(item.value ?? 0)), 0);
  let signed: Intl.NumberFormat;
  try {signed = new Intl.NumberFormat(locale, {maximumSignificantDigits: 17, signDisplay: 'exceptZero'});}
  catch {signed = new Intl.NumberFormat('fa', {maximumSignificantDigits: 17, signDisplay: 'exceptZero'});}
  return {text, error: null, zero: format.format(0), min: signed.format(-max || 0), max: signed.format(max),
    hasScale: max > 0, rows: data.map(item => {
      const value = item.value, tone = value == null ? 'missing' : value < 0 ? 'negative' : value > 0 ? 'positive' : 'zero';
      return {label: item.label, tone, width: value == null || max === 0 ? 0 : Math.abs(value) / max * 50,
        formatted: value == null ? text.missing : signed.format(value === 0 ? 0 : value)};
    })} as const;
}
