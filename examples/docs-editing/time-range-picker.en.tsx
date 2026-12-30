import {useState} from 'react';
import {BaftTimeRangePicker, type BaftTimeRange} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar.css';

export default function TimeRangePickerExample() {
  const [range, setRange] = useState<BaftTimeRange | null>({from: '09:00',to: '17:00'});
  return <div lang="en" dir="ltr">
    <BaftTimeRangePicker locale="en" label="Working hours" clearable
      min="08:00" max="20:00" value={range} onChange={setRange} />
    <p role="status">{range ? <><bdi dir="ltr">{range.from}</bdi> – <bdi dir="ltr">{range.to}</bdi></> : <code dir="ltr">null</code>}</p>
  </div>;
}
