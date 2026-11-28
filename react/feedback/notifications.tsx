import React, { useSyncExternalStore } from 'react';
import type { ToastMessage, ToastQueue } from '../../shared/feedback/toast';

export function Notification({ item, onDismiss, onAction, dismissLabel = 'بستن' }: {
  item: ToastMessage; onDismiss: () => void; onAction?: () => void; dismissLabel?: string;
}) {
  return <div className="bf-notice" data-variant={item.variant}>
    <div>{item.title && <strong>{item.title}</strong>}<span>{item.message}</span></div>
    {item.action && <button type="button" onClick={onAction ?? item.action.run}>{item.action.label}</button>}
    <button type="button" aria-label={dismissLabel} onClick={onDismiss}>×</button>
  </div>;
}
export function NotificationOutlet({ queue, dismissLabel }: { queue: ToastQueue; dismissLabel?: string }) {
  const items = useSyncExternalStore(queue.subscribe, queue.snapshot, queue.snapshot);
  return <div className="bf-notice-outlet" aria-live="polite" aria-relevant="additions text">
    {items.map(item => <Notification key={item.id} item={item} dismissLabel={dismissLabel}
      onAction={() => queue.activate(item.id)} onDismiss={() => queue.dismiss(item.id)} />)}
  </div>;
}
