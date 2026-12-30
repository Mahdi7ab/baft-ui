import {useState} from 'react';
import {BaftCombobox, type BaftComboboxOption} from '../../react';
import '../../styles/tokens.css';
import '../../styles/combobox.css';

const options: readonly BaftComboboxOption[] = [
  {
    "id": "1",
    "label": "انبار مرکزی"
  },
  {
    "id": "2",
    "label": "انبار غرب"
  },
  {
    "id": "3",
    "label": "انبار شرق"
  }
];

export function ComboboxDemo() {
  const [value, setValue] = useState('');
  return <div lang="fa" dir="rtl">
    <BaftCombobox label="مقصد ارسال" locale="fa" options={options} value={value} onValueChange={setValue}/>
  </div>;
}
