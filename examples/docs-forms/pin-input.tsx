import {useState} from 'react';
import {BaftPinInput} from '../../react';
import '../../styles/tokens.css';
import '../../styles/entry-controls.css';

export default function PinInputExample() {
  const [code, setCode] = useState('12');
  return <div lang="fa" dir="rtl">
    <BaftPinInput label="کد تأیید" locale="fa" value={code} onValueChange={setCode} />
    <p role="status">تعداد رقم‌های واردشده: {code.length}</p>
  </div>;
}
