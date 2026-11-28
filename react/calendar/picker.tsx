import React, { useState } from 'react';
import { choices, labels, optionText, readValue, selectPart, titles, writeValue, type Parts, type PickerKind } from '../../shared/calendar';

export interface CalendarPickerProps {
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
  onBlur?: () => void;
  disabled?: boolean;
  label?: string;
  name?: string;
}

export function Picker({ kind, value, defaultValue, onChange, onBlur, disabled, label, name }: CalendarPickerProps & { kind: PickerKind }) {
  const [local, setLocal] = useState(defaultValue ?? null);
  const model = value === undefined ? local : value;
  const [draft, setDraft] = useState<Parts | null>(null);
  const [previous, setPrevious] = useState(model);
  if (model !== previous) { setPrevious(model); setDraft(null); }
  const parts = draft ?? readValue(kind, model);
  const canonical = writeValue(kind, parts);
  function change(index: number, raw: string) {
    const next = selectPart(kind, parts, index, raw);
    const result = writeValue(kind, next);
    if (result === null && raw !== '') { setDraft(next); return; }
    setDraft(null);
    if (value === undefined) setLocal(result);
    onChange?.(result);
  }
  return <fieldset className="bf-calendar" dir="rtl" disabled={disabled} onBlur={e => {
    if (!e.currentTarget.contains(e.relatedTarget)) onBlur?.();
  }}>
    <legend>{label ?? titles[kind]}</legend>
    <div className="bf-calendar-parts">{labels[kind].map((text, i) => {
      const options = choices(kind, parts, i);
      return <label key={text}>{text}<select disabled={!options.length} value={parts[i] ?? ''} onChange={e => change(i, e.target.value)}>
        <option value="">—</option>
        {options.map(n => <option key={n} value={n}>{optionText(kind, i, n)}</option>)}
      </select></label>;
    })}</div>
    {name && <input type="hidden" name={name} value={canonical ?? ''} />}
  </fieldset>;
}
