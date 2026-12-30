import {useState} from 'react';
import {BaftDateCalendar} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar.css';

export function DateCalendarDemo() {
  const [date, setDate] = useState<string | null>('2025-03-21');
  return <div lang="en" dir="ltr"><BaftDateCalendar label="Delivery date" locale="en" calendar="gregorian" value={date} onChange={setDate}
    min="2025-03-01" max="2025-04-30" clearable/>
    <p role="status">Model value <bdi dir="ltr">{date ?? 'null'}</bdi></p></div>;
}
