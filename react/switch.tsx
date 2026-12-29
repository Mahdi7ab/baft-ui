import React from 'react';

export interface BaftSwitchProps {
  label: string;
  description?: string;
  checked: boolean;
  disabled?: boolean;
  name?: string;
  onCheckedChange?: (checked: boolean) => void;
}

export function BaftSwitch({label, description, checked, disabled, name, onCheckedChange}: BaftSwitchProps) {
  return <label className="bf-switch" data-disabled={disabled || undefined}>
    <input type="checkbox" role="switch" name={name} checked={checked} disabled={disabled}
      aria-label={label} aria-description={description} onChange={event => onCheckedChange?.(event.currentTarget.checked)}/>
    <span className="bf-switch-track" aria-hidden="true"/>
    <span className="bf-switch-copy"><strong>{label}</strong>{description && <span>{description}</span>}</span>
  </label>;
}
