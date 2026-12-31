import {useId, useState} from 'react';
import {BaftPasswordInput, BaftPasswordRequirements} from '../../react';
import '../../styles/tokens.css';
import '../../styles/entry-controls.css';
import '../../styles/password-requirements.css';

export default function PasswordRequirementsExample() {
  const [password, setPassword] = useState('');
  const id = useId();
  return <div lang="en" dir="ltr">
    <BaftPasswordInput label="Password" locale="en" autoComplete="new-password" describedBy={id}
      value={password} onValueChange={setPassword}/>
    <BaftPasswordRequirements value={password} policy={{minLength: 10, requireNumber: true}} descriptionId={id} locale="en"/>
  </div>;
}
