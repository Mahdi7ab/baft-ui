import {useState} from 'react';
import {BaftSegmentedControl} from '../../react';
import '../../styles/tokens.css';
import '../../styles/extra-components.css';

export function SegmentedControlDemo() {
  const [value, setValue] = useState('day');
  const options = [{"value":"day","label":"Day"},{"value":"week","label":"Week"}];
  return <div lang="en" dir="ltr" data-example="segmented-control">{<BaftSegmentedControl label="Report period" options={options} value={value} onValueChange={setValue}/>}</div>;
}
