import {useState} from 'react';
import {BaftNumberStepper} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function NumberStepperDemo() {
  const [value, setValue] = useState(3);
  return <div lang="en" dir="ltr" data-example="number-stepper">
    <BaftNumberStepper label="Item quantity" locale="en" value={value} min={0} max={10} onValueChange={setValue}/>
  </div>;
}
