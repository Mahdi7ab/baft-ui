import {controlLocale} from './control-locale';

export type PaginationItem = number | 'start-gap' | 'end-gap';

/** Page numbers are one-based. A zero page count has no selectable pages. */
export function paginationModel(page = 1, totalPages = 1, siblings = 1) {
  const total = Number.isSafeInteger(totalPages) ? Math.max(0, totalPages) : 0;
  const current = total ? Math.min(total, Math.max(1, Number.isSafeInteger(page) ? page : 1)) : 0;
  const radius = Number.isFinite(siblings) ? Math.min(2, Math.max(0, Math.floor(siblings))) : 1;
  const items: PaginationItem[] = [];
  if (total <= 7 + radius * 2) {
    for (let n = 1; n <= total; n++) items.push(n);
  } else {
    const start = Math.max(2, current - radius), end = Math.min(total - 1, current + radius);
    items.push(1);
    if (start === 3) items.push(2); else if (start > 3) items.push('start-gap');
    for (let n = start; n <= end; n++) items.push(n);
    if (end === total - 2) items.push(total - 1); else if (end < total - 2) items.push('end-gap');
    items.push(total);
  }
  return {current, total, items, previous: current > 1, next: current > 0 && current < total};
}

export function paginationLabels(locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  return fa ? {navigation: 'صفحه‌بندی', previous: 'صفحهٔ قبل', next: 'صفحهٔ بعد', page: (n: number) => `صفحهٔ ${format.format(n)}`, format}
    : {navigation: 'Pagination', previous: 'Previous page', next: 'Next page', page: (n: number) => `Page ${format.format(n)}`, format};
}
