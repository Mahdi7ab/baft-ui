import {useState} from 'react';
import {BaftDrawer, Button} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/feedback.css';

export function DrawerDemo() {
  const [open, setOpen] = useState(false);
  return <div lang="en" dir="ltr">
    <Button aria-haspopup="dialog" data-dialog-trigger="drawer" onClick={() => setOpen(true)}>View order details</Button>
    {open && <BaftDrawer title="Order details" locale="en" onDismiss={() => setOpen(false)}>
      <p>Order 1042 is ready for delivery.</p>
    </BaftDrawer>}
  </div>;
}
