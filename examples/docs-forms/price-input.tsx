import {useState} from 'react';
import {FormField, PriceInput} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

export default function PriceInputExample() {
  const [amount, setAmount] = useState<number | null>(1250000);

  return (
    <div lang="fa" dir="rtl">
      <FormField label="مبلغ سفارش" hint="مبلغ را به تومان و بدون علامت منفی وارد کنید.">
        {attrs => <PriceInput {...attrs} className="bf-input" dir="ltr"
          value={amount} onValueChange={setAmount} />}
      </FormField>
      <p role="status">مقدار مدل: <code dir="ltr">{amount ?? 'null'}</code></p>
    </div>
  );
}
