import React, {useLayoutEffect, useRef} from 'react';
import {drawerCloseLabel, type BaftDrawerSide} from '../shared/feedback/drawer';
export type {BaftDrawerSide} from '../shared/feedback/drawer';

export interface BaftDrawerProps {
  title: string; children: React.ReactNode; onDismiss: () => void; side?: BaftDrawerSide;
  locale?: string; closeLabel?: string; showClose?: boolean;
}

/** Mount to open. The owner unmounts the drawer after dismissal. */
export function BaftDrawer({title, children, onDismiss, side = 'end', locale = 'fa', closeLabel, showClose = true}: BaftDrawerProps) {
  const ref = useRef<HTMLDialogElement>(null), tearingDown = useRef(false);
  useLayoutEffect(() => {
    const dialog = ref.current!, opener = dialog.ownerDocument.activeElement as HTMLElement | null;
    tearingDown.current = false; dialog.showModal();
    return () => {
      tearingDown.current = true;
      if (dialog.open) dialog.close();
      if (dialog.ownerDocument.activeElement === dialog.ownerDocument.body && opener?.isConnected) opener.focus();
    };
  }, []);
  return <dialog ref={ref} className={`baft-pattern-dialog bf-drawer bf-drawer--${side}`} lang={locale} aria-label={title} aria-modal="true"
    onCancel={event => { event.preventDefault(); onDismiss(); }}
    onClose={event => { if (!tearingDown.current && !event.currentTarget.open) onDismiss(); }}>
    <header className="bf-drawer__header"><h2>{title}</h2>
      {showClose && <button type="button" className="bf-drawer__close" onClick={onDismiss}>{closeLabel ?? drawerCloseLabel(locale)}</button>}
    </header>
    <div className="bf-drawer__body">{children}</div>
  </dialog>;
}
