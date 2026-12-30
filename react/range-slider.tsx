import React, {useState} from 'react';
import {rangeSliderChange, rangeSliderModel, type BaftRangeSliderValue} from '../shared/range-slider';

export type {BaftRangeSliderValue} from '../shared/range-slider';
export interface BaftRangeSliderProps {
  label: string; value?: BaftRangeSliderValue | null; defaultValue?: BaftRangeSliderValue;
  min?: number; max?: number; step?: number; locale?: string; name?: string; disabled?: boolean;
  fromLabel?: string; toLabel?: string; onValueChange?: (value: BaftRangeSliderValue) => void;
}

export function BaftRangeSlider({label, value, defaultValue, min, max, step, locale = 'fa', name, disabled, fromLabel, toLabel, onValueChange}: BaftRangeSliderProps) {
  const [local, setLocal] = useState(defaultValue);
  const model = rangeSliderModel(value === undefined ? local : value, min, max, step, locale);
  function change(handle: 'from' | 'to', input: HTMLInputElement) {
    const number = input.valueAsNumber;
    const next = rangeSliderChange(model, handle, number);
    input.value = String(next?.[handle] ?? model[handle]);
    if (!next || disabled) return;
    if (value === undefined) setLocal(next);
    onValueChange?.(next);
  }
  return <fieldset className="bf-range-slider" disabled={disabled} lang={locale}>
    <legend>{label}</legend>
    {(['from', 'to'] as const).map(handle => <label key={handle} className="bf-range-slider__handle">
      <span><strong>{handle === 'from' ? fromLabel || model.fromLabel : toLabel || model.toLabel}</strong>
        <bdi aria-hidden="true">{handle === 'from' ? model.fromText : model.toText}</bdi></span>
      <input type="range" name={name ? `${name}.${handle}` : undefined} min={model.min} max={model.max} step={model.step}
        value={model[handle]} aria-valuemin={handle === 'to' ? model.from : model.min}
        aria-valuemax={handle === 'from' ? model.to : model.max} aria-valuetext={handle === 'from' ? model.fromText : model.toText}
        onChange={event => change(handle, event.currentTarget)}/>
    </label>)}
  </fieldset>;
}
