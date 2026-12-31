import {controlLocale} from './control-locale';

export interface BaftRankSeries {
  label: string;
  /** One rank per period. Rank 1 is highest. Null marks a missing observation. */
  ranks: readonly (number | null | undefined)[];
}

/** Build a rank chart without connecting across missing observations. */
export function bumpChartModel(periods: readonly string[], series: readonly BaftRankSeries[], locale = 'fa', dir?: 'rtl' | 'ltr') {
  const {fa, format} = controlLocale(locale);
  const direction = dir ?? (fa ? 'rtl' : 'ltr');
  const text = fa ? {invalid: 'داده‌های رتبه معتبر نیستند.', empty: 'داده‌ای برای نمایش وجود ندارد.', rank: 'رتبه',
    period: 'دوره', series: 'مجموعه', missing: 'بدون داده', details: 'مشاهدهٔ جدول رتبه‌ها', rankHint: 'رتبهٔ ۱ بالاترین رتبه است.',
    scroll: 'برای دیدن دوره‌های بیشتر افقی پیمایش کنید.', region: 'نمودار تغییر رتبه'} :
    {invalid: 'The rank data is invalid.', empty: 'No data to display.', rank: 'Rank', period: 'Period', series: 'Series', rankHint: 'Rank 1 is highest.',
      missing: 'No data', details: 'View rank data', scroll: 'Scroll horizontally to see more periods.', region: 'Rank chart'};
  const labelsValid = (labels: readonly string[]) => Array.isArray(labels) && Array.from(labels).every(label =>
    typeof label === 'string' && !!label.trim()) && new Set(labels).size === labels.length;
  if (!labelsValid(periods) || periods.length > 8 || !Array.isArray(series) || series.length > 4 ||
    !labelsValid(series.map(item => item?.label)) || series.some(item => !Array.isArray(item.ranks) || item.ranks.length !== periods.length ||
      item.ranks.some((rank: number | null | undefined) => rank != null && (!Number.isInteger(rank) || rank < 1 || rank > 10)))) return {text, direction, error: text.invalid} as const;
  const data = series as readonly BaftRankSeries[];
  if (periods.length < 2 || !data.some(item => item.ranks.some(rank => rank != null))) return {text, direction, error: text.empty} as const;
  const max = Math.max(2, ...data.flatMap(item => item.ranks.filter((rank): rank is number => rank != null)));
  const ticks = Array.from({length: max}, (_, i) => ({position: i / (max - 1) * 100, label: format.format(i + 1)}));
  const rows = data.map((item, index) => {
    const points = Array.from(item.ranks, (rank, i) => {
      if (rank == null) return null;
      const x = (i + .5) / periods.length * 100;
      return {x: direction === 'rtl' ? 100 - x : x, y: (rank - 1) / (max - 1) * 100, label: format.format(rank)};
    });
    const path = points.map((point, i) => !point ? '' : `${i && points[i - 1] ? 'L' : 'M'}${point.x} ${point.y}`).join(' ');
    return {label: item.label, index, points, path};
  });
  return {text, error: null, direction, periods, ticks, rows, minWidth: `${periods.length * 6 + 3}rem`} as const;
}
