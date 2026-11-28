import React from 'react';
import type { NotificationItem } from './notification-menu';
export interface NotificationDetailsDialogProps {
  item: NotificationItem;
  closeLabel?: string;
  targetLabel?: string;
  /** Native dismissal is unconditional. Use this callback to unmount the dialog. */
  onDismiss?: () => void;
  onNavigate?: (value: NotificationItem) => void;
}

export function NotificationDetailsDialog({
  item,
  closeLabel = 'بستن',
  targetLabel = 'مشاهده بخش مرتبط',
  onDismiss,
  onNavigate,
}: NotificationDetailsDialogProps) {
  const ref = React.useRef<HTMLDialogElement>(null);
  React.useEffect(() => {
    const element = ref.current!;
    element.showModal();
    return () => element.close();
  }, []);
  return (
    <dialog ref={ref} className="ui-nav ui-nav-panel ui-nav-dialog" aria-label={item.title}
      onCancel={onDismiss}>
      <h2>{item.title}</h2><small>{item.workspaceName} {item.time}</small>
      <p>{item.message}</p><footer className="ui-nav-row">
        <form method="dialog" onSubmit={onDismiss}><button type="submit" autoFocus>{closeLabel}</button></form>
        {item.targetUrl && onNavigate && <button type="button" onClick={() => onNavigate?.(item)}>{targetLabel}</button>}
      </footer>
    </dialog>
  );
}

