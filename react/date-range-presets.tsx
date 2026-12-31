import React, {useId} from 'react';
import {dateRangePresetsModel, type BaftDateRangePreset} from '../shared/date-range-presets';
import type {BaftDateRange} from '../shared/calendar/composition';
import type {BaftCalendar} from '../shared/calendar/systems';
export {baftDateRangePresetIds, resolveDateRangePreset, type BaftDateRangePreset} from '../shared/date-range-presets';

export interface BaftDateRangePresetsProps {
  label: string; today: string; value: BaftDateRangePreset | null; onValueChange?: (id: BaftDateRangePreset, range: BaftDateRange) => void;
  presets?: readonly BaftDateRangePreset[]; calendar?: BaftCalendar; min?: string; max?: string;
  locale?: string; dir?: 'rtl' | 'ltr'; name?: string; disabled?: boolean;
}
export function BaftDateRangePresets({label, today, value, onValueChange, presets, calendar, min, max, locale = 'fa', dir,
  name, disabled}: BaftDateRangePresetsProps) {
  const id = useId(), m = dateRangePresetsModel(today, value, calendar, locale, presets, min, max);
  return <fieldset className="bf-range-presets" lang={locale} dir={dir} disabled={disabled}>
    <legend>{label}</legend>
    {m.error !== null ? <p role="status">{m.error}</p> : <>
      {m.unavailable && <p role="status">{m.text.current}</p>}
      {!m.options.length ? <p>{m.text.empty}</p> : <div className="bf-range-presets__options">{m.options.map(option =>
        <label key={option.id} className="bf-range-presets__option">
          <input type="radio" name={name || id} value={option.id} checked={m.selected === option.id} disabled={option.disabled}
            onChange={() => {if (option.range && !option.disabled) onValueChange?.(option.id, option.range);}}/>
          <span><strong>{option.label}</strong><small>{option.description}</small>
            {option.disabled && <small>{m.text.unavailable}</small>}</span>
        </label>)}</div>}
    </>}
  </fieldset>;
}
