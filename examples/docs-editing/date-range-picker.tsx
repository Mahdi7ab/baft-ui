import {useState} from 'react';
import {BaftDateRangePicker, type BaftDateRange} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar.css';

export default function DateRangePickerExample() {
  const [range, setRange] = useState<BaftDateRange | null>({from: '2025-03-21', to: '2025-03-25'});

  return (
    <div lang="fa" dir="rtl">
      <p>تاریخ آغاز و پایان گزارش را به شمسی انتخاب کنید. تا هر دو تاریخ کامل نشوند، مدل تغییر نمی‌کند. برای پاک‌کردن بازه، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>
      <BaftDateRangePicker label="بازهٔ تاریخ گزارش" value={range} onChange={setRange} />
      <p role="status">
        {range === null ? <>بازهٔ کاملی ثبت نشده است (<code dir="ltr">null</code>).</> : (
          <>مقدار مدل: آغاز <bdi dir="ltr">{range.from}</bdi>؛ پایان <bdi dir="ltr">{range.to}</bdi></>
        )}
      </p>
    </div>
  );
}
