import {useState} from 'react';
import {BaftDateRangePicker, type BaftDateRange} from '../../react';
import '../../styles/tokens.css';
import '../../styles/calendar.css';

export default function DateRangePickerExample() {
  const [range, setRange] = useState<BaftDateRange | null>({from: '2025-03-21', to: '2025-03-25'});

  return (
    <div lang="en" dir="ltr">
      <p>Choose a report start and end date in the Solar Hijri calendar. The model updates once both dates are complete. To clear the range, select the blank option in any list.</p>
      <BaftDateRangePicker locale="en" label="Report date range" value={range} onChange={setRange} />
      <p role="status">
        {range === null ? <>No complete range selected (<code dir="ltr">null</code>).</> : (
          <>Model value: From <bdi dir="ltr">{range.from}</bdi> to <bdi dir="ltr">{range.to}</bdi></>
        )}
      </p>
    </div>
  );
}
