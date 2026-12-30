import React, {useEffect, useId, useLayoutEffect, useRef, useState} from 'react';
import {connectActionMenu, type BaftMenuAction} from '../shared/navigation/action-menu';
import type {PanelPlacement} from '../shared/anchored-panel';
export type {BaftMenuAction} from '../shared/navigation/action-menu';

export interface BaftActionMenuProps {
  label: string; actions: readonly BaftMenuAction[]; onAction: (id: string) => void;
  placement?: PanelPlacement; disabled?: boolean; onOpenChange?: (open: boolean) => void;
}
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function BaftActionMenu({label, actions, onAction, placement = 'bottom', disabled, onOpenChange}: BaftActionMenuProps) {
  const id = useId(), trigger = useRef<HTMLButtonElement>(null), panel = useRef<HTMLDivElement>(null);
  const latest = useRef({onAction, onOpenChange, placement}), [open, setOpen] = useState(false);
  latest.current = {onAction, onOpenChange, placement};
  useBrowserLayoutEffect(() => connectActionMenu(trigger.current!, panel.current!, () => latest.current.placement,
    action => latest.current.onAction(action), next => {setOpen(next); latest.current.onOpenChange?.(next);}), []);
  return <div className="bf-action-menu">
    <button ref={trigger} type="button" className="bf-action-menu__trigger" disabled={disabled || !actions.length}
      aria-haspopup="menu" aria-expanded={open} aria-controls={id}>{label}</button>
    <div ref={panel} id={id} className="bf-action-menu__panel" role="menu" aria-label={label} tabIndex={-1} popover="auto" hidden={!open}>
      {actions.map(action => <button key={action.id} type="button" role="menuitem" tabIndex={-1} disabled={action.disabled}
        data-action-id={action.id} data-danger={action.danger || undefined}><bdi>{action.label}</bdi></button>)}
    </div>
  </div>;
}
