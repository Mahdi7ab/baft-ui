import React from 'react';
import {dismissNavDisclosure, focusNavDisclosure} from '../../shared/navigation/keyboard';
import {usePanelPosition} from './use-panel-position';
export interface NotificationItem {
  id: string; title: string; message: string; isRead: boolean;
  workspaceName?: string; time?: string; targetUrl?: string;
}
export interface NotificationMenuProps {
  items?: readonly NotificationItem[];
  unreadCount?: number;
  loading?: boolean;
  title?: string;
  markAllLabel?: string;
  unreadLabel?: string;
  emptyLabel?: string;
  loadingLabel?: string;
  onSelectItem?: (value: NotificationItem) => void;
  onMarkAllRead?: () => void;
}

export function NotificationMenu({
  items = [],
  unreadCount = items.filter(item => !item.isRead).length,
  loading = false,
  title = 'اعلان‌ها',
  markAllLabel = 'خواندن همه',
  unreadLabel = 'خوانده نشده',
  emptyLabel = 'اعلانی وجود ندارد',
  loadingLabel = 'در حال بارگذاری…',
  onSelectItem,
  onMarkAllRead,
}: NotificationMenuProps) {
  const root = usePanelPosition<HTMLDetailsElement>();
  return (
    <details ref={root} className="ui-nav" onKeyDown={event => dismissNavDisclosure(event, event.currentTarget)}><summary>{title} {unreadCount > 0 && <strong>{unreadCount > 99 ? '۹۹+' : unreadCount}</strong>}</summary>
      <div className="ui-nav-panel ui-nav-stack">
        {unreadCount > 0 && <button type="button" disabled={!onMarkAllRead} onClick={event => {
          focusNavDisclosure(event.currentTarget); onMarkAllRead?.();
        }}>{markAllLabel}</button>}
        {loading ? <p role="status">{loadingLabel}</p> : items.length ? items.map(item =>
          <button type="button" disabled={!onSelectItem} className="ui-nav-notice" key={item.id} onClick={() => onSelectItem?.(item)}>
            <small>{item.workspaceName} {item.time}</small><strong>{item.title}</strong>
            {!item.isRead && <small>{unreadLabel}</small>}<span>{item.message}</span>
          </button>) : <p>{emptyLabel}</p>}
      </div>
    </details>
  );
}

