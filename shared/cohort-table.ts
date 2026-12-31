import {controlLocale} from './control-locale';

export interface BaftCohort {
  label: string;
  size: number;
  /** Retained counts by period. Null marks an unobserved period. */
  retained: readonly (number | null | undefined)[];
}

/** Calculate retention from the original cohort size, preserving unobserved periods. */
export function cohortTableModel(periods: readonly string[], cohorts: readonly BaftCohort[], locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const percent = new Intl.NumberFormat(format.resolvedOptions().locale, {style: 'percent', maximumFractionDigits: 1});
  const text = fa ? {invalid: 'داده‌های گروه‌ها معتبر نیستند.', empty: 'داده‌ای برای نمایش وجود ندارد.',
    cohort: 'گروه', size: 'اندازهٔ گروه', missing: 'هنوز مشاهده نشده', scroll: 'برای دیدن ستون‌های بیشتر افقی پیمایش کنید.',
    region: 'جدول نگهداشت', count: 'تعداد باقی‌مانده'} :
    {invalid: 'The cohort data is invalid.', empty: 'No data to display.', cohort: 'Cohort', size: 'Cohort size',
      missing: 'Not observed', scroll: 'Scroll horizontally to see more columns.', region: 'Retention table', count: 'Retained'};
  const labelsValid = (labels: readonly string[]) => Array.isArray(labels) && Array.from(labels).every(label =>
    typeof label === 'string' && !!label.trim()) && new Set(labels).size === labels.length;
  if (!Array.isArray(periods) || !labelsValid(periods) || periods.length > 24 || !Array.isArray(cohorts) || cohorts.length > 50 ||
    !labelsValid(cohorts.map(cohort => cohort?.label)) || cohorts.some(cohort => !Number.isSafeInteger(cohort.size) || cohort.size <= 0 ||
      !Array.isArray(cohort.retained) || cohort.retained.length !== periods.length || cohort.retained.some((value: number | null | undefined) =>
        value != null && (!Number.isSafeInteger(value) || value < 0 || value > cohort.size)))) return {text, error: text.invalid} as const;
  const data = cohorts as readonly BaftCohort[];
  return {text, error: null, periods, rows: data.map(cohort => ({label: cohort.label, size: format.format(cohort.size),
    cells: Array.from(cohort.retained, value => value == null ? null : {
      count: format.format(value), rate: percent.format(value / cohort.size), level: Math.round(value / cohort.size * 4),
    })}))} as const;
}
