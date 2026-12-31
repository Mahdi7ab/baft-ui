import {controlLocale} from './control-locale';

export interface BaftRangeBandPoint {
  label: string;
  low: number | null;
  high: number | null;
  value?: number | null;
}
type Coordinate = {x: number; y: number};
const xy = ({x, y}: Coordinate) => x.toFixed(4) + ' ' + y.toFixed(4);
const line = (points: readonly Coordinate[]) => points.map((p, i) => (i ? 'L ' : 'M ') + xy(p)).join(' ');

/** Build contiguous bands and value lines without connecting missing observations. */
export function rangeBandModel(points: readonly BaftRangeBandPoint[], locale = 'fa', rtl = false) {
  const {fa, format} = controlLocale(locale);
  const text = fa ? {invalid: 'داده‌های نمودار معتبر نیستند.', empty: 'داده‌ای برای نمایش وجود ندارد.', missing: 'بدون داده',
    range: 'بازه', value: 'مقدار', scale: 'مقیاس', data: 'جدول داده‌ها', category: 'دسته', low: 'حد پایین', high: 'حد بالا'}
    : {invalid: 'The chart data is invalid.', empty: 'No data to display.', missing: 'No data',
      range: 'Range', value: 'Value', scale: 'Scale', data: 'Data table', category: 'Category', low: 'Lower bound', high: 'Upper bound'};
  if (!Array.isArray(points as unknown)) return {text, error: text.invalid} as const;
  const labels = new Set<string>();
  let min = Infinity, max = -Infinity;
  for (const p of points) {
    if (!p || typeof p.label !== 'string' || !p.label.trim() || labels.has(p.label) ||
      (p.low === null) !== (p.high === null) ||
      (p.low !== null && (!Number.isFinite(p.low) || !Number.isFinite(p.high) || p.low > p.high!)) ||
      (p.value != null && (!Number.isFinite(p.value) || p.low === null || p.value < p.low || p.value > p.high!))) {
      return {text, error: text.invalid} as const;
    }
    labels.add(p.label);
    if (p.low !== null) {min = Math.min(min, p.low); max = Math.max(max, p.high!);}
  }
  if (min === Infinity) return {text, error: text.empty} as const;
  const span = max - min, scale = Math.max(Math.abs(min), Math.abs(max)) || 1;
  const y = (v: number) => {
    if (min === max) return 50;
    const ratio = Number.isFinite(span) ? (v - min) / span : (v / scale - min / scale) / (max / scale - min / scale);
    return 92 - 84 * Math.max(0, Math.min(1, ratio));
  };
  let scientific: Intl.NumberFormat;
  try {scientific = new Intl.NumberFormat(locale, {notation: 'scientific', maximumSignificantDigits: 17});}
  catch {scientific = new Intl.NumberFormat('fa', {notation: 'scientific', maximumSignificantDigits: 17});}
  const formatValue = (v: number | null | undefined) => v == null ? text.missing
    : Math.abs(v) >= 1e9 || (v !== 0 && Math.abs(v) < 1e-5) ? scientific.format(v) : format.format(v);
  const rows = points.map((p, i) => {
    const position = points.length === 1 ? 50 : 5 + 90 * i / (points.length - 1);
    const x = rtl ? 100 - position : position;
    return {label: p.label, low: formatValue(p.low), high: formatValue(p.high), value: formatValue(p.value), x,
      lowY: p.low === null ? null : y(p.low), highY: p.high === null ? null : y(p.high), valueY: p.value == null ? null : y(p.value)};
  });
  const bands: {area: string; lower: string; upper: string}[] = [], values: string[] = [];
  let lower: Coordinate[] = [], upper: Coordinate[] = [], center: Coordinate[] = [];
  const flushBand = () => {
    if (lower.length > 1) bands.push({area: line(upper) + ' ' + lower.slice().reverse().map(p => 'L ' + xy(p)).join(' ') + ' Z',
      lower: line(lower), upper: line(upper)});
    lower = []; upper = [];
  };
  const flushCenter = () => {if (center.length > 1) values.push(line(center)); center = [];};
  for (const row of rows) {
    if (row.lowY === null || row.highY === null) flushBand();
    else {lower.push({x: row.x, y: row.lowY}); upper.push({x: row.x, y: row.highY});}
    if (row.valueY === null) flushCenter(); else center.push({x: row.x, y: row.valueY});
  }
  flushBand(); flushCenter();
  return {text, error: null, rows, bands, values, hasValue: rows.some(r => r.valueY !== null),
    min: formatValue(min), max: formatValue(max)} as const;
}
