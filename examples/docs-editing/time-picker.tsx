import {useState} from 'react';
import {BaftTimePicker} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar.css';

export default function TimePickerExample() {
  const [time, setTime] = useState<string | null>('09:30');

  return (
    <div lang="fa" dir="rtl">
      <p>ساعت و دقیقهٔ تحویل را در قالب ۲۴ ساعته انتخاب کنید. برای پاک‌کردن، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>
      <BaftTimePicker label="ساعت تحویل" value={time} onChange={setTime} />
      <p role="status">
        {time === null ? <>ساعتی انتخاب نشده است (<code dir="ltr">null</code>).</> : (
          <>مقدار مدل: <bdi dir="ltr">{time}</bdi></>
        )}
      </p>
    </div>
  );
}
