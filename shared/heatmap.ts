export interface BaftHeatmapRow {
  readonly label: string;
  readonly values: readonly (number | null | undefined)[];
}
export interface BaftHeatmapCell {
  readonly rowIndex: number;
  readonly columnIndex: number;
  readonly row: string;
  readonly column: string;
  readonly value: number;
  readonly formattedValue: string;
}
export interface BaftHeatmapOptions {
  label: string;
  description?: string;
  columns: readonly string[];
  rows: readonly BaftHeatmapRow[];
  min?: number;
  max?: number;
  locale?: string;
  interactive?: boolean;
}

/** Match values to columns by position. Missing values never contribute to the scale. */
export function heatmapModel({columns, rows, min, max, locale = 'fa'}: BaftHeatmapOptions) {
  let format: Intl.NumberFormat, fa: boolean;
  try {
    format = new Intl.NumberFormat(locale, {maximumSignificantDigits: 17});
    fa = new Intl.Locale(locale).language === 'fa';
  } catch {
    format = new Intl.NumberFormat('fa', {maximumSignificantDigits: 17});
    fa = true;
  }
  const values = rows.flatMap(row => columns.flatMap((_, i) => {
    const value = row.values[i];
    return typeof value === 'number' && Number.isFinite(value) ? [value] : [];
  }));
  let low = Number.isFinite(min) ? min! : values.reduce((a, b) => Math.min(a, b), Infinity);
  let high = Number.isFinite(max) ? max! : values.reduce((a, b) => Math.max(a, b), -Infinity);
  if (!Number.isFinite(low)) low = 0;
  if (!Number.isFinite(high)) high = low;
  if (low > high) [low, high] = [high, low];
  const level = (value: number) => {
    if (low === high) return 2;
    const span = high - low;
    const fraction = Number.isFinite(span) ? (value - low) / span : (value / 2 - low / 2) / (high / 2 - low / 2);
    return Math.max(0, Math.min(4, Math.round(4 * fraction)));
  };
  const data = rows.map((row, rowIndex) => ({
    label: row.label,
    cells: columns.map((column, columnIndex) => {
      const value = row.values[columnIndex];
      if (typeof value !== 'number' || !Number.isFinite(value)) return null;
      const point: BaftHeatmapCell = {rowIndex, columnIndex, row: row.label, column, value, formattedValue: format.format(value === 0 ? 0 : value)};
      return {point, level: level(value), label: `${row.label} · ${column}: ${point.formattedValue}`};
    }),
  }));
  return {data, low: format.format(low), high: format.format(high), hasValues: values.length > 0,
    text: fa ? {row: 'ردیف', low: 'کم', high: 'زیاد', empty: 'داده‌ای برای نمایش وجود ندارد.', missing: 'بدون داده',
      scroll: 'برای دیدن ستون‌های بیشتر افقی پیمایش کنید.', region: 'جدول نقشهٔ حرارتی'}
      : {row: 'Row', low: 'Low', high: 'High', empty: 'No data to display.', missing: 'No data',
        scroll: 'Scroll horizontally to see more columns.', region: 'Heatmap table'}};
}
