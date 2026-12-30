import {controlLocale} from './control-locale';

export interface BaftChecklistItem {
  id: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

/** A controlled selection in item order. Disabled items retain their selection. */
export function checklistModel(items: readonly BaftChecklistItem[], checkedIds: readonly string[], locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {all: 'انتخاب همه', empty: 'موردی برای انتخاب وجود ندارد.', selected: 'انتخاب‌شده'}
    : {all: 'Select all', empty: 'There are no items to select.', selected: 'selected'};
  if (!Array.isArray(items) || !Array.isArray(checkedIds) ||
    items.some(item => !item || typeof item.id !== 'string' || !item.id.trim() ||
      typeof item.label !== 'string' || !item.label.trim())) {
    return {text, error: fa ? 'داده‌های فهرست معتبر نیستند.' : 'The checklist data is invalid.'} as const;
  }
  const ids = new Set(items.map(item => item.id));
  if (ids.size !== items.length || new Set(checkedIds).size !== checkedIds.length || checkedIds.some(id => !ids.has(id))) {
    return {text, error: fa ? 'داده‌های فهرست معتبر نیستند.' : 'The checklist data is invalid.'} as const;
  }
  const checked = new Set(checkedIds);
  const enabled = items.filter(item => !item.disabled);
  const enabledChecked = enabled.filter(item => checked.has(item.id)).length;
  return {
    text, error: null, items: items.map(item => ({...item, checked: checked.has(item.id)})),
    canSelectAll: enabled.length > 0, allChecked: enabled.length > 0 && enabledChecked === enabled.length,
    mixed: enabledChecked > 0 && enabledChecked < enabled.length,
    count: checked.size, total: items.length,
    progress: fa ? format.format(checked.size) + ' از ' + format.format(items.length) + ' ' + text.selected
      : format.format(checked.size) + ' of ' + format.format(items.length) + ' ' + text.selected,
  } as const;
}

export function checklistChange(items: readonly BaftChecklistItem[], checkedIds: readonly string[], id?: string): string[] | null {
  const model = checklistModel(items, checkedIds, 'en');
  if (model.error) return null;
  const checked = new Set(checkedIds);
  if (id === undefined) {
    if (!model.canSelectAll) return null;
    for (const item of items) if (!item.disabled) {
      if (model.allChecked) checked.delete(item.id); else checked.add(item.id);
    }
  } else {
    const item = items.find(item => item.id === id);
    if (!item || item.disabled) return null;
    if (checked.has(id)) checked.delete(id); else checked.add(id);
  }
  return items.filter(item => checked.has(item.id)).map(item => item.id);
}
