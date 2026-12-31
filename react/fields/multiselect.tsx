import React, {useState} from 'react';
import {groupOptions, setSelected, type BaftFieldKey, type BaftFieldOption} from '../../shared/fields/options';
import {fieldMessages, type BaftOptionFieldLocale} from '../../shared/fields/messages';

export interface BaftMultiSelectProps {
  locale?: BaftOptionFieldLocale;
  label: string; options: readonly BaftFieldOption[]; value: readonly BaftFieldKey[];
  onChange: (value: BaftFieldKey[]) => void; disabled?: boolean; name?: string;
}
export function BaftMultiSelect({label, options, value, onChange, disabled, name, locale = 'fa'}: BaftMultiSelectProps) {
  const messages = fieldMessages[locale];
  const [search,setSearch] = useState('');
  const groups = groupOptions(options, search), enabled = groups.flatMap(g => g.items).filter(o => !o.disabled);
  const all = enabled.length > 0 && enabled.every(o => value.includes(o.key));
  return <fieldset className="bf-option-field" disabled={disabled}><legend>{label}</legend>
    <label>{messages.search} <input type="search" value={search} onChange={e => setSearch(e.target.value)} /></label>
    <span className="bf-option-count" role="status" aria-atomic="true">{messages.selectedCount(value.length)}</span>
    <button type="button" disabled={!enabled.length} onClick={() => onChange(setSelected(value, enabled, !all))}>{all ? messages.deselectResults : messages.selectResults}</button>
    {!!groups.length && <div className="bf-option-results" role="group" aria-label={messages.options}
      aria-disabled={disabled || undefined} tabIndex={disabled ? -1 : 0}>
    {groups.map(g => <fieldset key={g.name}><legend>{g.name || messages.ungrouped}</legend>{g.items.map(o =>
      <label key={`${typeof o.key}:${o.key}`}><input type="checkbox" disabled={o.disabled} checked={value.includes(o.key)} onChange={e => onChange(setSelected(value,[o],e.target.checked))} /> {o.label}</label>)}</fieldset>)}
    </div>}
    {!groups.length && <span role="status">{messages.empty}</span>}
    {name && value.map(k => <input key={`${typeof k}:${k}`} type="hidden" name={name} value={k} />)}
  </fieldset>;
}
