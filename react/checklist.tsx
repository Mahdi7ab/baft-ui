import React from 'react';
import {checklistChange, checklistModel, type BaftChecklistItem} from '../shared/checklist';
export type {BaftChecklistItem} from '../shared/checklist';

export interface BaftChecklistProps {
  label: string;
  items: readonly BaftChecklistItem[];
  checkedIds: readonly string[];
  onCheckedChange?: (ids: string[]) => void;
  selectAll?: boolean;
  disabled?: boolean;
  locale?: string;
  dir?: 'rtl' | 'ltr';
}

export function BaftChecklist({label, items, checkedIds, onCheckedChange, selectAll = true, disabled = false, locale = 'fa', dir}: BaftChecklistProps) {
  const m = checklistModel(items, checkedIds, locale);
  const change = (id?: string) => {
    if (disabled) return;
    const next = checklistChange(items, checkedIds, id);
    if (next) onCheckedChange?.(next);
  };
  return <fieldset className="bf-checklist" lang={locale} dir={dir} disabled={disabled}>
    <legend>{label}</legend>
    {m.error ? <p>{m.error}</p> : m.total === 0 ? <p>{m.text.empty}</p> : <>
      <p className="bf-checklist__progress" aria-live="polite">{m.progress}</p>
      {selectAll && <label className="bf-checklist__all">
        <input type="checkbox" checked={m.allChecked} disabled={!m.canSelectAll}
          ref={el => {if (el) el.indeterminate = m.mixed;}} onChange={() => change()}/>{m.text.all}
      </label>}
      <ul>{m.items.map(item => <li key={item.id} data-checked={item.checked || undefined}>
        <label><input type="checkbox" checked={item.checked} disabled={item.disabled} onChange={() => change(item.id)}/>
          <span>{item.label}{item.description && <small>{item.description}</small>}</span>
        </label>
      </li>)}</ul>
    </>}
  </fieldset>;
}
