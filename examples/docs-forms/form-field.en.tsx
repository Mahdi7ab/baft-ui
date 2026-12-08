import {useId, useRef, useState, type FormEvent} from 'react';
import {Button, FormField, Input} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

export default function FormFieldExample() {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [submittedCode, setSubmittedCode] = useState('');

  function updateCode(value: string) {
    setCode(value);
    setSubmittedCode('');
    if (value.trim()) setError('');
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = code.trim();
    setSubmittedCode(value);
    setError(value ? '' : 'Enter the order code.');
    if (!value) input.current?.focus();
  }

  return (
    <form lang="en" dir="ltr" noValidate onSubmit={submit} style={{display: 'grid', gap: 'var(--ui-space-3)'}}>
      <FormField
        id={id}
        label="Order code"
        hint="For example, AB-1024. The code is required when you submit."
        required
        error={error}
      >
        {attrs => <Input {...attrs} ref={input} type="text" dir="auto" value={code}
          onChange={event => updateCode(event.currentTarget.value)} />}
      </FormField>
      <Button type="submit" style={{justifySelf: 'start'}}>Check code</Button>
      <div role="status">
        {submittedCode && <>Code entered: <bdi>{submittedCode}</bdi></>}
      </div>
    </form>
  );
}
