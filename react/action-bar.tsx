import React from 'react';
import {actionBarItems, actionBarText, type BaftActionBarAlign, type BaftActionBarItem} from '../shared/action-bar';
export type {BaftActionBarAlign, BaftActionBarItem, BaftActionBarTone} from '../shared/action-bar';

export interface BaftActionBarProps {
  actions: readonly BaftActionBarItem[]; onAction: (id: string) => void; label?: string; locale?: string;
  align?: BaftActionBarAlign; disabled?: boolean; keepFocusWhenDisabled?: boolean;
}
export function BaftActionBar({actions, onAction, label, locale = 'fa', align = 'start', disabled, keepFocusWhenDisabled}: BaftActionBarProps) {
  const items = actionBarItems(actions), t = actionBarText(locale);
  if (!items.length) return null;
  return <div className="bf-action-bar" role="group" aria-label={label || t.title} lang={locale} data-align={align}>
    {label && <span className="bf-action-bar__label">{label}</span>}
    <div className="bf-action-bar__actions">{items.map(item => <button key={item.id} type="button" data-tone={item.tone || 'default'}
      disabled={item.disabled || (disabled && !keepFocusWhenDisabled)} aria-disabled={item.busy || (disabled && keepFocusWhenDisabled) || undefined}
      aria-busy={item.busy || undefined} tabIndex={disabled && keepFocusWhenDisabled ? -1 : undefined}
      data-inactive={disabled && keepFocusWhenDisabled || undefined}
      onClick={() => {if (!disabled && !item.disabled && !item.busy) onAction(item.id);}}>
      {item.busy && <span className="bf-action-bar__busy" aria-hidden="true"/>}
      <span>{item.label}</span>{item.busy && <small>{t.busy}</small>}
    </button>)}</div>
  </div>;
}
