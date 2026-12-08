import React, {useId, useState} from 'react';
import {edit, encode, fields, limits, options} from '../shared/calendar/composition';
import type {Parts} from '../shared/calendar';

const partLabels = {date: ['Year', 'Month', 'Day'], time: ['Hour', 'Minute']};
const months = Array.from({length: 12}, (_, index) => new Date(Date.UTC(2000, index, 1))
  .toLocaleString('en', {month: 'long', timeZone: 'UTC'}));

/** The shared pickers do not expose part labels; use the same calendar model for the English form. */
export function EnglishShipmentPicker({kind, label, name, firstControlId, error, onChange}: {
  kind: 'date' | 'time'; label: string; name: string; firstControlId: string; error?: string; onChange: (value: string | null) => void;
}) {
  const [parts, setParts] = useState<Parts>([]);
  const bounds = limits(kind, undefined, undefined, 'gregorian');
  const errorId = useId();
  const value = encode(kind, parts, bounds.calendar);
  return <fieldset className="bf-calendar" aria-invalid={error ? true : undefined}>
    <legend>{label}</legend>
    <div className="bf-calendar-parts">{fields(kind).map((field, index) => {
      const available = options(kind, parts, field, bounds);
      return <label key={index}>{partLabels[kind][index]}<select id={index === 0 ? firstControlId : undefined}
        aria-invalid={error ? true : undefined} aria-describedby={error ? errorId : undefined}
        disabled={!available.length} value={parts[index] ?? ''} onChange={event => {
          const next = edit(kind, parts, index, event.target.value, bounds);
          setParts(next);
          const result = encode(kind, next, bounds.calendar);
          onChange(typeof result === 'string' ? result : null);
        }}>
        <option value="">—</option>
        {available.map(n => <option key={n} value={n}>{kind === 'time' ? String(n).padStart(2, '0') : index === 1 ? months[n - 1] : n}</option>)}
      </select></label>;
    })}</div>
    {error && <p className="bf-calendar-error" id={errorId}>{error}</p>}
    <input type="hidden" name={name} value={typeof value === 'string' ? value : ''} />
  </fieldset>;
}
