import {useState} from 'react';
import {BaftPasswordInput} from '../../react';
import '../../styles/tokens.css';
import '../../styles/entry-controls.css';

export function PasswordInputDemo() {
  const [value, setValue] = useState('');
  return <div lang="en" dir="ltr">
    <BaftPasswordInput label="Password" hint="Use the button to show or hide your password." locale="en"
      value={value} onValueChange={setValue} autoComplete="new-password"/>
  </div>;
}
