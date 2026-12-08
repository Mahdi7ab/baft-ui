import {useId, useState} from 'react';
import {Input} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

export default function InputExample() {
  const id = useId();
  const [name, setName] = useState('');

  return (
    <div lang="en" dir="ltr">
      <label htmlFor={id}>Recipient name</label>
      <Input id={id} type="text" dir="auto" value={name} onChange={event => setName(event.currentTarget.value)} />
      <p role="status">Name entered: <bdi>{name.trim() || 'Not entered yet'}</bdi></p>
    </div>
  );
}
