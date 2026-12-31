import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {commandPaletteKey, commandPaletteModel, isCommandPaletteEscape, syncCommandDialog, type BaftCommand} from '../shared/command-palette';
export type {BaftCommand} from '../shared/command-palette';

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
export interface BaftCommandPaletteProps {
  label: string; commands: readonly BaftCommand[]; open: boolean; locale?: string; dir?: 'rtl' | 'ltr';
  onOpenChange?: (open: boolean) => void; onCommandSelect?: (id: string) => void;
}
export function BaftCommandPalette({label, commands, open, locale = 'fa', dir, onOpenChange, onCommandSelect}: BaftCommandPaletteProps) {
  const dialog = useRef<HTMLDialogElement>(null), [query, setQuery] = useState('');
  const m = commandPaletteModel(commands, query, locale);
  useBrowserLayoutEffect(() => {if (dialog.current) syncCommandDialog(dialog.current, open); if (!open) setQuery('');}, [open]);
  useBrowserLayoutEffect(() => {const el = dialog.current; return () => {if (el) syncCommandDialog(el, false);};}, []);
  const choose = (id: string) => {onCommandSelect?.(id); onOpenChange?.(false);};
  return <dialog ref={dialog} className="bf-command" lang={locale} dir={dir} aria-label={label}
    onCancel={event => {event.preventDefault(); onOpenChange?.(false);}}
    onKeyDown={event => {
      if (isCommandPaletteEscape(event.nativeEvent)) {event.preventDefault(); onOpenChange?.(false); return;}
      const id = commandPaletteKey(event.nativeEvent, event.currentTarget); if (id) choose(id);
    }}>
    <header><h2>{label}</h2><button type="button" onClick={() => onOpenChange?.(false)}>{m.text.close}</button></header>
    <label className="bf-command__search">{m.text.search}<input type="search" value={query} onChange={event => setQuery(event.target.value)} autoComplete="off"/></label>
    {m.error || !m.items.length ? <p role="status">{m.error || m.text.empty}</p> : <ul className="bf-command__list">
      {m.items.map(c => <li key={c.id}><button type="button" data-command-id={c.id} disabled={c.disabled} onClick={() => choose(c.id)}>
        <span>{c.label}</span>{c.group && <small>{c.group}</small>}</button></li>)}
    </ul>}
  </dialog>;
}
