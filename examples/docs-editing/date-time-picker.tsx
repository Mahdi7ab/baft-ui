import {useState} from 'react';
import {BaftDateTimePicker, FormField, Select, type BaftCalendar} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/calendar.css';

export default function DateTimePickerExample() {
  const [calendar, setCalendar] = useState<BaftCalendar>('jalali');
  const [dateTime, setDateTime] = useState<string | null>('2025-03-21T09:30');

  return (
    <div lang="fa" dir="rtl">
      <div className="ref-docs-calendar-setting">
        <FormField label="تقویم نمایشی">
          {({id}) => <Select id={id} value={calendar} onChange={event => setCalendar(event.target.value as BaftCalendar)}>
            <option value="jalali">هجری شمسی</option>
            <option value="gregorian">میلادی</option>
            <option value="islamic-civil">هجری قمری (محاسباتی)</option>
          </Select>}
        </FormField>
      </div>
      <BaftDateTimePicker clearable label="تاریخ و ساعت تحویل" calendar={calendar} value={dateTime} onChange={setDateTime} />
      <p role="status">
        {dateTime === null ? <>تاریخ و ساعتی انتخاب نشده است (<code dir="ltr">null</code>).</> : (
          <>مقدار مدل: <bdi dir="ltr">{dateTime}</bdi></>
        )}
      </p>
    </div>
  );
}
