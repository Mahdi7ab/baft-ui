import {useLayoutEffect, useRef, useState} from 'react';
import {Button, ConfirmDialog, type ConfirmDialogData} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/pattern-dialog.css';

const data: ConfirmDialogData = {
  title: 'Delete order draft',
  message: 'Delete the draft for order 1042? This example does not change any data.',
  cancelLabel: 'Cancel',
  confirmLabel: 'Delete draft',
};

export function ConfirmDialogDemo() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('No decision yet.');
  const opener = useRef<HTMLButtonElement | null>(null);

  useLayoutEffect(() => {
    if (!open) {
      // Restore focus after removing the modal, when the opener is no longer inert.
      opener.current?.focus();
      opener.current = null;
    }
  }, [open]);

  function handleResult(confirmed: boolean) {
    setStatus(confirmed ? 'Draft deletion confirmed.' : 'Draft deletion canceled.');
    setOpen(false);
  }

  return (
    <div lang="en" dir="ltr" data-example="confirm-dialog">
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="confirm-dialog"
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>
        Request draft deletion
      </Button>
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>{status}</p>
      {open && <ConfirmDialog locale="en" data={data} onResult={handleResult} />}
    </div>
  );
}
