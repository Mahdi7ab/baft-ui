import React from 'react';
import {numberStepperModel, numberStepperText} from '../shared/number-stepper';

export interface BaftNumberStepperProps {
  label: string; value: number; onValueChange: (value: number) => void; min?: number; max?: number;
  step?: number; disabled?: boolean; locale?: string; name?: string;
}
export function BaftNumberStepper({label, value, onValueChange, min, max, step, disabled = false, locale = 'fa', name}: BaftNumberStepperProps) {
  const model = numberStepperModel(value, min, max, step), text = numberStepperText(model.current, label, locale);
  return <div className="bf-number-stepper" role="group" aria-label={label}>
    <span className="bf-stepper-label">{label}</span>
    <div className="bf-stepper-controls">
      <button type="button" disabled={disabled} aria-label={text.decrease} aria-disabled={model.previous === model.current || undefined}
        onClick={() => { if (!disabled && model.previous !== model.current) onValueChange(model.previous); }}>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/></svg>
      </button>
      <output aria-live="polite">{text.value}</output>
      <button type="button" disabled={disabled} aria-label={text.increase} aria-disabled={model.next === model.current || undefined}
        onClick={() => { if (!disabled && model.next !== model.current) onValueChange(model.next); }}>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M12 5v14"/></svg>
      </button>
    </div>
    {name && <input type="hidden" name={name} value={model.current} disabled={disabled}/>}
  </div>;
}
