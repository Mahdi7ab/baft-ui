export interface BaftComparisonColumn {id: string; label: string}
export type BaftComparisonValue = string | number | boolean | null | undefined;
export interface BaftComparisonRow {id: string; label: string; values: Readonly<Record<string, BaftComparisonValue>>}

export function comparisonTableModel(columns: readonly BaftComparisonColumn[] | null | undefined,
  rows: readonly BaftComparisonRow[] | null | undefined, locale = 'fa') {
  let fa: boolean, format: Intl.NumberFormat;
  try {fa = new Intl.Locale(locale).language === 'fa'; format = new Intl.NumberFormat(locale, {maximumSignificantDigits: 17});}
  catch {fa = true; format = new Intl.NumberFormat('fa', {maximumSignificantDigits: 17});}
  const text = fa ? {feature: 'ویژگی', yes: 'بله', no: 'خیر', missing: 'ثبت نشده', empty: 'داده‌ای برای مقایسه وجود ندارد.',
    invalid: 'ستون‌ها یا ردیف‌های مقایسه معتبر نیستند.', scroll: 'در صورت نیاز برای دیدن ستون‌های دیگر پیمایش کنید.'}
    : {feature: 'Feature', yes: 'Yes', no: 'No', missing: 'Not provided', empty: 'No comparison data to display.',
      invalid: 'The comparison columns or rows are invalid.', scroll: 'Scroll to see additional columns when needed.'};
  const valid = (items: readonly {id: string; label: string}[]) => items.every(item => item && typeof item.id === 'string' && item.id.trim() &&
    typeof item.label === 'string' && item.label.trim()) && new Set(items.map(item => item.id)).size === items.length;
  if (columns == null || rows == null || (Array.isArray(columns) && !columns.length) || (Array.isArray(rows) && !rows.length)) return {text, error: text.empty};
  if (!Array.isArray(columns) || !Array.isArray(rows) || !valid(columns) || !valid(rows)) return {text, error: text.invalid};
  const value = (v: BaftComparisonValue) => typeof v === 'boolean' ? (v ? text.yes : text.no)
    : typeof v === 'number' && Number.isFinite(v) ? format.format(v)
    : typeof v === 'string' && v.trim() ? v : text.missing;
  return {text, error: null, columns, rows: rows.map(row => ({id: row.id, label: row.label,
    cells: columns.map(column => value(row.values?.[column.id]))}))};
}
