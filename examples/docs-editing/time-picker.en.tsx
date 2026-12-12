import {useState} from 'react';
import {BaftTimePicker} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar.css';

export default function TimePickerExample() {
  const [time, setTime] = useState<string | null>('09:30');

  return (
    <div lang="en" dir="ltr">
      <p>Choose the delivery hour and minute in 24-hour format. To clear the time, select the blank option in either list.</p>
      <BaftTimePicker locale="en" label="Delivery time" value={time} onChange={setTime} />
      <p role="status">
        {time === null ? <>No time selected (<code dir="ltr">null</code>).</> : (
          <>Model value: <bdi dir="ltr">{time}</bdi></>
        )}
      </p>
    </div>
  );
}
