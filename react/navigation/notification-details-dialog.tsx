import React from 'react';
import type { NotificationItem } from './notification-menu';
export interface NotificationDetailsDialogProps {
  item: NotificationItem;
  closeLabel?: string;
  targetLabel?: string;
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
      onCancel={event => { event.preventDefault(); onDismiss?.(); }}>
      <h2>{item.title}</h2><small>{item.workspaceName} {item.time}</small>
      <p>{item.message}</p><footer className="ui-nav-row">
        <button type="button" autoFocus onClick={onDismiss}>{closeLabel}</button>
        {item.targetUrl && <button type="button" onClick={() => onNavigate?.(item)}>{targetLabel}</button>}
      </footer>
    </dialog>
  );
}
