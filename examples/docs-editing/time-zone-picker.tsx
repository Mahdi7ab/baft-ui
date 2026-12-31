import {useState} from 'react';
import {BaftTimeZonePicker} from '../../react';
import '../../styles/tokens.css';
import '../../styles/time-zone-picker.css';

const timeZones = ['UTC', 'Asia/Tehran', 'Europe/London', 'America/New_York'];
const referenceTime = Date.UTC(2026, 3, 6, 9);
export default function TimeZonePickerExample() {
  const [zone, setZone] = useState<string | null>('Asia/Tehran');
  return <div lang="fa" dir="rtl">
    <BaftTimeZonePicker label="منطقهٔ زمانی" locale="fa" timeZones={timeZones} referenceTime={referenceTime}
      value={zone} onValueChange={setZone}/>
  </div>;
}
