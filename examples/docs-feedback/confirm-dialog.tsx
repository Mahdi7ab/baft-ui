import {useLayoutEffect, useRef, useState} from 'react';
import {Button, ConfirmDialog, type ConfirmDialogData} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/pattern-dialog.css';

const data: ConfirmDialogData = {
  title: 'حذف پیش‌نویس سفارش',
  message: 'پیش‌نویس سفارش ۱۰۴۲ حذف شود؟ این نمونه داده‌ای را تغییر نمی‌دهد.',
  cancelLabel: 'انصراف',
  confirmLabel: 'حذف پیش‌نویس',
};

export function ConfirmDialogDemo() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('هنوز تصمیمی گرفته نشده است.');
  const opener = useRef<HTMLButtonElement | null>(null);

  useLayoutEffect(() => {
    if (!open) {
      // Restore focus after removing the modal, when the opener is no longer inert.
      opener.current?.focus();
      opener.current = null;
    }
  }, [open]);

  function handleResult(confirmed: boolean) {
    setStatus(confirmed ? 'حذف پیش‌نویس تأیید شد.' : 'حذف پیش‌نویس لغو شد.');
    setOpen(false);
  }

  return (
    <div lang="fa" dir="rtl" data-example="confirm-dialog">
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="confirm-dialog"
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>
        درخواست حذف پیش‌نویس
      </Button>
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>{status}</p>
      {open && <ConfirmDialog data={data} onResult={handleResult} />}
    </div>
  );
}
