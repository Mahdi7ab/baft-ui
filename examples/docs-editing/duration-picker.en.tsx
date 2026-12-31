import {useState} from 'react';
import {BaftDurationPicker} from '../../react';
import '../../styles/tokens.css';
import '../../styles/scheduling-inputs.css';

export default function DurationPickerExample() {
  const [value, setValue] = useState<number | null>(1800);
  return <div lang="en" dir="ltr"><BaftDurationPicker label="Session duration" locale="en" value={value} onValueChange={setValue}/></div>;
}
