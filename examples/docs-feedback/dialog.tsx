import {useLayoutEffect, useRef, useState} from 'react';
import {BaftDialog, Button} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/pattern-dialog.css';

export function DialogDemo() {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement | null>(null);

  useLayoutEffect(() => {
    if (!open) {
      // Restore focus after removing the modal, when the opener is no longer inert.
      opener.current?.focus();
      opener.current = null;
    }
  }, [open]);

  return (
    <div lang="fa" dir="rtl" data-example="dialog">
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="dialog"
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>
        مشاهدهٔ جزئیات تحویل
      </Button>
      {open && (
        <BaftDialog title="جزئیات تحویل سفارش" onDismiss={() => setOpen(false)}>
          <p>سفارش ۱۰۴۲ امروز بین ساعت ۱۴ تا ۱۶ تحویل می‌شود.</p>
        </BaftDialog>
      )}
    </div>
  );
}
