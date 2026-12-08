import {useLayoutEffect, useRef, useState} from 'react';
import {BaftMessageBox, Button} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/pattern-dialog.css';

export function MessageBoxDemo() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('No response yet.');
  const opener = useRef<HTMLButtonElement | null>(null);

  useLayoutEffect(() => {
    if (!open) {
      // Restore focus after removing the modal, when the opener is no longer inert.
      opener.current?.focus();
      opener.current = null;
    }
  }, [open]);

  function handleResult(value: string | null) {
    setStatus(value === null ? 'Message closed without acknowledgment.' : 'Message acknowledged.');
    setOpen(false);
  }

  return (
    <div lang="en" dir="ltr" data-example="message-box">
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="message-box"
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>
        Show order confirmation
      </Button>
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>{status}</p>
      {open && (
        <BaftMessageBox title="Order placed" message="Sample order tracking number: 1042."
          actions={[{value: 'ok', label: 'OK'}]} onResult={handleResult} />
      )}
    </div>
  );
}
