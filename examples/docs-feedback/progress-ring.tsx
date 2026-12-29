import {useState} from 'react';
import {BaftProgressRing} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/controls-extra.css';

export function ProgressRingDemo() {
  const [value, setValue] = useState(65);
  return <div lang="fa" dir="rtl" data-example="progress-ring">
    <BaftProgressRing label="پیشرفت همگام‌سازی" value={value} max={100}/>
    <button type="button" className="bf-button" onClick={() => setValue(v => v >= 100 ? 0 : v + 5)}>افزایش پیشرفت</button>
  </div>;
}
