export const ratingStarPath = 'M12 2.5 14.9 8.4 21.4 9.3 16.7 13.9 17.8 20.4 12 17.3 6.2 20.4 7.3 13.9 2.6 9.3 9.1 8.4Z';

export function ratingModel(value = 0, max = 5, locale = 'fa') {
  const count = Number.isFinite(max) ? Math.min(10, Math.max(1, Math.floor(max))) : 5;
  const current = Number.isFinite(value) ? Math.min(count, Math.max(0, Math.round(value))) : 0;
  let formatter: Intl.NumberFormat, fa: boolean;
  try {
    formatter = new Intl.NumberFormat(locale);
    fa = new Intl.Locale(locale).language === 'fa';
  } catch {
    formatter = new Intl.NumberFormat('fa');
    fa = true;
  }
  const describe = (n: number) => fa
    ? `${formatter.format(n)} از ${formatter.format(count)}`
    : `${formatter.format(n)} of ${formatter.format(count)}`;
  return {current, count, stars: Array.from({length: count}, (_, i) => i + 1), describe};
}
