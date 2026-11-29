import {useId, useState} from 'react';
import {Input} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

export default function InputExample() {
  const id = useId();
  const [name, setName] = useState('');

  return (
    <div lang="fa" dir="rtl">
      <label htmlFor={id}>نام گیرنده</label>
      <Input id={id} type="text" dir="auto" value={name} onChange={event => setName(event.currentTarget.value)} />
      <p role="status">نام واردشده: <bdi>{name.trim() || 'هنوز وارد نشده'}</bdi></p>
    </div>
  );
}
