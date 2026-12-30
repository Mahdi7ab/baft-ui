import {useState} from 'react';
import {BaftDateTimeRangePicker, type BaftDateTimeRange} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar.css';

export default function DateTimeRangePickerExample() {
  const [range, setRange] = useState<BaftDateTimeRange | null>({from: '2025-03-21T09:00',to: '2025-03-21T17:00'});
  return <div lang="fa" dir="rtl">
    <BaftDateTimeRangePicker label="بازهٔ رزرو" showCalendar clearable
      min="2025-03-20" max="2025-03-26" value={range} onChange={setRange} />
    <p role="status">{range ? <><bdi dir="ltr">{range.from}</bdi> – <bdi dir="ltr">{range.to}</bdi></> : <code dir="ltr">null</code>}</p>
  </div>;
}
