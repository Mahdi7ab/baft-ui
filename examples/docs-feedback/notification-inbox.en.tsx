import {useState} from 'react';
import {BaftNotificationInbox, type BaftInboxItem} from '../../react';

const initial: readonly BaftInboxItem[] = [
  {
    "id": "1",
    "title": "Order ready",
    "description": "Order 1042 is ready for pickup.",
    "read": false,
    "createdAt": 1774432800000
  },
  {
    "id": "2",
    "title": "Stock updated",
    "read": false,
    "createdAt": 1774429200000
  },
  {
    "id": "3",
    "title": "Report exported",
    "read": true,
    "createdAt": 1774425600000
  }
];

export function NotificationInboxDemo() {
  const [items, setItems] = useState(initial);
  return <div lang="en" dir="ltr"><BaftNotificationInbox label="Recent notifications" locale="en"
    now={1774440000000} items={items} onReadChange={({ids, read}) =>
      setItems(current => current.map(item => ids.includes(item.id) ? {...item, read} : item))}/></div>;
}
