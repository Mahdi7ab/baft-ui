import {useId, useState} from 'react';
import {Textarea} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

const maxLength = 120;

export default function TextareaExample() {
  const id = useId();
  const [note, setNote] = useState('');

  return (
    <div lang="fa" dir="rtl">
      <label htmlFor={id}>یادداشت سفارش</label>
      <Textarea
        id={id}
        aria-describedby={`${id}-count`}
        rows={3}
        maxLength={maxLength}
        value={note}
        onChange={event => setNote(event.currentTarget.value)}
      />
      <p id={`${id}-count`} role="status">
        تعداد نویسه‌ها: {note.length.toLocaleString('fa')} از {maxLength.toLocaleString('fa')}
      </p>
    </div>
  );
}
