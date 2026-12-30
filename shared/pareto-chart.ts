import {controlLocale} from './control-locale';

export interface BaftParetoItem {label: string; value: number}

/** Categories are ordered by descending value. Ties retain their input order. */
export function paretoModel(items: readonly BaftParetoItem[] | null | undefined, locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {empty: 'داده‌ای برای نمایش وجود ندارد.', invalid: 'داده‌های نمودار معتبر نیستند.', total: 'مجموع', bars: 'میله‌ها: مقدار', line: 'خط: سهم تجمعی',
      details: 'مشاهدهٔ داده‌های نمودار', category: 'دسته', value: 'مقدار', share: 'سهم تجمعی', scroll: 'در صورت نیاز نمودار را افقی پیمایش کنید.'}
    : {empty: 'No data to display.', invalid: 'The chart data is invalid.', total: 'Total', bars: 'Bars: value', line: 'Line: cumulative share',
      details: 'View chart data', category: 'Category', value: 'Value', share: 'Cumulative share', scroll: 'Scroll horizontally if needed.'};
  if (items == null || (Array.isArray(items) && !items.length)) return {text, error: text.empty};
  if (!Array.isArray(items) || items.some(item => !item || typeof item.label !== 'string' || !item.label.trim() ||
    !Number.isFinite(item.value) || item.value < 0)) return {text, error: text.invalid};
  const sorted = items.map((item, index) => ({...item, label: item.label.trim(), index}))
    .sort((a, b) => b.value - a.value || a.index - b.index);
  const total = sorted.reduce((sum, item) => sum + item.value, 0);
  if (!Number.isFinite(total)) return {text, error: text.invalid};
  const max = sorted[0].value;
  const percent = new Intl.NumberFormat(format.resolvedOptions().locale, {style: 'percent', maximumFractionDigits: 1});
  const scientific = new Intl.NumberFormat(format.resolvedOptions().locale, {notation: 'scientific', maximumSignificantDigits: 17});
  const number = (n: number) => (n !== 0 && (Math.abs(n) < .0001 || Math.abs(n) >= 1e7) ? scientific : format).format(n);
  let cumulative = 0;
  const rows = sorted.map((item, index) => {
    cumulative += item.value;
    const share = total ? Math.min(1, cumulative / total) : 0;
    return {label: item.label, value: number(item.value), share: percent.format(share),
      height: max ? item.value / max : 0, cumulative: share, index};
  });
  const width = rows.length * 40;
  const line = rows.map((row, i) => (20 + i * 40) + ' ' + (110 - row.cumulative * 100)).join(' L');
  const dots = rows.map((row, i) => 'M' + (20 + i * 40) + ' ' + (110 - row.cumulative * 100) + 'h.01').join(' ');
  return {text, error: null, total: number(total), max: number(max), zero: number(0), full: percent.format(1), none: percent.format(0),
    rows, width, line: 'M' + line, dots};
}
