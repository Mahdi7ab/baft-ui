import { bindToastInteractions } from '../../shared/feedback/toast-interactions';
import React, { useCallback, useSyncExternalStore } from 'react';
import type { ToastMessage, ToastQueue } from '../../shared/feedback/toast';

export function Notification({ item, onDismiss, onAction, queue, dismissLabel = 'بستن' }: {
  queue?: ToastQueue; item: ToastMessage; onDismiss: () => void; onAction?: () => void; dismissLabel?: string;
}) {
  const ref = useCallback((element: HTMLDivElement | null) => {
    if (element && queue) return bindToastInteractions(element, queue, item.id);
  }, [queue, item.id]);
  return <div ref={ref} className="bf-notice" data-variant={item.variant}>
    <div>{item.title && <strong>{item.title}</strong>}<span>{item.message}</span></div>
    {item.action && <button type="button" onClick={onAction ?? item.action.run}>{item.action.label}</button>}
    <button type="button" aria-label={dismissLabel} onClick={onDismiss}>
      <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/></svg>
    </button>
  </div>;
}
export function NotificationOutlet({ queue, dismissLabel }: { queue: ToastQueue; dismissLabel?: string }) {
  const items = useSyncExternalStore(queue.subscribe, queue.snapshot, queue.snapshot);
  return <div className="bf-notice-outlet" aria-live="polite" aria-relevant="additions text">
    {items.map(item => <Notification key={item.id} queue={queue} item={item} dismissLabel={dismissLabel}
      onAction={() => queue.activate(item.id)} onDismiss={() => queue.dismiss(item.id)} />)}
  </div>;
}
