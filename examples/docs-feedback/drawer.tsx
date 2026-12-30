import {useState} from 'react';
import {BaftDrawer, Button} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/feedback.css';

export function DrawerDemo() {
  const [open, setOpen] = useState(false);
  return <div lang="fa" dir="rtl">
    <Button aria-haspopup="dialog" data-dialog-trigger="drawer" onClick={() => setOpen(true)}>مشاهدهٔ جزئیات سفارش</Button>
    {open && <BaftDrawer title="جزئیات سفارش" locale="fa" onDismiss={() => setOpen(false)}>
      <p>سفارش ۱۰۴۲ آمادهٔ ارسال است.</p>
    </BaftDrawer>}
  </div>;
}
