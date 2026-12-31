import React, {useRef, useState} from 'react';
import {inboxModel, type BaftInboxFilter, type BaftInboxItem} from '../shared/notification-inbox';
export type {BaftInboxFilter, BaftInboxItem} from '../shared/notification-inbox';
export interface BaftNotificationInboxProps {
  label: string; items: readonly BaftInboxItem[]; now: number; locale?: string;
  onReadChange: (change: {ids: readonly string[]; read: boolean}) => void;
}
export function BaftNotificationInbox({label, items, now, locale = 'fa', onReadChange}: BaftNotificationInboxProps) {
  const [filter, setFilter] = useState<BaftInboxFilter>('all'), unreadFilter = useRef<HTMLButtonElement>(null);
  const m = inboxModel(items, filter, now, locale);
  function change(ids: readonly string[], read: boolean) {
    if (filter === 'unread' && read) unreadFilter.current?.focus();
    onReadChange({ids, read});
  }
  return <section className="bf-inbox" lang={locale} dir={locale.toLowerCase().startsWith('fa') ? 'rtl' : 'ltr'} aria-label={label}>
    <header className="bf-inbox__header"><h2>{label}</h2></header>
    {m.error !== null ? <p className="bf-inbox__empty">{m.error}</p> : <>
      <div className="bf-inbox__tools">
        <div className="bf-inbox__filters" role="group" aria-label={m.text.filters}>
          <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>{m.text.all}</button>
          <button type="button" ref={unreadFilter} aria-pressed={filter === 'unread'} onClick={() => setFilter('unread')}>{m.text.unread}</button>
        </div>
        <span className="bf-inbox__count" role="status">{m.text.unread} <bdi>{m.unreadCount}</bdi></span>
        <button type="button" aria-disabled={!m.unreadIds.length || undefined} tabIndex={m.unreadIds.length ? 0 : -1}
          onClick={() => {if (m.unreadIds.length) onReadChange({ids: m.unreadIds, read: true});}}>{m.text.markAll}</button>
      </div>
      {m.rows.length ? <ul className="bf-inbox__list">{m.rows.map(row => <li key={row.id} data-read={row.read}>
        <div className="bf-inbox__item-heading"><strong><bdi>{row.title}</bdi></strong>
          <span className="bf-inbox__badge">{row.read ? m.text.read : m.text.unread}</span></div>
        {row.description && <p><bdi>{row.description}</bdi></p>}
        {row.createdAt != null && <p className="bf-inbox__time">{row.time
          ? <time dateTime={row.time.iso} title={row.time.absolute}>{row.time.relative}</time> : m.text.time}</p>}
        <button type="button" aria-label={`${row.read ? m.text.markUnread : m.text.markRead} · ${row.title}`}
          onClick={() => change([row.id], !row.read)}>{row.read ? m.text.markUnread : m.text.markRead}</button>
      </li>)}</ul> : <p className="bf-inbox__empty">{filter === 'unread' ? m.text.noUnread : m.text.empty}</p>}
    </>}
  </section>;
}
