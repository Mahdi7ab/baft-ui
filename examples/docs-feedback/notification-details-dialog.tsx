import {useEffect, useRef, useState} from 'react';
import {Button, NotificationDetailsDialog, type NotificationItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/navigation.css';

const notice: NotificationItem = {
  id: 'shipment-1042',
  title: 'زمان تحویل سفارش ۱۰۴۲ مشخص شد',
  message: 'سه بستهٔ کاغذ آمادهٔ ارسال‌اند. پیک در روز کاری بعد، بین ساعت ۱۴ تا ۱۶، سفارش را تحویل می‌دهد.',
  workspaceName: 'ارسال سفارش‌ها',
  time: 'امروز، ساعت ۱۰:۳۰',
  isRead: true,
  targetUrl: '/orders/1042',
};

export function NotificationDetailsDialogDemo() {
  const [open, setOpen] = useState(false);
  const [showOrder, setShowOrder] = useState(false);
  const opener = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) {
      // Restore focus after the modal has been removed, not while the opener is inert.
      opener.current?.focus();
      opener.current = null;
    }
  }, [open]);

  return (
    <div lang="fa" dir="rtl" data-example="notification-details-dialog">
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="notification-details-dialog"
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>
        مشاهدهٔ جزئیات اعلان
      </Button>
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>
        {showOrder ? 'پیش‌نمایش سفارش ۱۰۴۲: سه بسته آمادهٔ ارسال است.' : 'یک اعلان دربارهٔ زمان تحویل سفارش ۱۰۴۲.'}
      </p>
      {open && <NotificationDetailsDialog item={notice} targetLabel="مشاهدهٔ سفارش مرتبط"
        onDismiss={() => setOpen(false)}
        onNavigate={() => {
          // The host handles the intent locally instead of navigating away from the docs.
          setShowOrder(true);
          setOpen(false);
        }}
      />}
    </div>
  );
}
