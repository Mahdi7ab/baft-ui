import {controlLocale} from './control-locale';

/** Counts are ordered from one star to the maximum rating. */
export function ratingDistributionModel(counts: readonly number[] | null | undefined, locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa ? {empty: 'هنوز امتیازی ثبت نشده است.', invalid: 'تعداد امتیازها معتبر نیست.', ratings: 'امتیاز'}
    : {empty: 'No ratings yet.', invalid: 'The rating counts are invalid.', ratings: 'ratings'};
  if (counts == null || (Array.isArray(counts) && !counts.length)) return {text, error: text.empty};
  if (!Array.isArray(counts) || counts.length > 10 || counts.some(n => !Number.isSafeInteger(n) || n < 0)) return {text, error: text.invalid};
  let total = 0;
  for (const n of counts) {total += n; if (!Number.isSafeInteger(total)) return {text, error: text.invalid};}
  if (!total) return {text, error: text.empty};
  const localeName = format.resolvedOptions().locale;
  const decimal = new Intl.NumberFormat(localeName, {maximumFractionDigits: 1});
  const percent = new Intl.NumberFormat(localeName, {style: 'percent', maximumFractionDigits: 1});
  const average = counts.reduce((sum, n, i) => sum + n / total * (i + 1), 0);
  const countLabel = (n: number) => `${format.format(n)} ${!fa && n === 1 ? 'rating' : text.ratings}`;
  const rows = counts.map((count, i) => {
    const rating = i + 1, fraction = count / total;
    const label = fa ? `${format.format(rating)} ستاره` : `${format.format(rating)} ${rating === 1 ? 'star' : 'stars'}`;
    const countText = format.format(count), percentText = percent.format(fraction);
    const countUnit = fa ? text.ratings : count === 1 ? 'rating' : text.ratings;
    return {rating, label, countText, countUnit, percentText, width: fraction * 100};
  }).reverse();
  return {text, error: null, average: decimal.format(average), max: format.format(counts.length), totalLabel: countLabel(total), rows};
}
