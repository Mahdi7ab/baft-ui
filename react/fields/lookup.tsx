import React, {useState} from 'react';
import type {BaftFieldKey, BaftFieldOption} from '../../shared/fields/options';
import {lookupChoices, optionId} from '../../shared/fields/lookup';
import {fieldMessages, type BaftOptionFieldLocale} from '../../shared/fields/messages';

export interface BaftLookupProps<T extends BaftFieldOption> {
  locale?: BaftOptionFieldLocale;
  label: string; options: readonly T[]; value: BaftFieldKey | null; disabled?: boolean; name?: string;
  onChange: (key: BaftFieldKey | null, entity: T | null) => void;
  onSearch?: (text: string) => void;
  /** Optional launch point for an application-owned extended entity browser. */
  onBrowse?: () => void;
}
export function BaftLookup<T extends BaftFieldOption>({label, options, value, disabled, name, locale = 'fa', onChange, onSearch, onBrowse}: BaftLookupProps<T>) {
  const messages = fieldMessages[locale];
  const [search,setSearch] = useState('');
  const {matches,choices} = lookupChoices(options,value,search);
  const selectedId = optionId(value);
  return <fieldset className="bf-option-field" disabled={disabled}><legend>{label}</legend>
    <label>{messages.search} <input type="search" value={search} onChange={e => {setSearch(e.target.value); onSearch?.(e.target.value);}}/></label>
    <label>{messages.select} <select value={selectedId} onChange={e => {
      const entity = choices.find(o => optionId(o.key) === e.target.value) ?? null;
      onChange(entity?.key ?? null,entity);
    }}><option value="">{messages.unselected}</option>
      {value !== null && !choices.some(o => o.key === value) && <option value={selectedId} disabled>{value}</option>}
      {choices.map(o => <option key={optionId(o.key)} value={optionId(o.key)} disabled={o.disabled}>{o.label}</option>)}
    </select></label>
    {!matches.length && <span role="status">{messages.empty}</span>}
    {onBrowse && <button type="button" onClick={onBrowse}>{messages.browse}</button>}
    {name && value !== null && <input type="hidden" name={name} value={value}/>}
  </fieldset>;
}
export {BaftLookup as BaftEntityPicker};
