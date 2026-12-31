import {controlLocale} from './control-locale';

export function bulkActionSummary(selectedCount: number, totalCount?: number, locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const count = Number.isSafeInteger(selectedCount) ? Math.max(0, selectedCount) : 0;
  const total = totalCount !== undefined && Number.isSafeInteger(totalCount) && totalCount >= count ? totalCount : undefined;
  const summary = fa
    ? total === undefined ? `${format.format(count)} انتخاب شده` : `${format.format(count)} از ${format.format(total)} انتخاب شده`
    : total === undefined ? `${format.format(count)} selected` : `${format.format(count)} of ${format.format(total)} selected`;
  return {count, summary, clear: fa ? 'پاک کردن انتخاب' : 'Clear selection', label: fa ? 'عملیات انتخاب' : 'Selection actions'};
}
