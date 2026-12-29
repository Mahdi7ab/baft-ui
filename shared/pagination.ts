import {controlLocale} from './control-locale';

export type PaginationItem = number | 'start-gap' | 'end-gap';
type PaginationLayoutItem = {item: PaginationItem; key: string; layout?: 'wide' | 'compact'; edge?: boolean};

/** Keep the current page and endpoints available as the navigation narrows. */
function paginationLayout(items: PaginationItem[], current: number, total: number): PaginationLayoutItem[] {
  return items.flatMap((item): PaginationLayoutItem[] => {
    if (typeof item !== 'number') return [{item, key: `wide-${item}`, layout: 'wide'}];
    const edge = item === 1 || item === total;
    const nearEdge = (item === 2 && current === 3) || (item === total - 1 && current === total - 2);
    const page: PaginationLayoutItem = {item, key: `page-${item}`, layout: item === current || edge || nearEdge ? undefined : 'wide',
      edge: (edge || nearEdge) && item !== current};
    if (item !== current) return [page];
    const before: PaginationLayoutItem[] = current > 3 ? [{item: 'start-gap', key: 'compact-start', layout: 'compact'}] : [];
    const after: PaginationLayoutItem[] = current < total - 2 ? [{item: 'end-gap', key: 'compact-end', layout: 'compact'}] : [];
    return [...before, page, ...after];
  });
}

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
  return {current, total, items, layoutItems: paginationLayout(items, current, total), previous: current > 1, next: current > 0 && current < total};
}

export function paginationLabels(locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  return fa ? {navigation: 'صفحه‌بندی', previous: 'صفحهٔ قبل', next: 'صفحهٔ بعد', page: (n: number) => `صفحهٔ ${format.format(n)}`,
      current: (n: number, total: number) => `صفحهٔ ${format.format(n)} از ${format.format(total)}`, format}
    : {navigation: 'Pagination', previous: 'Previous page', next: 'Next page', page: (n: number) => `Page ${format.format(n)}`,
      current: (n: number, total: number) => `Page ${format.format(n)} of ${format.format(total)}`, format};
}
