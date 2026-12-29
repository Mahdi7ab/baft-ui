import {useState} from 'react';
import {BaftSwitch} from '../../react';
import '../../styles/tokens.css';
import '../../styles/controls-extra.css';

export function SwitchDemo() {
  const [value, setValue] = useState(false);
  return <div lang="en" dir="ltr" data-example="switch">
    <BaftSwitch label="Status notifications" checked={value} onCheckedChange={setValue}/>

  </div>;
}
