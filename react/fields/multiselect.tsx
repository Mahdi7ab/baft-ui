import React, {useState} from 'react';
import {groupOptions, setSelected, type BaftFieldKey, type BaftFieldOption} from '../../shared/fields/options';

export interface BaftMultiSelectProps {
  label: string; options: readonly BaftFieldOption[]; value: readonly BaftFieldKey[];
  onChange: (value: BaftFieldKey[]) => void; disabled?: boolean; name?: string;
}
export function BaftMultiSelect({label, options, value, onChange, disabled, name}: BaftMultiSelectProps) {
  const [search,setSearch] = useState('');
  const groups = groupOptions(options, search), visible = groups.flatMap(g => g.items);
  const all = visible.filter(o => !o.disabled).every(o => value.includes(o.key));
  return <fieldset className="bf-option-field" disabled={disabled}><legend>{label}</legend>
    <label>جستجو <input type="search" value={search} onChange={e => setSearch(e.target.value)} /></label>
    <button type="button" disabled={!visible.some(o => !o.disabled)} onClick={() => onChange(setSelected(value, visible, !all))}>{all && visible.length ? 'لغو انتخاب نتایج' : 'انتخاب نتایج'}</button>
    {groups.map(g => <fieldset key={g.name}><legend>{g.name || 'بدون گروه'}</legend>{g.items.map(o =>
      <label key={`${typeof o.key}:${o.key}`}><input type="checkbox" disabled={o.disabled} checked={value.includes(o.key)} onChange={e => onChange(setSelected(value,[o],e.target.checked))} /> {o.label}</label>)}</fieldset>)}
    {!visible.length && <span role="status">نتیجه‌ای یافت نشد</span>}
    {name && value.map(k => <input key={`${typeof k}:${k}`} type="hidden" name={name} value={k} />)}
  </fieldset>;
}
