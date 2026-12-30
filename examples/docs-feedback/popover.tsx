import {useState} from 'react';
import {BaftPopover} from '../../react';
import '../../styles/tokens.css';
import '../../styles/popover.css';

export function PopoverDemo() {
  const [reviewed, setReviewed] = useState(false);
  return <div lang="fa" dir="rtl">
    <BaftPopover triggerLabel="اطلاعات ارسال" title="بازهٔ تحویل" locale="fa">
      <p>تحویل از ساعت ۹ تا ۱۲ انجام می‌شود.</p>
      <button type="button" className="bf-popover__close" onClick={() => setReviewed(true)}>علامت‌گذاری به‌عنوان بررسی‌شده</button>
      {reviewed && <p role="status">بررسی شد.</p>}
    </BaftPopover>
  </div>;
}
