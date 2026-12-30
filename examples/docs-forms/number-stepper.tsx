import {useState} from 'react';
import {BaftNumberStepper} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function NumberStepperDemo() {
  const [value, setValue] = useState(3);
  return <div lang="fa" dir="rtl" data-example="number-stepper">
    <BaftNumberStepper label="تعداد کالا" locale="fa" value={value} min={0} max={10} onValueChange={setValue}/>
  </div>;
}
