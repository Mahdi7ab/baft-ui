import {controlLocale} from './control-locale';

export interface BaftWaterfallItem {
  label: string;
  /** A signed change, or an absolute value when kind is total. */
  value: number;
  kind?: 'change' | 'total';
}

// Sum the decimal representations of input numbers so ordinary decimal changes
// do not leave floating-point residue in the displayed running balance.
interface Decimal {coefficient: bigint; exponent: number}
function decimal(value: number): Decimal {
  const [mantissa, power = '0'] = String(value).split('e');
  const [whole, fraction = ''] = mantissa.split('.');
  return {coefficient: BigInt(whole + fraction), exponent: Number(power) - fraction.length};
}
function addDecimal(a: Decimal, b: Decimal): Decimal {
  const exponent = Math.min(a.exponent, b.exponent);
  return {exponent, coefficient: a.coefficient * 10n ** BigInt(a.exponent - exponent) +
    b.coefficient * 10n ** BigInt(b.exponent - exponent)};
}

/** Prepare cumulative values and a shared, zero-inclusive scale for every row. */
export function waterfallModel(items: readonly BaftWaterfallItem[], locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {empty: 'داده‌ای برای نمایش وجود ندارد.', invalid: 'داده‌های نمودار معتبر نیستند.', increase: 'افزایش', decrease: 'کاهش', total: 'مجموع', unchanged: 'بدون تغییر', balance: 'مانده'}
    : {empty: 'No data to display.', invalid: 'The chart data is invalid.', increase: 'Increase', decrease: 'Decrease', total: 'Total', unchanged: 'No change', balance: 'Balance'};
  let balance = 0, low = 0, high = 0, exact = decimal(0);
  const rows: {label: string; kind: 'increase' | 'decrease' | 'total' | 'unchanged'; value: string; balance: string;
    start: number; end: number}[] = [];
  for (const item of items) {
    if (!item || typeof item.label !== 'string' || !Number.isFinite(item.value) ||
      (item.kind !== undefined && item.kind !== 'change' && item.kind !== 'total')) return {rows: [], text, error: text.invalid, zero: 0};
    const total = item.kind === 'total', start = total ? 0 : balance;
    exact = total ? decimal(item.value) : addDecimal(exact, decimal(item.value));
    const end = Number(`${exact.coefficient}e${exact.exponent}`);
    if (!Number.isFinite(end)) return {rows: [], text, error: text.invalid, zero: 0};
    balance = end; low = Math.min(low, start, end); high = Math.max(high, start, end);
    const kind = total ? 'total' : item.value > 0 ? 'increase' : item.value < 0 ? 'decrease' : 'unchanged';
    rows.push({label: item.label, kind, value: (kind === 'increase' ? '+' : '') + format.format(item.value),
      balance: format.format(balance), start, end});
  }
  if (!rows.length) return {rows: [], text, error: text.empty, zero: 0};
  // Scaling first also keeps the domain finite when it spans extreme signed values.
  const scale = Math.max(Math.abs(low), Math.abs(high)) || 1, bottom = low / scale, span = high / scale - bottom || 1;
  const position = (n: number) => Math.max(0, Math.min(100, (n / scale - bottom) / span * 100));
  return {text, error: null, zero: position(0), rows: rows.map(row => ({...row,
    offset: Math.min(position(row.start), position(row.end)), width: Math.abs(position(row.end) - position(row.start)),
  }))};
}
