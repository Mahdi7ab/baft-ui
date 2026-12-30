import React, {useEffect, useId, useLayoutEffect, useRef, useState} from 'react';
import {connectPopover, popoverCloseLabel, type BaftPopoverPlacement} from '../shared/feedback/popover';
export type {BaftPopoverPlacement} from '../shared/feedback/popover';

export interface BaftPopoverProps {
  triggerLabel: string; title: string; children: React.ReactNode; placement?: BaftPopoverPlacement;
  locale?: string; closeLabel?: string; onOpenChange?: (open: boolean) => void;
}
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** A nonmodal, keyboard-accessible panel for contextual actions and information. */
export function BaftPopover({triggerLabel, title, children, placement = 'bottom', locale = 'fa', closeLabel, onOpenChange}: BaftPopoverProps) {
  const id = useId(), trigger = useRef<HTMLButtonElement>(null), panel = useRef<HTMLDivElement>(null);
  const latest = useRef({placement, onOpenChange}), [open, setOpen] = useState(false);
  latest.current = {placement, onOpenChange};
  useBrowserLayoutEffect(() => connectPopover(trigger.current!, panel.current!, () => latest.current.placement, next => {
    setOpen(next); latest.current.onOpenChange?.(next);
  }), []);
  return <div className="bf-popover" lang={locale}>
    <button ref={trigger} type="button" className="bf-popover__trigger" aria-haspopup="dialog" aria-controls={id} aria-expanded={open}>{triggerLabel}</button>
    <div ref={panel} id={id} className="bf-popover__panel" popover="auto" hidden={!open} role="dialog" aria-label={title} tabIndex={-1}>
      <header className="bf-popover__header"><h3>{title}</h3>
        <button type="button" className="bf-popover__close">{closeLabel ?? popoverCloseLabel(locale)}</button></header>
      <div className="bf-popover__body">{children}</div>
    </div>
  </div>;
}
