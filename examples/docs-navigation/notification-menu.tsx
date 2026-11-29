import {useRef, useState} from 'react';
import {Button, NotificationMenu, type NotificationItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/navigation.css';

const notifications: readonly NotificationItem[] = [
  {id: 'shipment', title: 'آمادهٔ تحویل به پیک', message: 'سفارش ۱۰۲۸ تا ساعت ۱۴ در انبار کرج آمادهٔ تحویل است.', workspaceName: 'ارسال', time: '۱۰:۳۰', isRead: false},
  {id: 'inventory', title: 'موجودی چسب بسته‌بندی کم است', message: 'تنها ۸ حلقه در انبار مرکزی باقی مانده است.', workspaceName: 'انبار', time: '۰۹:۱۵', isRead: false},
  {id: 'payment', title: 'پرداخت سفارش تأیید شد', message: 'پرداخت سفارش ۱۰۳۴ ثبت شد و سفارش به صف بسته‌بندی رفت.', workspaceName: 'فروش', time: 'دیروز', isRead: true},
];
const initialStatus = 'انتخاب هر اعلان، همان اعلان را در این نمونه خوانده‌شده می‌کند.';

export function NotificationMenuDemo() {
  const [items, setItems] = useState(notifications);
  const [status, setStatus] = useState(initialStatus);
  const menu = useRef<HTMLDivElement>(null);

  function select(item: NotificationItem) {
    setItems(current => current.map(notice => notice.id === item.id ? {...notice, isRead: true} : notice));
    setStatus(`اعلان «${item.title}» خوانده شد.`);
  }

  function markAllRead() {
    // The mark-all button disappears when the unread count reaches zero.
    menu.current?.querySelector('summary')?.focus();
    setItems(current => current.map(item => ({...item, isRead: true})));
    setStatus('همهٔ اعلان‌های نمونه خوانده شدند.');
  }

  return (
    <div lang="fa" dir="rtl">
      <div ref={menu}>
        <NotificationMenu items={items} onSelectItem={select} onMarkAllRead={markAllRead} />
      </div>
      <p role="status">{status}</p>
      <Button variant="secondary" onClick={() => {
        setItems(notifications);
        setStatus('وضعیت اولیهٔ اعلان‌های نمونه برگشت.');
      }}>بازنشانی اعلان‌ها</Button>
    </div>
  );
}
