import {controlLocale} from '../control-locale';

/** A filter has a stable, unique ID and a human-readable description. */
export interface BaftActiveFilter {id: string; label: string; value?: string}

export function filterBarLabels(locale = 'fa') {
  return controlLocale(locale).fa
    ? {clear: 'پاک‌کردن همهٔ فیلترها', remove: (name: string) => `حذف فیلتر ${name}`, empty: 'فیلتری فعال نیست'}
    : {clear: 'Clear all filters', remove: (name: string) => `Remove filter ${name}`, empty: 'No active filters'};
}

export function filterName(filter: BaftActiveFilter) {return filter.value ? `${filter.label}: ${filter.value}` : filter.label;}

/** Keep keyboard focus in the bar when a focused remove or clear button disappears. */
export function scheduleFilterFocus(root: HTMLElement | null, previous: HTMLElement | null, removedId?: string) {
  const view = root?.ownerDocument.defaultView;
  if (!root || !view || !previous) return;
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-filter-remove]')];
  const index = buttons.findIndex(button => button.dataset.filterRemove === removedId);
  view.requestAnimationFrame(() => {
    const active = root.ownerDocument.activeElement;
    if (!root.isConnected || (active !== previous && active !== root.ownerDocument.body)) return;
    const remaining = [...root.querySelectorAll<HTMLButtonElement>('[data-filter-remove]')];
    const same = remaining.find(button => button.dataset.filterRemove === removedId);
    (same ?? remaining[Math.min(Math.max(0, index), remaining.length - 1)] ?? root).focus({preventScroll: true});
  });
}
