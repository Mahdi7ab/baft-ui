import {useState} from 'react';
import {BaftWeekdayPicker, type BaftWeekday} from '../../react';
import '../../styles/tokens.css';
import '../../styles/scheduling-inputs.css';

export default function WeekdayPickerExample() {
  const [value, setValue] = useState<BaftWeekday[]>([1, 3, 5]);
  return <div lang="en" dir="ltr"><BaftWeekdayPicker label="Recurring days" locale="en" value={value} onValueChange={setValue}/></div>;
}
