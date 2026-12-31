import {controlLocale} from './control-locale';

export interface BaftPivotRecord {row: string; column: string; value: number | null | undefined}
export type BaftPivotAggregation = 'sum' | 'average' | 'count';

type Bucket = {count: number; sum: number; mean: number};
const bucket = (): Bucket => ({count: 0, sum: 0, mean: 0});

/** Group long-form records in first-seen order. Totals are calculated from the original records. */
export function pivotTableModel(records: readonly BaftPivotRecord[], aggregation: BaftPivotAggregation = 'sum', locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa ? {invalid: 'داده‌های جدول محوری معتبر نیستند.', large: 'تعداد خانه‌ها برای نمایش جدول بسیار زیاد است.',
    empty: 'داده‌ای برای نمایش وجود ندارد.', missing: 'بدون داده', row: 'ردیف', total: 'مجموع',
    average: 'میانگین', count: 'تعداد', sum: 'جمع', scroll: 'برای دیدن ستون‌های بیشتر افقی پیمایش کنید.', region: 'جدول محوری'} :
    {invalid: 'The pivot table data is invalid.', large: 'There are too many cells to display.',
      empty: 'No data to display.', missing: 'No data', row: 'Row', total: 'Total',
      average: 'Average', count: 'Count', sum: 'Sum', scroll: 'Scroll horizontally to see more columns.', region: 'Pivot table'};
  if (!Array.isArray(records) || !['sum', 'average', 'count'].includes(aggregation)) return {text, error: text.invalid} as const;
  const rows = new Map<string, Bucket>(), columns = new Map<string, Bucket>(), cells = new Map<string, Map<string, Bucket>>();
  const grand = bucket();
  const add = (target: Bucket, value: number) => {
    target.count++;
    if (aggregation === 'sum') target.sum += value;
    if (aggregation === 'average') target.mean = target.mean * ((target.count - 1) / target.count) + value / target.count;
    return Number.isFinite(target.sum) && Number.isFinite(target.mean);
  };
  for (const record of records as readonly BaftPivotRecord[]) {
    if (!record || typeof record.row !== 'string' || !record.row.trim() || typeof record.column !== 'string' || !record.column.trim() ||
      (record.value != null && (typeof record.value !== 'number' || !Number.isFinite(record.value)))) return {text, error: text.invalid} as const;
    if (!rows.has(record.row)) rows.set(record.row, bucket());
    if (!columns.has(record.column)) columns.set(record.column, bucket());
    if (rows.size * columns.size > 10_000) return {text, error: text.large} as const;
    if (!cells.has(record.row)) cells.set(record.row, new Map());
    const row = cells.get(record.row)!;
    if (!row.has(record.column)) row.set(record.column, bucket());
    if (record.value != null && ![row.get(record.column)!, rows.get(record.row)!, columns.get(record.column)!, grand]
      .every(target => add(target, record.value!))) return {text, error: text.invalid} as const;
  }
  const result = (value?: Bucket) => {
    if (!value || (!value.count && aggregation !== 'count')) return null;
    const n = aggregation === 'count' ? value.count : aggregation === 'average' ? value.mean : value.sum;
    return format.format(n === 0 ? 0 : n);
  };
  const columnLabels = [...columns.keys()];
  return {text, error: null, columns: columnLabels, rows: [...rows].map(([label, total]) => ({
    label, cells: columnLabels.map(column => result(cells.get(label)?.get(column))), total: result(total),
  })), columnTotals: [...columns.values()].map(result), grandTotal: records.length ? result(grand) : null,
    aggregationLabel: text[aggregation]} as const;
}
