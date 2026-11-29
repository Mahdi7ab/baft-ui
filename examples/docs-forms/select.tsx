import {useId, useState} from 'react';
import {Select} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

export default function SelectExample() {
  const id = useId();
  const [method, setMethod] = useState('normal');

  return (
    <div lang="fa" dir="rtl">
      <label htmlFor={id}>روش ارسال</label>
      <Select id={id} value={method} onChange={event => setMethod(event.currentTarget.value)}>
        <option value="normal">ارسال عادی</option>
        <option value="express">ارسال سریع</option>
      </Select>
      <p role="status">روش انتخاب‌شده: {method === 'express' ? 'ارسال سریع' : 'ارسال عادی'}</p>
    </div>
  );
}
