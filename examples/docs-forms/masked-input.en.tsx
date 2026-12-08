import {useState} from 'react';
import {BaftMaskedInput, FormField} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

export default function MaskedInputExample() {
  const [mobile, setMobile] = useState('09120000000');

  return (
    <div lang="en" dir="ltr">
      <FormField label="Mobile number" hint="Start with zero and enter up to 11 digits.">
        {attrs => <BaftMaskedInput {...attrs} className="bf-input" dir="ltr" mask="mobile"
          value={mobile} onValueChange={setMobile} />}
      </FormField>
      <p role="status">Model value: <code dir="ltr">"{mobile}"</code></p>
    </div>
  );
}
