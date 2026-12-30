import {useState} from 'react';
import {BaftPinInput} from '../../react';
import '../../styles/tokens.css';
import '../../styles/entry-controls.css';

export default function PinInputExample() {
  const [code, setCode] = useState('12');
  return <div lang="en" dir="ltr">
    <BaftPinInput label="Verification code" locale="en" value={code} onValueChange={setCode} />
    <p role="status">Digits entered: {code.length}</p>
  </div>;
}
