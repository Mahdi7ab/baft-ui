import {useState} from 'react';
import {BaftDateTimePicker, FormField, Select, type BaftCalendar} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/calendar.css';

export default function DateTimePickerExample() {
  const [calendar, setCalendar] = useState<BaftCalendar>('jalali');
  const [dateTime, setDateTime] = useState<string | null>('2025-03-21T09:30');

  return (
    <div lang="en" dir="ltr">
      <div className="ref-docs-calendar-setting">
        <FormField label="Display calendar">
          {({id}) => <Select id={id} value={calendar} onChange={event => setCalendar(event.target.value as BaftCalendar)}>
            <option value="jalali">Solar Hijri</option>
            <option value="gregorian">Gregorian</option>
            <option value="islamic-civil">Islamic (civil)</option>
          </Select>}
        </FormField>
      </div>
      <BaftDateTimePicker locale="en" clearable label="Delivery date and time" calendar={calendar} value={dateTime} onChange={setDateTime} />
      <p role="status">
        {dateTime === null ? <>No date and time selected (<code dir="ltr">null</code>).</> : (
          <>Model value: <bdi dir="ltr">{dateTime}</bdi></>
        )}
      </p>
    </div>
  );
}
