import {useState} from 'react';
import {BaftCombobox, type BaftComboboxOption} from '../../react';
import '../../styles/tokens.css';
import '../../styles/combobox.css';

const options: readonly BaftComboboxOption[] = [
  {
    "id": "1",
    "label": "Central warehouse"
  },
  {
    "id": "2",
    "label": "West warehouse"
  },
  {
    "id": "3",
    "label": "East warehouse"
  }
];

export function ComboboxDemo() {
  const [value, setValue] = useState('');
  return <div lang="en" dir="ltr">
    <BaftCombobox label="Shipping destination" locale="en" options={options} value={value} onValueChange={setValue}/>
  </div>;
}
