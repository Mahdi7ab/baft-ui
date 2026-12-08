import React, { useId, useState } from 'react';
import type { BaftCalendar, BaftCalendarLocale, Parts } from '../../shared/calendar';
import { decode, edit, encode, fields, fieldText, limits, options, pickerClearLabel, pickerTitle, validation, type BaftDateRange, type CalendarKind, type CalendarValue } from '../../shared/calendar/composition';

export interface CalendarPickerProps<T = string> {
  value?: T | null;
  defaultValue?: T | null;
  onChange?: (value: T | null) => void;
  onBlur?: () => void;
  disabled?: boolean;
  label?: string;
  name?: string;
  /** Id of the first focusable part, for linking to the picker from a form error summary. */
  firstControlId?: string;
  /** An external validation message, such as a missing required value. */
  error?: string;
  /** Display calendar for date fields. The model and bounds remain Gregorian. Defaults to Jalali. */
  calendar?: BaftCalendar;
  /** Language for built-in labels and options. Defaults to Persian. */
  locale?: BaftCalendarLocale;
  /** Show a button that clears the complete value and any unfinished edit. */
  clearable?: boolean;
  min?: string;
  max?: string;
}

type Props = (CalendarPickerProps & {kind: Exclude<CalendarKind,'range'>}) | (CalendarPickerProps<BaftDateRange> & {kind:'range'});
export function Picker(props: Props) {
  const {kind, value, defaultValue, onBlur, disabled, label, name, min, max, firstControlId, error, locale, clearable} = props;
  const errorId = useId();
  const [local, setLocal] = useState<CalendarValue | null>(defaultValue ?? null);
  const model = value === undefined ? local : value;
  const bounds = limits(kind, min, max, props.calendar);
  const invalid = validation(kind, model, bounds);
  // Compare civil values, not object identities: a controlled parent may create
  // a fresh equivalent range on every render without cancelling an ongoing edit.
  const key = JSON.stringify([typeof model === 'object' && model ? [model.from, model.to] : model,min,max,bounds.calendar]);
  const [draft, setDraft] = useState<Parts | null>(null);
  const [previous, setPrevious] = useState(key);
  if (key !== previous) { setPrevious(key); setDraft(null); }
  const parts = (key === previous ? draft : null) ?? decode(kind, invalid ? null : model, bounds.calendar);
  const canonical = invalid ? null : model;
  const canClear = (model != null && model !== '') || parts.some(part => part != null);
  function change(index: number, raw: string) {
    if (disabled) return;
    const next = edit(kind, parts, index, raw, bounds);
    if (next === parts) return;
    const result = encode(kind, next, bounds.calendar);
    if (raw && (!result || validation(kind,result,bounds))) { setDraft(next); return; }
    setDraft(null);
    if (value === undefined) setLocal(result);
    if (props.kind === 'range') props.onChange?.(typeof result === 'object' ? result : null);
    else props.onChange?.(typeof result === 'string' ? result : null);
  }
  return <fieldset className="bf-calendar" disabled={disabled} lang={locale} aria-invalid={invalid || error ? true : undefined} onBlur={e => {
    if (!e.currentTarget.contains(e.relatedTarget)) onBlur?.();
  }}>
    <legend>{label ?? pickerTitle(kind, locale)}</legend>
    <div className="bf-calendar-parts">{fields(kind, locale).map((field, i) => {
      const available = options(kind, parts, field, bounds);
      return <label key={i}>{field.label}<select id={i === 0 ? firstControlId : undefined}
        aria-invalid={invalid || error ? true : undefined} aria-describedby={error ? errorId : undefined}
        disabled={!available.length} value={parts[i] ?? ''} onChange={e => change(i, e.target.value)}>
        <option value="">—</option>
        {available.map(n => <option key={n} value={n}>{fieldText(field, n, bounds.calendar, locale)}</option>)}
      </select></label>;
    })}</div>
    {clearable && <button className="bf-calendar-clear" type="button" aria-disabled={!canClear || undefined}
      onClick={() => { if (canClear) change(0, ''); }}>{pickerClearLabel(kind, locale)}</button>}
    {error && <p className="bf-calendar-error" id={errorId}>{error}</p>}
    {name && (kind === 'range' ? (['from','to'] as const).map(k => <input key={k} type="hidden" name={`${name}.${k}`} value={canonical && typeof canonical === 'object' ? canonical[k] : ''} />)
      : <input type="hidden" name={name} value={typeof canonical === 'string' ? canonical : ''} />)}
  </fieldset>;
}
