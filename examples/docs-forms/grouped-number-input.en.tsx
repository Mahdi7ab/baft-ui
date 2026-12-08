import {useState} from 'react';
import {FormField, GroupedNumberInput} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

export default function GroupedNumberInputExample() {
  const [adjustment, setAdjustment] = useState<number | null>(-2400);

  return (
    <div lang="en" dir="ltr">
      <FormField label="Stock adjustment" hint="Enter a negative number to reduce stock.">
        {attrs => <GroupedNumberInput {...attrs} className="bf-input" dir="ltr"
          value={adjustment} onValueChange={setAdjustment} />}
      </FormField>
      <p role="status">Model value: <code dir="ltr">{adjustment ?? 'null'}</code></p>
    </div>
  );
}
