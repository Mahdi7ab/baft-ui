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
    setError(value ? '' : 'کد سفارش را وارد کنید.');
    if (!value) input.current?.focus();
  }

  return (
    <form lang="fa" dir="rtl" noValidate onSubmit={submit} style={{display: 'grid', gap: 'var(--ui-space-3)'}}>
      <FormField
        id={id}
        label="کد سفارش"
        hint="مثلاً AB-1024. خالی بودن کد هنگام ثبت بررسی می‌شود."
        required
        error={error}
      >
        {attrs => <Input {...attrs} ref={input} type="text" dir="auto" value={code}
          onChange={event => updateCode(event.currentTarget.value)} />}
      </FormField>
      <Button type="submit" style={{justifySelf: 'start'}}>بررسی کد</Button>
      <div role="status">
        {submittedCode && <>کد واردشده: <bdi>{submittedCode}</bdi></>}
      </div>
    </form>
  );
}
