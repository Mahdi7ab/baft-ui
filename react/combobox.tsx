import React, {useEffect, useId, useLayoutEffect, useRef, useState} from 'react';
import {comboboxLabels, comboboxMove, comboboxOptions, observeComboboxPopup, revealComboboxOption, type BaftComboboxOption} from '../shared/fields/combobox';
export type {BaftComboboxOption} from '../shared/fields/combobox';

export interface BaftComboboxProps {
  label: string; options: readonly BaftComboboxOption[]; value?: string; defaultValue?: string;
  onValueChange?: (text: string) => void; onSelect?: (option: BaftComboboxOption) => void;
  filter?: boolean; disabled?: boolean; required?: boolean; name?: string; locale?: string; placeholder?: string;
}
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** An editable text field with optional suggestions. Free text is always allowed. */
export function BaftCombobox({label, options, value, defaultValue = '', onValueChange, onSelect,
  filter = true, disabled = false, required = false, name, locale = 'fa', placeholder}: BaftComboboxProps) {
  const id = useId(), input = useRef<HTMLInputElement>(null), list = useRef<HTMLUListElement>(null);
  const field = useRef<HTMLDivElement>(null), popup = useRef<HTMLDivElement>(null);
  const [local, setLocal] = useState(defaultValue), [open, setOpen] = useState(false), [all, setAll] = useState(true);
  const [active, setActive] = useState<string | null>(null);
  const text = value ?? local, matches = comboboxOptions(options, all ? '' : text, filter);
  const index = open && !disabled ? matches.findIndex(option => option.id === active && !option.disabled) : -1;
  const t = comboboxLabels(locale), expanded = open && !disabled;
  useBrowserLayoutEffect(() => {
    if (expanded && field.current && popup.current) return observeComboboxPopup(field.current, popup.current);
  }, [expanded]);
  useBrowserLayoutEffect(() => { revealComboboxOption(list.current, index); }, [index, matches]);
  function change(next: string) { if (value === undefined) setLocal(next); onValueChange?.(next); }
  function close() { setOpen(false); setActive(null); }
  function show() {if (!disabled && !open) {setAll(true); setOpen(true);}}
  function select(option: BaftComboboxOption) {
    if (disabled || option.disabled) return;
    change(option.label); onSelect?.(option); input.current?.focus(); close();
  }
  return <div className="bf-combobox" lang={locale} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) close();
  }}>
    <label htmlFor={id}>{label}</label>
    <div ref={field} className="bf-combobox__field">
      <input ref={input} id={id} type="text" role="combobox" autoComplete="off" name={name} disabled={disabled} required={required}
        placeholder={placeholder} value={text} aria-autocomplete="list" aria-expanded={expanded}
        aria-controls={id + '-list'} aria-activedescendant={index < 0 ? undefined : id + '-option-' + index}
        onFocus={show} onClick={show}
        onChange={event => {change(event.target.value); setActive(null); setAll(false); setOpen(true);}}
        onKeyDown={event => {
          if (event.defaultPrevented || event.nativeEvent.isComposing || event.keyCode === 229 || event.shiftKey || event.altKey || event.ctrlKey || event.metaKey) return;
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            const choices = expanded ? matches : comboboxOptions(options, '', filter);
            if (!expanded) setAll(true);
            setOpen(true); setActive(comboboxMove(choices, expanded ? active : null, event.key === 'ArrowDown' ? 1 : -1));
          } else if (event.key === 'Enter' && index >= 0) {
            event.preventDefault(); select(matches[index]);
          } else if (event.key === 'Escape' && expanded) {event.preventDefault(); event.stopPropagation(); close();}
        }}/>
      <button type="button" tabIndex={-1} disabled={disabled} aria-label={t.toggle} aria-controls={id + '-list'}
        aria-expanded={expanded} onMouseDown={event => event.preventDefault()}
        onClick={() => { if (expanded) close(); else {input.current?.focus(); show();} }}>
        <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="m5 7 5 5 5-5"/></svg>
      </button>
      <div ref={popup} className="bf-combobox__popup" hidden={!expanded}>
        <ul ref={list} id={id + '-list'} role="listbox" aria-label={label}>
          {matches.map((option, i) => <li key={option.id} id={id + '-option-' + i} role="option"
            aria-selected={i === index} aria-disabled={option.disabled || undefined}
            onMouseDown={event => event.preventDefault()} onClick={() => select(option)}>{option.label}</li>)}
        </ul>
        {!matches.length && <p role="status">{t.empty}</p>}
      </div>
    </div>
  </div>;
}
