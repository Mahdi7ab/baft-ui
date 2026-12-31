import {controlLocale} from './control-locale';
import {baftRelativeTime, type BaftTimeValue} from './text-display';

export interface BaftInboxItem {
  id: string;
  title: string;
  description?: string;
  read: boolean;
  createdAt?: BaftTimeValue;
}
export type BaftInboxFilter = 'all' | 'unread';

export function inboxModel(items: readonly BaftInboxItem[], filter: BaftInboxFilter, now: number, locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {filters: 'فیلتر اعلان‌ها', all: 'همه', unread: 'خوانده‌نشده', read: 'خوانده‌شده', markRead: 'علامت‌گذاری به‌عنوان خوانده‌شده',
      markUnread: 'علامت‌گذاری به‌عنوان خوانده‌نشده', markAll: 'خواندن همه', empty: 'اعلانی وجود ندارد.',
      noUnread: 'اعلان خوانده‌نشده‌ای وجود ندارد.', invalid: 'داده‌های اعلان معتبر نیستند.', time: 'زمان در دسترس نیست'}
    : {filters: 'Notification filters', all: 'All', unread: 'Unread', read: 'Read', markRead: 'Mark as read',
      markUnread: 'Mark as unread', markAll: 'Mark all as read', empty: 'No notifications.',
      noUnread: 'No unread notifications.', invalid: 'Notification data is invalid.', time: 'Time unavailable'};
  if (!Array.isArray(items as unknown) || items.some(item => !item || typeof item.id !== 'string' || !item.id.trim() ||
    typeof item.title !== 'string' || !item.title.trim() || typeof item.read !== 'boolean' ||
    (item.description != null && typeof item.description !== 'string')) ||
    new Set(items.map(item => item.id)).size !== items.length) return {text, error: text.invalid} as const;
  const unreadIds = items.filter(item => !item.read).map(item => item.id);
  const rows = items.filter(item => filter !== 'unread' || !item.read).map(item => ({
    ...item, time: item.createdAt == null ? undefined : baftRelativeTime(item.createdAt, now, locale),
  }));
  return {text, error: null, rows, unreadIds, unreadCount: format.format(unreadIds.length)} as const;
}
