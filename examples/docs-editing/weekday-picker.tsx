import {useState} from 'react';
import {BaftWeekdayPicker, type BaftWeekday} from '../../react';
import '../../styles/tokens.css';
import '../../styles/scheduling-inputs.css';

export default function WeekdayPickerExample() {
  const [value, setValue] = useState<BaftWeekday[]>([1, 3, 5]);
  return <div lang="fa" dir="rtl"><BaftWeekdayPicker label="روزهای تکرار" locale="fa" value={value} onValueChange={setValue}/></div>;
}
