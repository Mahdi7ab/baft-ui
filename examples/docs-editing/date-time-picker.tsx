import {useState} from 'react';
import {BaftDateTimePicker} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar.css';

export default function DateTimePickerExample() {
  const [dateTime, setDateTime] = useState<string | null>('2025-03-21T09:30');

  return (
    <div lang="fa" dir="rtl">
      <p>تاریخ شمسی و ساعت تحویل را انتخاب کنید. مدل، تاریخ میلادی و ساعت را بدون منطقهٔ زمانی نگه می‌دارد. برای پاک‌کردن، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>
      <BaftDateTimePicker label="تاریخ و ساعت تحویل" value={dateTime} onChange={setDateTime} />
      <p role="status">
        {dateTime === null ? <>تاریخ و ساعتی انتخاب نشده است (<code dir="ltr">null</code>).</> : (
          <>مقدار مدل: <bdi dir="ltr">{dateTime}</bdi></>
        )}
      </p>
    </div>
  );
}
