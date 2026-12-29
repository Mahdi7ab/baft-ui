import {useState} from 'react';
import {BaftSwitch} from '../../react';
import '../../styles/tokens.css';
import '../../styles/controls-extra.css';

export function SwitchDemo() {
  const [value, setValue] = useState(false);
  return <div lang="fa" dir="rtl" data-example="switch">
    <BaftSwitch label="اعلان تغییر وضعیت" checked={value} onCheckedChange={setValue}/>

  </div>;
}
