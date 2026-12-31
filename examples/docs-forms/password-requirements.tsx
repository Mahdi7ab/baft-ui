import {useId, useState} from 'react';
import {BaftPasswordInput, BaftPasswordRequirements} from '../../react';
import '../../styles/tokens.css';
import '../../styles/entry-controls.css';
import '../../styles/password-requirements.css';

export default function PasswordRequirementsExample() {
  const [password, setPassword] = useState('');
  const id = useId();
  return <div lang="fa" dir="rtl">
    <BaftPasswordInput label="رمز عبور" locale="fa" autoComplete="new-password" describedBy={id}
      value={password} onValueChange={setPassword}/>
    <BaftPasswordRequirements value={password} policy={{minLength: 10, requireNumber: true}} descriptionId={id} locale="fa"/>
  </div>;
}
