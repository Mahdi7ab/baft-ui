import React from 'react';
import {sliderModel} from '../shared/slider';

export interface BaftSliderProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  locale?: string;
  name?: string;
  disabled?: boolean;
  showValue?: boolean;
  onValueChange?: (value: number) => void;
}

export function BaftSlider({label, value, min, max, step, locale, name, disabled, showValue = true, onValueChange}: BaftSliderProps) {
  const m = sliderModel(value, min, max, step, locale);
  return <label className="bf-slider">
    <span className="bf-slider-heading"><strong>{label}</strong>{showValue && <bdi aria-hidden="true">{m.formatted}</bdi>}</span>
    <input type="range" name={name} min={m.min} max={m.max} step={m.step} value={m.value} disabled={disabled}
      aria-label={label} aria-valuetext={m.formatted} onChange={event => onValueChange?.(event.currentTarget.valueAsNumber)}/>
  </label>;
}
