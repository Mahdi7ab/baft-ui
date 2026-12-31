import React, {useId} from 'react';
import {availabilityModel, type BaftAvailabilitySlot} from '../shared/availability-picker';
import type {BaftCalendar} from '../shared/calendar/systems';
export type {BaftAvailabilitySlot} from '../shared/availability-picker';

export interface BaftAvailabilityPickerProps {
  label: string; slots: readonly BaftAvailabilitySlot[]; value: string | null; onValueChange?: (id: string) => void;
  name?: string; locale?: string; calendar?: BaftCalendar; dir?: 'rtl' | 'ltr'; timeZoneLabel?: string; disabled?: boolean; required?: boolean;
}
export function BaftAvailabilityPicker({label, slots, value, onValueChange, name, locale = 'fa', calendar, dir, timeZoneLabel,
  disabled, required}: BaftAvailabilityPickerProps) {
  const id = useId(), m = availabilityModel(slots, value, locale, calendar);
  return <fieldset className="bf-availability" lang={locale} dir={dir} disabled={disabled} aria-describedby={timeZoneLabel ? `${id}-zone` : undefined}>
    <legend>{label}</legend>
    {timeZoneLabel && <p id={`${id}-zone`} className="bf-availability__zone">{m.text.zone} <bdi>{timeZoneLabel}</bdi></p>}
    {m.error !== null ? <p role="status">{m.error}</p> : <>
      {m.unavailable && <p className="bf-availability__warning" role="status">{m.text.unavailable}</p>}
      {m.noneAvailable && <p role="status">{m.text.empty}</p>}
      {!m.groups.length ? <p>{m.text.empty}</p> : <div className="bf-availability__days">{m.groups.map(day =>
        <div className="bf-availability__day" key={day.date}><p><strong>{day.label}</strong></p>
          <div className="bf-availability__slots">{day.slots.map(slot => <label key={slot.id} className="bf-availability__slot">
            <input type="radio" name={name || id} value={slot.id} checked={m.selected === slot.id} disabled={slot.disabled}
              required={required} aria-label={slot.accessible} onChange={() => onValueChange?.(slot.id)}/><bdi>{slot.label}</bdi>
          </label>)}</div>
        </div>)}</div>}
    </>}
  </fieldset>;
}
