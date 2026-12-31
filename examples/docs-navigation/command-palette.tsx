import {useState} from 'react';
import {BaftCommandPalette, Button, type BaftCommand} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/command-palette.css';

const commands: readonly BaftCommand[] = [
  {
    "id": "new",
    "label": "سفارش جدید",
    "group": "سفارش‌ها"
  },
  {
    "id": "history",
    "label": "سابقه سفارش",
    "group": "سفارش‌ها"
  }
];
export default function CommandPaletteExample() {
  const [open, setOpen] = useState(false), [last, setLast] = useState('');
  return <div><Button aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>باز کردن فرمان‌ها</Button>
    <BaftCommandPalette label="فرمان‌ها" locale="fa" dir="rtl" commands={commands} open={open}
      onOpenChange={setOpen} onCommandSelect={setLast}/>{last && <p role="status">{last}</p>}</div>;
}
