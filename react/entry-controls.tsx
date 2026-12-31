import React, {useEffect, useId, useState} from 'react';
import {pinDigits, pinHint, pinLength} from '../shared/fields/pin';
import {colorHex, colorLabels, colorMark, colorPalette} from '../shared/fields/color';

export interface BaftPinInputProps {
  label: string; value: string; onValueChange?: (value: string) => void; onComplete?: (value: string) => void;
  length?: number; locale?: string; disabled?: boolean; name?: string; required?: boolean;
}

export function BaftPinInput({label, value, onValueChange, onComplete, length = 6, locale = 'fa', disabled, name, required}: BaftPinInputProps) {
  const id = useId(), count = pinLength(length), current = pinDigits(value, count).value;
  return <div className="bf-pin-input" lang={locale}>
    <label htmlFor={id}>{label}</label>
    <input id={id} type="text" inputMode="numeric" autoComplete="one-time-code" dir="ltr" value={current}
      name={name} disabled={disabled} required={required} minLength={required ? count : undefined} pattern={`[0-9]{${count}}`}
      aria-describedby={`${id}-hint`} onChange={event => {
        const input = event.currentTarget, result = pinDigits(input.value, count, input.selectionStart ?? input.value.length);
        input.value = result.value; input.setSelectionRange(result.caret, result.caret);
        if (result.value !== current) { onValueChange?.(result.value); if (result.value.length === count) onComplete?.(result.value); }
      }}/>
    <small id={`${id}-hint`}>{pinHint(count, locale)}</small>
  </div>;
}

export interface BaftColorPickerProps {
  label: string; value: string; onValueChange?: (value: string) => void; palette?: readonly string[];
  locale?: string; disabled?: boolean; name?: string;
}

export function BaftColorPicker({label, value, onValueChange, palette, locale = 'fa', disabled, name}: BaftColorPickerProps) {
  const current = colorHex(value) ?? '#000000', text = colorLabels(locale), id = useId();
  const [draft, setDraft] = useState<string | null>(null), [invalid, setInvalid] = useState(false);
  useEffect(() => {setDraft(null); setInvalid(false);}, [current]);
  function select(raw: string) {
    const next = colorHex(raw);
    if (disabled) return;
    if (!next) {setInvalid(true); return;}
    setDraft(null); setInvalid(false);
    if (next !== current) onValueChange?.(next);
  }
  return <fieldset className="bf-color-picker" lang={locale} disabled={disabled}>
    <legend>{label}</legend>
    <div className="bf-color-picker__custom">
      <label>{text.custom}<input type="color" name={name} value={current.toLowerCase()}
        onChange={event => select(event.currentTarget.value)}/></label>
      <label className="bf-color-picker__hex-field">{text.hex}<input type="text" dir="ltr" spellCheck={false} maxLength={7}
        value={draft ?? current} aria-invalid={invalid || undefined} aria-describedby={`${id}-hint${invalid ? ` ${id}-error` : ''}`}
        onChange={event => {setDraft(event.currentTarget.value); setInvalid(false);}}
        onBlur={event => select(event.currentTarget.value)} onKeyDown={event => {
          if (event.key === 'Enter' && !event.nativeEvent.isComposing && event.keyCode !== 229 && draft !== null) {
            event.preventDefault(); select(event.currentTarget.value);
          }
        }}/></label>
    </div>
    <small id={`${id}-hint`} className="bf-color-picker__hint">{text.hint}</small>
    {invalid && <small id={`${id}-error`} className="bf-color-picker__error" role="alert">{text.error}</small>}
    <div className="bf-color-picker__palette">{colorPalette(palette).map(color => <button key={color} type="button"
      className="bf-color-picker__swatch" style={{backgroundColor: color, color: colorMark(color)}}
      aria-label={`${text.select} ${color}`} title={color} aria-pressed={current === color}
      onClick={() => select(color)}>
      {current === color && <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="m4 10 4 4 8-9"/></svg>}
      <bdi aria-hidden="true">{color}</bdi>
    </button>)}</div>
  </fieldset>;
}
