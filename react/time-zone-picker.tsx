import React, {useId} from 'react';
import {timeZonePickerModel} from '../shared/time-zone-picker';
export {supportedTimeZones} from '../shared/time-zone-picker';

export interface BaftTimeZonePickerProps {
  label: string; timeZones: readonly string[]; value: string | null; onValueChange?: (value: string | null) => void;
  referenceTime?: number; locale?: string; dir?: 'rtl' | 'ltr'; name?: string; disabled?: boolean; required?: boolean;
}
export function BaftTimeZonePicker({label, timeZones, value, onValueChange, referenceTime, locale = 'fa', dir, name,
  disabled, required}: BaftTimeZonePickerProps) {
  const id = useId(), m = timeZonePickerModel(timeZones, value, locale, referenceTime);
  const descriptions = [m.error === null && m.reference && id + '-reference', m.error === null && m.unavailable && id + '-warning'].filter(Boolean).join(' ') || undefined;
  return <div className="bf-time-zone" lang={locale} dir={dir}>
    <label htmlFor={id}>{label}</label>
    {m.error !== null ? <><select id={id} disabled aria-describedby={id + '-error'}><option>{m.text.placeholder}</option></select>
      <p id={id + '-error'} role="status">{m.error}</p></> : <>
      <select id={id} name={name} dir="auto" value={m.selected} disabled={disabled || !m.groups.length} required={required}
        aria-describedby={descriptions} onChange={event => onValueChange?.(event.currentTarget.value || null)}>
        <option value="">{m.text.placeholder}</option>
        {m.groups.map(group => <optgroup key={group.region} label={group.region}>
          {group.items.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
        </optgroup>)}
      </select>
      {!m.groups.length && <p role="status">{m.text.empty}</p>}
      {m.reference && <p id={id + '-reference'} className="bf-time-zone__hint">{m.text.offsets} <bdi>{m.reference}</bdi></p>}
      {m.unavailable && <p id={id + '-warning'} role="status">{m.text.unavailable}</p>}
    </>}
  </div>;
}
