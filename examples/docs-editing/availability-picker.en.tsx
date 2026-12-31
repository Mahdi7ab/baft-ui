import {useState} from 'react';
import {BaftAvailabilityPicker, type BaftAvailabilitySlot} from '../../react';
import '../../styles/tokens.css';
import '../../styles/availability-picker.css';

const slots: BaftAvailabilitySlot[] = [
  {id: 'morning', date: '2026-04-06', time: '09:00'},
  {id: 'noon', date: '2026-04-06', time: '11:30', disabled: true},
  {id: 'next', date: '2026-04-07', time: '14:00'},
];
export default function AvailabilityPickerExample() {
  const [value, setValue] = useState<string | null>(null);
  return <div lang="en" dir="ltr">
    <BaftAvailabilityPicker label="Available appointments" locale="en" timeZoneLabel="Tehran" name="appointment"
      slots={slots} value={value} onValueChange={setValue}/>
  </div>;
}
