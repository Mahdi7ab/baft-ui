import {useRef, useState} from 'react';
import {Button, NotificationMenu, type NotificationItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/navigation.css';

const notifications: readonly NotificationItem[] = [
  {id: 'shipment', title: 'Ready for courier pickup', message: 'Order 1028 is ready for pickup at the Karaj warehouse until 14:00.', workspaceName: 'Shipping', time: '10:30', isRead: false},
  {id: 'inventory', title: 'Packing tape is running low', message: 'Only 8 rolls remain in the central warehouse.', workspaceName: 'Warehouse', time: '09:15', isRead: false},
  {id: 'payment', title: 'Order payment confirmed', message: 'Payment for order 1034 was recorded and the order moved to the packing queue.', workspaceName: 'Sales', time: 'Yesterday', isRead: true},
];
const initialStatus = 'Select a notification to mark it as read in this example.';

export function NotificationMenuDemo() {
  const [items, setItems] = useState(notifications);
  const [status, setStatus] = useState(initialStatus);
  const menu = useRef<HTMLDivElement>(null);

  function select(item: NotificationItem) {
    setItems(current => current.map(notice => notice.id === item.id ? {...notice, isRead: true} : notice));
    setStatus(`Marked as read: ${item.title}.`);
  }

  function markAllRead() {
    // The mark-all button disappears when the unread count reaches zero.
    menu.current?.querySelector('summary')?.focus();
    setItems(current => current.map(item => ({...item, isRead: true})));
    setStatus('All sample notifications are marked as read.');
  }

  return (
    <div lang="en" dir="ltr">
      <div ref={menu}>
        <NotificationMenu title="Notifications" markAllLabel="Mark all as read" unreadLabel="Unread"
          emptyLabel="No notifications" loadingLabel="Loading…" items={items} onSelectItem={select} onMarkAllRead={markAllRead} />
      </div>
      <p role="status">{status}</p>
      <Button variant="secondary" onClick={() => {
        setItems(notifications);
        setStatus('Sample notifications were reset.');
      }}>Reset notifications</Button>
    </div>
  );
}
