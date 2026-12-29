import {useState} from 'react';
import {BaftProgressRing} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/controls-extra.css';

export function ProgressRingDemo() {
  const [value, setValue] = useState(65);
  return <div lang="en" dir="ltr" data-example="progress-ring">
    <BaftProgressRing label="Sync progress" locale="en" value={value} max={100}/>
    <button type="button" className="bf-button" onClick={() => setValue(v => v >= 100 ? 0 : v + 5)}>Advance</button>
  </div>;
}
