import {controlLocale} from '../control-locale';
import {searchMatcher} from '../search-text';

/** IDs are unique within a list. A disabled item cannot be moved. */
export interface BaftTransferOption {id: string; label: string; disabled?: boolean}
export type TransferSide = 'available' | 'selected';
export interface TransferAnnouncement {count: number; revision: number}

/** A new revision lets live regions announce consecutive moves of the same size. */
export function transferAnnouncement(previous: TransferAnnouncement | undefined, count: number): TransferAnnouncement {
  return {count, revision: (previous?.revision ?? 0) + 1};
}
export function formatTransferCount(count: number, locale = 'fa') {return controlLocale(locale).format.format(count);}

export function transferLabels(locale = 'fa') {
  return controlLocale(locale).fa ? {
    available: 'در دسترس', selected: 'انتخاب‌شده', search: 'جست‌وجو', selectAll: 'انتخاب همهٔ موارد نمایان',
    unselectAll: 'لغو انتخاب موارد نمایان', add: 'افزودن موارد انتخابی', remove: 'برداشتن موارد انتخابی',
    empty: 'موردی وجود ندارد', noResults: 'نتیجه‌ای پیدا نشد', moved: (n: number) => `${n.toLocaleString('fa')} مورد جابه‌جا شد.`,
  } : {
    available: 'Available', selected: 'Selected', search: 'Search', selectAll: 'Select visible items',
    unselectAll: 'Unselect visible items', add: 'Add checked items', remove: 'Remove checked items',
    empty: 'No items', noResults: 'No results', moved: (n: number) => `${n.toLocaleString('en')} ${n === 1 ? 'item' : 'items'} moved.`,
  };
}

export function transferItems(options: readonly BaftTransferOption[], value: readonly string[], side: TransferSide, query = '') {
  const selected = new Set(value), matches = searchMatcher(query);
  return options.filter(option => selected.has(option.id) === (side === 'selected') && matches(option.label));
}

export function toggleTransferVisible(checked: readonly string[], visible: readonly BaftTransferOption[]) {
  const enabled = visible.filter(option => !option.disabled).map(option => option.id);
  const next = new Set(checked), all = enabled.length > 0 && enabled.every(id => next.has(id));
  for (const id of enabled) {if (all) next.delete(id); else next.add(id);}
  return [...next];
}

export function transferChecked(checked: readonly string[], visible: readonly BaftTransferOption[]) {
  const marked = new Set(checked);
  return visible.filter(option => !option.disabled && marked.has(option.id)).map(option => option.id);
}

export function setTransferChecked(checked: readonly string[], id: string, selected: boolean) {
  const next = new Set(checked);
  if (selected) next.add(id); else next.delete(id);
  return [...next];
}

/** Preserve IDs supplied by the host even when their options have not loaded yet. */
export function moveTransferItems(options: readonly BaftTransferOption[], value: readonly string[], checked: readonly string[], from: TransferSide) {
  const selected = new Set(value), marked = new Set(checked);
  const moving = options.filter(option => !option.disabled && marked.has(option.id) && selected.has(option.id) === (from === 'selected'));
  const ids = new Set(moving.map(option => option.id));
  return {value: from === 'available' ? [...value, ...ids] : value.filter(id => !ids.has(id)), count: ids.size};
}
