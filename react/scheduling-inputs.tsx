import React, {useId} from 'react';
import {baftWeekdays, defaultDurationSeconds, durationPickerModel, toggleWeekday, weekdayPickerModel, type BaftWeekday} from '../shared/scheduling-inputs';
export {baftWeekdays, defaultDurationSeconds, formatBaftDuration, toggleWeekday, type BaftWeekday} from '../shared/scheduling-inputs';

export interface BaftWeekdayPickerProps {
  label: string; value: readonly BaftWeekday[]; onValueChange?: (days: BaftWeekday[]) => void;
  weekStartsOn?: BaftWeekday; locale?: string; dir?: 'rtl' | 'ltr'; name?: string; disabled?: boolean; showActions?: boolean;
}
export function BaftWeekdayPicker({label, value, onValueChange, weekStartsOn, locale = 'fa', dir, name, disabled, showActions = true}: BaftWeekdayPickerProps) {
  const m = weekdayPickerModel(value, locale, weekStartsOn);
  return <fieldset className="bf-weekdays" lang={locale} dir={dir} disabled={disabled}>
    <legend>{label}</legend>
    <div className="bf-weekdays__options">{m.days.map(({day, label, checked}) =>
      <label key={day} className="bf-weekdays__option"><input type="checkbox" name={name} value={day} checked={checked}
        onChange={() => {if (!disabled) onValueChange?.(toggleWeekday(m.selected, day));}}/><span>{label}</span></label>)}</div>
    <div className="bf-weekdays__footer"><span role="status">{m.invalid ? m.text.invalid : m.text.count(m.selected.length)}</span>
      {showActions && <><button type="button" disabled={disabled} aria-disabled={m.selected.length === 7 || undefined}
        onClick={() => {if (!disabled && m.selected.length !== 7) onValueChange?.([...baftWeekdays]);}}>{m.text.all}</button>
        <button type="button" disabled={disabled} aria-disabled={!m.selected.length || undefined}
          onClick={() => {if (!disabled && m.selected.length) onValueChange?.([]);}}>{m.text.clear}</button></>}
    </div>
  </fieldset>;
}

export interface BaftDurationPickerProps {
  label: string; value: number | null; onValueChange?: (seconds: number | null) => void; options?: readonly number[];
  locale?: string; dir?: 'rtl' | 'ltr'; name?: string; disabled?: boolean; required?: boolean;
}
export function BaftDurationPicker({label, value, onValueChange, options = defaultDurationSeconds, locale = 'fa', dir, name, disabled, required}: BaftDurationPickerProps) {
  const id = useId(), m = durationPickerModel(options, value, locale);
  return <div className="bf-duration" lang={locale} dir={dir}>
    <label htmlFor={id}>{label}</label>
    <select id={id} name={name} value={m.selected ?? ''} disabled={disabled || m.invalid || !m.items.length} required={required}
      aria-describedby={m.invalid || !m.items.length || m.unavailable ? id + '-status' : undefined}
      onChange={event => {const raw = event.currentTarget.value; if (!disabled && !m.invalid) onValueChange?.(raw === '' ? null : Number(raw));}}>
      <option value="">{m.text.placeholder}</option>
      {m.items.map(item => <option key={item.seconds} value={item.seconds}>{item.label}</option>)}
    </select>
    {(m.invalid || !m.items.length || m.unavailable) && <p id={id + '-status'} role="status">{m.invalid ? m.text.invalid : !m.items.length ? m.text.empty : m.text.unavailable}</p>}
  </div>;
}
