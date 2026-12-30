import React, {useId, useState} from 'react';
import {dateCalendarState, dateCalendarTitle} from '../../shared/calendar/date-calendar';
import {pickerClearLabel, type Bound} from '../../shared/calendar/composition';
import type {BaftCalendar, BaftCalendarLocale} from '../../shared/calendar/systems';
import {CalendarGrid} from './grid';

export interface BaftDateCalendarProps {
  value?: string | null; defaultValue?: string | null; onChange?: (date: string | null) => void;
  label?: string; calendar?: BaftCalendar; locale?: BaftCalendarLocale; min?: string; max?: string;
  disabled?: boolean; clearable?: boolean; name?: string;
}

/** An always-visible date selector. Values and bounds use Gregorian YYYY-MM-DD. */
export function BaftDateCalendar({value, defaultValue = null, onChange, label, calendar, locale, min, max, disabled, clearable, name}: BaftDateCalendarProps) {
  const [local, setLocal] = useState(defaultValue), id = useId();
  const model = value === undefined ? local : value;
  const state = dateCalendarState(model, min, max, calendar, locale);
  function change(date: Bound) {
    if (disabled || state.invalidBounds || date === model) return;
    const next = date ?? null;
    if (value === undefined) setLocal(next);
    onChange?.(next);
  }
  return <fieldset className="bf-calendar bf-date-calendar" disabled={disabled} lang={locale ?? 'fa'}
    aria-invalid={state.message ? true : undefined} aria-describedby={state.message ? id : undefined}>
    <legend>{label || dateCalendarTitle(locale)}</legend>
    {!state.invalidBounds && <CalendarGrid inline calendar={state.calendar} locale={locale} selected={state.selected}
      min={state.min} max={state.max} label={label || dateCalendarTitle(locale)} disabled={disabled} onSelect={change}/>}
    {clearable && <button type="button" className="bf-calendar-clear" aria-disabled={!model || undefined}
      onClick={() => {if (model) change(null);}}>{pickerClearLabel('date', locale)}</button>}
    {state.message && <p className="bf-calendar-error" id={id} role="status">{state.message}</p>}
    {name && <input type="hidden" name={name} value={state.selected ?? ''} disabled={disabled}/>}
  </fieldset>;
}
