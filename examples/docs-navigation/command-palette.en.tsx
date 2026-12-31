import {useState} from 'react';
import {BaftCommandPalette, Button, type BaftCommand} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/command-palette.css';

const commands: readonly BaftCommand[] = [
  {
    "id": "new",
    "label": "New order",
    "group": "Orders"
  },
  {
    "id": "history",
    "label": "Order history",
    "group": "Orders"
  }
];
export default function CommandPaletteExample() {
  const [open, setOpen] = useState(false), [last, setLast] = useState('');
  return <div><Button aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>Open commands</Button>
    <BaftCommandPalette label="Commands" locale="en" dir="ltr" commands={commands} open={open}
      onOpenChange={setOpen} onCommandSelect={setLast}/>{last && <p role="status">{last}</p>}</div>;
}
