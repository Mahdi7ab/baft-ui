import {useState} from 'react';
import {BaftDatePicker} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar.css';

export default function DatePickerExample() {
  const [date, setDate] = useState<string | null>('2025-03-21');

  return (
    <div lang="en" dir="ltr">
      <p>Choose a delivery date in the Solar Hijri calendar. The model stores the complete date in Gregorian format. To clear it, select the blank option in any list.</p>
      <BaftDatePicker locale="en" label="Delivery date" value={date} onChange={setDate} />
      <p role="status">
        {date === null ? <>No complete date selected (<code dir="ltr">null</code>).</> : (
          <>Model value: <bdi dir="ltr">{date}</bdi></>
        )}
      </p>
    </div>
  );
}
