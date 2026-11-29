import {useState, type FormEvent} from 'react';
import {Button, FormField, Input} from '../react';
import '../styles/tokens.css';
import '../styles/react.css';

export default function FirstOrderForm() {
  const [orderNumber, setOrderNumber] = useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setOrderNumber(String(data.get('orderNumber') ?? ''));
  }

  return (
    <form onSubmit={submit}>
      <FormField label="شمارهٔ سفارش" hint="مثلاً ۱۰۲۴" required>
        {attrs => <Input {...attrs} name="orderNumber" inputMode="numeric" />}
      </FormField>
      <Button type="submit">نمایش شماره</Button>
      <p role="status">
        {orderNumber && <>شمارهٔ واردشده: <bdi>{orderNumber}</bdi></>}
      </p>
    </form>
  );
}
