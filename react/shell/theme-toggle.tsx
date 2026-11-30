import React, {useId, useState} from 'react';
import {defaultThemeModeLabels, themeIcons, themeModes, type BaftThemeMode, type BaftThemeModeLabels} from '../../shared/menu/theme';
export type {BaftThemeMode, BaftThemeModeLabels} from '../../shared/menu/theme';

export interface BaftThemeToggleProps {
  value?: BaftThemeMode;
  defaultValue?: BaftThemeMode;
  onValueChange?: (value: BaftThemeMode) => void;
  label?: string;
  labels?: BaftThemeModeLabels;
  iconsOnly?: boolean;
  disabled?: boolean;
  className?: string;
}

export function BaftThemeToggle({value, defaultValue = 'light', onValueChange, label = 'حالت نمایش',
  labels = defaultThemeModeLabels, iconsOnly = false, disabled = false, className}: BaftThemeToggleProps) {
  const name = useId();
  const [localValue, setLocalValue] = useState(defaultValue);
  return <div role="radiogroup" aria-label={label} className={className ? 'bf-theme-toggle ' + className : 'bf-theme-toggle'}
    data-icons-only={iconsOnly || undefined}>
    {themeModes.map(mode => <label key={mode} className="bf-theme-option" title={iconsOnly ? labels[mode] : undefined}>
      <input type="radio" name={name} value={mode} checked={mode === (value ?? localValue)} disabled={disabled} onChange={() => {
        if (value === undefined) setLocalValue(mode);
        onValueChange?.(mode);
      }} />
      <span className="bf-theme-segment">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={themeIcons[mode]} /></svg>
        <span className="bf-theme-label">{labels[mode]}</span>
      </span>
    </label>)}
  </div>;
}
