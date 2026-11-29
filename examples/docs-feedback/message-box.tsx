import {useLayoutEffect, useRef, useState} from 'react';
import {BaftMessageBox, Button} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/pattern-dialog.css';

export function MessageBoxDemo() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('هنوز پاسخی ثبت نشده است.');
  const opener = useRef<HTMLButtonElement | null>(null);

  useLayoutEffect(() => {
    if (!open) {
      // Restore focus after removing the modal, when the opener is no longer inert.
      opener.current?.focus();
      opener.current = null;
    }
  }, [open]);

  function handleResult(value: string | null) {
    setStatus(value === null ? 'پیام بدون تأیید بسته شد.' : 'پیام تأیید شد.');
    setOpen(false);
  }

  return (
    <div lang="fa" dir="rtl" data-example="message-box">
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="message-box"
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>
        نمایش پیام ثبت سفارش
      </Button>
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>{status}</p>
      {open && (
        <BaftMessageBox title="سفارش ثبت شد" message="شمارهٔ پیگیری سفارش نمونه: ۱۰۴۲."
          onResult={handleResult} />
      )}
    </div>
  );
}
