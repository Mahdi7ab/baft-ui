import {searchMatcher} from '../search-text';
import {controlLocale} from '../control-locale';
import {observeAnchoredPanel} from '../anchored-panel';

/** IDs must be unique within the field. Selecting an option inserts its label. */
export interface BaftComboboxOption { id: string; label: string; disabled?: boolean }

export function comboboxOptions(options: readonly BaftComboboxOption[], text: string, filter = true) {
  const matches = searchMatcher(text);
  return filter ? options.filter(option => matches(option.label)) : options;
}

/** Arrow navigation skips disabled options and stops at the ends. */
export function comboboxMove(options: readonly BaftComboboxOption[], active: string | null, direction: 1 | -1) {
  const enabled = options.filter(option => !option.disabled);
  if (!enabled.length) return null;
  const index = enabled.findIndex(option => option.id === active);
  if (index < 0) return enabled[direction === 1 ? 0 : enabled.length - 1].id;
  return enabled[Math.max(0, Math.min(enabled.length - 1, index + direction))].id;
}

export function comboboxLabels(locale = 'fa') {
  return controlLocale(locale).fa
    ? {toggle: 'نمایش یا پنهان‌کردن پیشنهادها', empty: 'پیشنهادی پیدا نشد'}
    : {toggle: 'Show or hide suggestions', empty: 'No suggestions found'};
}

/** Scroll the list itself without moving the surrounding page. */
export function revealComboboxOption(list: HTMLElement | null, index: number) {
  if (!list || index < 0) return;
  const option = list.children[index] as HTMLElement | undefined;
  if (!option) return;
  const bounds = list.getBoundingClientRect(), item = option.getBoundingClientRect();
  if (item.top < bounds.top) list.scrollTop -= bounds.top - item.top;
  else if (item.bottom > bounds.bottom) list.scrollTop += item.bottom - bounds.bottom;
}

export function observeComboboxPopup(field: HTMLElement, popup: HTMLElement) {
  const view = field.ownerDocument.defaultView;
  const size = () => popup.style.setProperty('--bf-combobox-width', `${field.getBoundingClientRect().width}px`);
  size();
  const observer = view && typeof view.ResizeObserver === 'function' ? new view.ResizeObserver(size) : undefined;
  observer?.observe(field);
  const stop = observeAnchoredPanel(field, popup, 'bottom', {x: '--bf-combobox-x', y: '--bf-combobox-y'});
  return () => {observer?.disconnect(); stop(); popup.style.removeProperty('--bf-combobox-width');};
}
