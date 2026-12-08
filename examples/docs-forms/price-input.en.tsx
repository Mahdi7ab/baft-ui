import {useState} from 'react';
import {FormField, PriceInput} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

export default function PriceInputExample() {
  const [amount, setAmount] = useState<number | null>(1250000);

  return (
    <div lang="en" dir="ltr">
      <FormField label="Order amount (tomans)" hint="Enter a nonnegative amount in tomans.">
        {attrs => <PriceInput {...attrs} className="bf-input" dir="ltr"
          value={amount} onValueChange={setAmount} />}
      </FormField>
      <p role="status">Model value: <code dir="ltr">{amount ?? 'null'}</code></p>
    </div>
  );
}
