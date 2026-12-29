import {useState} from 'react';
import {BaftSegmentedControl} from '../../react';
import '../../styles/tokens.css';
import '../../styles/extra-components.css';

export function SegmentedControlDemo() {
  const [value, setValue] = useState('day');
  const options = [{"value":"day","label":"روز"},{"value":"week","label":"هفته"}];
  return <div lang="fa" dir="rtl" data-example="segmented-control">{<BaftSegmentedControl label="بازهٔ گزارش" options={options} value={value} onValueChange={setValue}/>}</div>;
}
