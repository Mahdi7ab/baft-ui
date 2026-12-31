import React, {useEffect, useId, useState, useSyncExternalStore} from 'react';
import {passwordInputLabels, type BaftPasswordAutocomplete} from '../shared/fields/password-input';
export type {BaftPasswordAutocomplete} from '../shared/fields/password-input';

export interface BaftPasswordInputProps {
  label: string; value: string; onValueChange: (value: string) => void; name?: string; locale?: string;
  autoComplete?: BaftPasswordAutocomplete; required?: boolean; disabled?: boolean; readOnly?: boolean;
  hint?: string; error?: string; describedBy?: string;
}

const subscribeToClient = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function BaftPasswordInput({label, value, onValueChange, name, locale = 'fa', autoComplete = 'current-password',
  required, disabled, readOnly, hint, error, describedBy}: BaftPasswordInputProps) {
  const id = useId(), [revealed, setRevealed] = useState(false), shown = revealed && !disabled;
  // Avoid placing a supplied password in server-rendered HTML.
  const client = useSyncExternalStore(subscribeToClient, clientSnapshot, serverSnapshot);
  const t = passwordInputLabels(locale), described = [describedBy, hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  useEffect(() => {if (disabled) setRevealed(false);}, [disabled]);
  return <div className="bf-password-input" lang={locale}>
    <label htmlFor={id}>{label}</label>
    <div className="bf-password-input__control">
      <input id={id} type={shown ? 'text' : 'password'} value={client ? value : ''} onChange={event => onValueChange(event.currentTarget.value)}
        name={name} autoComplete={autoComplete} required={required} disabled={disabled} readOnly={readOnly}
        aria-invalid={error ? true : undefined} aria-describedby={described}/>
      <button type="button" disabled={disabled} aria-controls={id} aria-label={shown ? t.hideName(label) : t.showName(label)}
        onClick={() => setRevealed(!shown)}>{shown ? t.hide : t.show}</button>
    </div>
    {hint && <small id={`${id}-hint`} className="bf-password-input__hint">{hint}</small>}
    {error && <small id={`${id}-error`} className="bf-password-input__error">{error}</small>}
  </div>;
}
