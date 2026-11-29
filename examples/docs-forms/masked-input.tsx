import {useState} from 'react';
import {BaftMaskedInput, FormField} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

export default function MaskedInputExample() {
  const [mobile, setMobile] = useState('09120000000');

  return (
    <div lang="fa" dir="rtl">
      <FormField label="شمارهٔ همراه" hint="شماره را با صفر آغاز کنید؛ حداکثر ۱۱ رقم.">
        {attrs => <BaftMaskedInput {...attrs} className="bf-input" dir="ltr" mask="mobile"
          value={mobile} onValueChange={setMobile} />}
      </FormField>
      <p role="status">مقدار مدل: <code dir="ltr">"{mobile}"</code></p>
    </div>
  );
}
