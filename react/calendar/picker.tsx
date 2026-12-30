import React, { useId, useState } from 'react';
import type { BaftCalendar, BaftCalendarLocale, Parts } from '../../shared/calendar';
import { decode, edit, encode, fields, fieldText, isRange, limits, options, pickerClearLabel, pickerTitle, rangeSections, validation, validationMessage, type BaftDateRange, type CalendarKind, type CalendarValue } from '../../shared/calendar/composition';
import {dateBounds, dateOffsets, pickDate, selectedDate} from '../../shared/calendar/grid';
import {CalendarGrid} from './grid';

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
  /** Show an inline calendar disclosure for date fields. Native lists remain the default. */
  showCalendar?: boolean;
  min?: string;
  max?: string;
}

type Props = {[K in CalendarKind]: CalendarPickerProps<K extends 'range' | 'timerange' | 'datetimerange' ? BaftDateRange : string> & {kind: K}}[CalendarKind];
export function Picker(props: Props) {
  const {kind, value, defaultValue, onBlur, disabled, label, name, min, max, firstControlId, error, locale, clearable, showCalendar} = props;
  const errorId = useId();
  const [local, setLocal] = useState<CalendarValue | null>(defaultValue ?? null);
  const model = value === undefined ? local : value;
  const bounds = limits(kind, min, max, props.calendar);
  const invalid = validation(kind, model, bounds);
  const message = error || validationMessage(kind, invalid, locale);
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
    accept(next, raw !== '');
  }
  function accept(next: Parts, completeOnly = true) {
    const result = encode(kind, next, bounds.calendar);
    if (completeOnly && (!result || validation(kind,result,bounds))) { setDraft(next); return; }
    setDraft(null);
    if (value === undefined) setLocal(result);
    if (props.kind === 'range' || props.kind === 'timerange' || props.kind === 'datetimerange') props.onChange?.(typeof result === 'object' ? result : null);
    else props.onChange?.(typeof result === 'string' ? result : null);
  }
  const allFields = fields(kind, locale), offsets = showCalendar ? dateOffsets(kind) : [];
  function renderField(field: typeof allFields[number], i: number) {
    const available = options(kind, parts, field, bounds);
    return <label key={i}>{field.label}<select id={i === 0 ? firstControlId : undefined}
      aria-invalid={invalid || error ? true : undefined} aria-describedby={message ? errorId : undefined}
      disabled={!available.length} value={parts[i] ?? ''} onChange={e => change(i, e.target.value)}>
      <option value="">—</option>
      {available.map(n => <option key={n} value={n}>{fieldText(field, n, bounds.calendar, locale)}</option>)}
    </select></label>;
  }
  return <fieldset className="bf-calendar" disabled={disabled} lang={locale} aria-invalid={invalid || error ? true : undefined} onBlur={e => {
    const group = e.currentTarget;
    if (e.relatedTarget) { if (!group.contains(e.relatedTarget)) onBlur?.(); }
    else queueMicrotask(() => { if (group.isConnected && !group.contains(group.ownerDocument.activeElement)) onBlur?.(); });
  }}>
    <legend>{label ?? pickerTitle(kind, locale)}</legend>
    {offsets.length ? <div className={isRange(kind) ? 'bf-calendar-range__pickers' : undefined}>
      {offsets.map((offset, index) => {
        const range = dateBounds(kind, parts, offset, bounds);
        const dateLabel = isRange(kind) ? (locale === 'en' ? (index ? 'End date' : 'Start date') : (index ? 'تاریخ پایان' : 'تاریخ آغاز')) : label ?? pickerTitle(kind, locale);
        const end = isRange(kind) ? (kind === 'range' ? offset + 3 : offset + 5) : allFields.length;
        const timeFields = allFields.map((field, i) => field.group === 'time' && field.offset >= offset && field.offset < end ? renderField(field, i) : null);
        const section = isRange(kind) ? rangeSections(kind, locale)[index] : undefined;
        return <div key={offset} className={`bf-calendar-grid__endpoint${section ? ' bf-calendar-range__section' : ''}`}
          role={section ? 'group' : undefined} aria-label={section?.label}>
          {section && <p className="bf-calendar-range__heading" aria-hidden="true">{section.label}</p>}
          <CalendarGrid calendar={bounds.calendar} locale={locale} selected={selectedDate(parts, offset, bounds.calendar)}
            {...range} label={dateLabel} id={index === 0 ? firstControlId : undefined} invalid={Boolean(invalid || error)}
            errorId={message ? errorId : undefined} disabled={disabled || bounds.invalid}
            onSelect={iso => {
              const next = pickDate(kind, parts, offset, iso, bounds);
              if (next !== parts) accept(next);
            }} />
          {timeFields.some(Boolean) && <div className="bf-calendar-parts bf-calendar-time-fields bf-calendar-time-fields--combined">{timeFields}</div>}
        </div>;
      })}
    </div> : isRange(kind) ? <div className="bf-calendar-range__pickers">
      {rangeSections(kind, locale).map(section => <div key={section.offset} className="bf-calendar-range__section" role="group" aria-label={section.label}>
        <p className="bf-calendar-range__heading" aria-hidden="true">{section.label}</p>
        <div className="bf-calendar-parts">{allFields.map((field, i) =>
          i >= section.offset && i < section.offset + section.size ? renderField(field, i) : null)}</div>
      </div>)}
    </div> : <div className="bf-calendar-parts">{allFields.map(renderField)}</div>}
    {clearable && <button className="bf-calendar-clear" type="button" aria-disabled={!canClear || undefined}
      onClick={() => { if (canClear) change(0, ''); }}>{pickerClearLabel(kind, locale)}</button>}
    {message && <p className="bf-calendar-error" id={errorId}>{message}</p>}
    {name && (isRange(kind) ? (['from','to'] as const).map(k => <input key={k} type="hidden" name={`${name}.${k}`} value={canonical && typeof canonical === 'object' ? canonical[k] : ''} />)
      : <input type="hidden" name={name} value={typeof canonical === 'string' ? canonical : ''} />)}
  </fieldset>;
}
