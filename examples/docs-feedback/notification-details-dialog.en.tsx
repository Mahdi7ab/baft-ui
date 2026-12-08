import {useEffect, useRef, useState} from 'react';
import {Button, NotificationDetailsDialog, type NotificationItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/navigation.css';

const notice: NotificationItem = {
  id: 'shipment-1042',
  title: 'Delivery scheduled for order 1042',
  message: 'Three packs of paper are ready to ship. The courier will deliver the order on the next business day between 14:00 and 16:00.',
  workspaceName: 'Order shipping',
  time: 'Today at 10:30',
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
    <div lang="en" dir="ltr" data-example="notification-details-dialog">
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="notification-details-dialog"
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>
        View notification details
      </Button>
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>
        {showOrder ? 'Order 1042 preview: Three packages are ready to ship.' : 'A notification about delivery for order 1042.'}
      </p>
      {open && <NotificationDetailsDialog closeLabel="Close" item={notice} targetLabel="View related order"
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
