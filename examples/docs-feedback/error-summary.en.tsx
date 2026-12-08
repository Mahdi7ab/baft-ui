import {useEffect, useId, useRef, useState, type FormEvent} from 'react';
import {BaftErrorSummary, Button, Input, type BaftErrorSummaryItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/error-summary.css';

type Field = 'phone' | 'address';
const fields = ['phone', 'address'] as const;

function validate(field: Field, value: string) {
  const text = value.trim();
  if (field === 'address') return text ? '' : 'Enter the delivery address.';
  if (!text) return 'Enter a mobile number.';
  // Normalize Persian and Arabic-Indic digits without changing the user's input.
  const digits = text.replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) - (digit >= '۰' ? 0x06f0 : 0x0660)));
  return /^09[0-9]{9}$/.test(digits) ? '' : 'The mobile number must have 11 digits and start with 09.';
}

const exampleStyles = `
  [data-example="error-summary"] {
    display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--ui-space-3);
    max-inline-size: 34rem; overflow-wrap: anywhere;
  }
  [data-example="error-summary"] :is(p, .bf-error-summary) { margin: 0; }
  [data-example="error-summary"] .bf-error-summary__action { min-block-size: var(--ui-control-touch); }
  [data-example="error-summary"] .demo-error-field p { color: var(--ui-text-muted); font-size: 0.875rem; }
  [data-example="error-summary"] label { font-weight: 600; }
  [data-example="error-summary"] .demo-error-field [data-field-error] { color: var(--ui-danger); }
  [data-example="error-summary"] [data-error-result] { color: var(--ui-text-muted); }
  [data-example="error-summary"] [data-error-result]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
  [data-example="error-summary"] [data-error-submit] { justify-self: start; }
`;

export function ErrorSummaryDemo() {
  const id = useId();
  const ids = {phone: `${id}-phone`, address: `${id}-address`};
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<Field, string>>({phone: '', address: ''});
  const [invalidSubmissions, setInvalidSubmissions] = useState(0);
  const [saved, setSaved] = useState(false);
  const items: BaftErrorSummaryItem[] = fields.flatMap(field =>
    errors[field] ? [{fieldId: ids[field], message: errors[field]}] : []);

  useEffect(() => {
    // Move focus on every failed submit, even if the same summary is already visible.
    if (invalidSubmissions) form.current?.querySelector<HTMLElement>('.bf-error-summary')?.focus();
  }, [invalidSubmissions]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = {phone: validate('phone', String(data.get('phone') ?? '')),
      address: validate('address', String(data.get('address') ?? ''))};
    const valid = !next.phone && !next.address;
    setErrors(next);
    setSaved(valid);
    if (!valid) setInvalidSubmissions(count => count + 1);
  }

  function updateField(field: Field, value: string) {
    setSaved(false);
    const message = validate(field, value);
    if (errors[field] && errors[field] !== message) setErrors(previous => ({...previous, [field]: message}));
  }

  return (
    <form ref={form} lang="en" dir="ltr" data-example="error-summary" noValidate onSubmit={submit}>
      <style>{exampleStyles}</style>
      <p>Complete both fields to save the shipping address.</p>
      <BaftErrorSummary heading="Fix the form errors" errors={items} />
      <div className="bf-field demo-error-field">
        <label htmlFor={ids.phone}>Recipient mobile number</label>
        <Input id={ids.phone} data-error-field="phone" name="phone" type="tel" dir="ltr" required controlSize="lg"
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? `${ids.phone}-error ${ids.phone}-hint` : `${ids.phone}-hint`}
          onChange={event => updateField('phone', event.currentTarget.value)} />
        {errors.phone && <p id={`${ids.phone}-error`} data-field-error>{errors.phone}</p>}
        <p id={`${ids.phone}-hint`}>For example, 09123456789</p>
      </div>
      <div className="bf-field demo-error-field">
        <label htmlFor={ids.address}>Delivery address</label>
        <Input id={ids.address} data-error-field="address" name="address" type="text" dir="auto" required controlSize="lg"
          aria-invalid={errors.address ? true : undefined}
          aria-describedby={errors.address ? `${ids.address}-error` : undefined}
          onChange={event => updateField('address', event.currentTarget.value)} />
        {errors.address && <p id={`${ids.address}-error`} data-field-error>{errors.address}</p>}
      </div>
      <Button type="submit" size="lg" data-error-submit>Save shipping address</Button>
      <p role="status" data-error-result>{saved ? 'The shipping address was saved in this example.' : ''}</p>
    </form>
  );
}
