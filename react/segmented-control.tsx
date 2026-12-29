import React, {useId} from 'react';
import {navigateSegments, segmentOptions, type BaftSegmentOption} from '../shared/segments';
export type {BaftSegmentOption} from '../shared/segments';

export interface BaftSegmentedControlProps {
  label: string; options: readonly BaftSegmentOption[]; value: string | null;
  name?: string; disabled?: boolean; onValueChange?: (value: string) => void;
}
export function BaftSegmentedControl({label, options, value, name, disabled, onValueChange}: BaftSegmentedControlProps) {
  const id = useId();
  return <fieldset className="bf-segments" disabled={disabled} onKeyDown={event => navigateSegments(event, event.currentTarget)}><legend>{label}</legend>
    <div className="bf-segments-options">{segmentOptions(options).map(option => <label key={option.value} className="bf-segment">
      <input type="radio" name={name || id} value={option.value} checked={value === option.value} disabled={option.disabled}
        onChange={() => onValueChange?.(option.value)}/><span>{option.label}</span>
    </label>)}</div>
  </fieldset>;
}
