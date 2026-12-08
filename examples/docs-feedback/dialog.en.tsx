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
    <div lang="en" dir="ltr" data-example="dialog">
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="dialog"
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>
        View delivery details
      </Button>
      {open && (
        <BaftDialog closeLabel="Close" title="Order delivery details" onDismiss={() => setOpen(false)}>
          <p>Order 1042 will be delivered today between 14:00 and 16:00.</p>
        </BaftDialog>
      )}
    </div>
  );
}
