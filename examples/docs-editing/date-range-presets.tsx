import {useState} from 'react';
import {BaftDateRangePresets, resolveDateRangePreset, type BaftDateRangePreset} from '../../react';
import '../../styles/tokens.css';
import '../../styles/date-range-presets.css';

export default function DateRangePresetsExample() {
  const [preset, setPreset] = useState<BaftDateRangePreset | null>('last-7-days');
  const range = preset && resolveDateRangePreset(preset, '2026-04-06', 'jalali');
  return <div lang="fa" dir="rtl">
    <BaftDateRangePresets label="بازهٔ گزارش" today="2026-04-06" calendar="jalali" locale="fa"
      value={preset} onValueChange={setPreset}/>
    <p role="status">{range && <bdi dir="ltr">{range.from} – {range.to}</bdi>}</p>
  </div>;
}
