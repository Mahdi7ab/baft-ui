import {useState} from 'react';
import {BaftNotificationInbox, type BaftInboxItem} from '../../react';

const initial: readonly BaftInboxItem[] = [
  {
    "id": "1",
    "title": "سفارش آماده است",
    "description": "سفارش ۱۰۴۲ آمادهٔ تحویل است.",
    "read": false,
    "createdAt": 1774432800000
  },
  {
    "id": "2",
    "title": "موجودی به‌روز شد",
    "read": false,
    "createdAt": 1774429200000
  },
  {
    "id": "3",
    "title": "گزارش خروجی گرفته شد",
    "read": true,
    "createdAt": 1774425600000
  }
];

export function NotificationInboxDemo() {
  const [items, setItems] = useState(initial);
  return <div lang="fa" dir="rtl"><BaftNotificationInbox label="اعلان‌های اخیر" locale="fa"
    now={1774440000000} items={items} onReadChange={({ids, read}) =>
      setItems(current => current.map(item => ids.includes(item.id) ? {...item, read} : item))}/></div>;
}
