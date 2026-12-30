import {useState} from 'react';
import {BaftDateCalendar} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar.css';

export function DateCalendarDemo() {
  const [date, setDate] = useState<string | null>('2025-03-21');
  return <div lang="fa" dir="rtl"><BaftDateCalendar label="تاریخ تحویل" value={date} onChange={setDate}
    min="2025-03-01" max="2025-04-30" clearable/>
    <p role="status">مقدار مدل <bdi dir="ltr">{date ?? 'null'}</bdi></p></div>;
}
