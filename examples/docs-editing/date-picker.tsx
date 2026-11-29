import {useState} from 'react';
import {BaftDatePicker} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar.css';

export default function DatePickerExample() {
  const [date, setDate] = useState<string | null>('2025-03-21');

  return (
    <div lang="fa" dir="rtl">
      <p>تاریخ تحویل را به شمسی انتخاب کنید. مدل، تاریخ کامل را به میلادی نگه می‌دارد. برای پاک‌کردن تاریخ، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>
      <BaftDatePicker label="تاریخ تحویل" value={date} onChange={setDate} />
      <p role="status">
        {date === null ? <>تاریخ کاملی ثبت نشده است (<code dir="ltr">null</code>).</> : (
          <>مقدار مدل: <bdi dir="ltr">{date}</bdi></>
        )}
      </p>
    </div>
  );
}
