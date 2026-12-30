import React, {useId, useRef} from 'react';
import {clearSearchOnEscape, searchInputLabels} from '../shared/search-input';

export interface BaftSearchInputProps {
  label: string; value: string; onValueChange?: (value: string) => void; placeholder?: string; hint?: string;
  name?: string; locale?: string; disabled?: boolean;
}

export function BaftSearchInput({label, value, onValueChange, placeholder, hint, name, locale = 'fa', disabled}: BaftSearchInputProps) {
  const id = useId(), input = useRef<HTMLInputElement>(null), t = searchInputLabels(locale);
  function clear() {if (!disabled && value) {input.current?.focus(); onValueChange?.('');}}
  return <div className="bf-search-input" lang={locale}>
    <label htmlFor={id}>{label}</label><div className="bf-search-input__control">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>
      <input ref={input} id={id} type="search" name={name} value={value} placeholder={placeholder} disabled={disabled}
        aria-describedby={hint ? `${id}-hint` : undefined} onChange={e => onValueChange?.(e.currentTarget.value)}
        onKeyDown={e => {if (clearSearchOnEscape(e.nativeEvent, value)) {e.preventDefault(); e.stopPropagation(); onValueChange?.('');}}}/>
      {value && <button type="button" disabled={disabled} aria-label={t.clear} title={t.clear} onClick={clear}>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 6 12 12M18 6 6 18"/></svg>
      </button>}
    </div>{hint && <small id={`${id}-hint`}>{hint}</small>}
  </div>;
}
