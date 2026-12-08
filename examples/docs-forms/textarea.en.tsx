import {useId, useState} from 'react';
import {Textarea} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

const maxLength = 120;

export default function TextareaExample() {
  const id = useId();
  const [note, setNote] = useState('');

  return (
    <div lang="en" dir="ltr">
      <label htmlFor={id}>Order note</label>
      <Textarea
        id={id}
        aria-describedby={`${id}-count`}
        rows={3}
        maxLength={maxLength}
        value={note}
        onChange={event => setNote(event.currentTarget.value)}
      />
      <p id={`${id}-count`} role="status">
        Characters: {note.length.toLocaleString('en-US')} of {maxLength.toLocaleString('en-US')}
      </p>
    </div>
  );
}
