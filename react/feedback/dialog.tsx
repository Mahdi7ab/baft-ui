import React, { useLayoutEffect, useRef } from 'react';
import { DialogFrame } from '../patterns/dialog-frame';
import { okAction, type MessageAction } from '../../shared/feedback/message-box';

/** Mount to open. The owner unmounts in response to onDismiss or an action. */
export function Dialog({ title, children, onDismiss, closeLabel = 'بستن', showClose = true }: {
  title: string; children: React.ReactNode; onDismiss: () => void; closeLabel?: string; showClose?: boolean;
}) {
  const host = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const dialog = host.current!.querySelector('dialog')!;
    // Close while still connected, before the frame's passive unmount cleanup.
    return () => { if (dialog.open) dialog.close(); };
  }, []);
  return <div ref={host}><DialogFrame title={title} onDismiss={onDismiss}>
    {children}{showClose && <footer><button type="button" onClick={onDismiss}>{closeLabel}</button></footer>}
  </DialogFrame></div>;
}
export function MessageBox({ title, message, actions = okAction, onResult }: {
  title: string; message: string; actions?: readonly MessageAction[]; onResult: (value: string | null) => void;
}) {
  return <Dialog title={title} showClose={false} onDismiss={() => onResult(null)}>
    <p>{message}</p><footer>{(actions.length ? actions : okAction).map(action =>
      <button key={action.value} type="button" onClick={() => onResult(action.value)}>{action.label}</button>)}</footer>
  </Dialog>;
}
