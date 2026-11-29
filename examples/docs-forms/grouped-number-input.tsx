import {useState} from 'react';
import {FormField, GroupedNumberInput} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

export default function GroupedNumberInputExample() {
  const [adjustment, setAdjustment] = useState<number | null>(-2400);

  return (
    <div lang="fa" dir="rtl">
      <FormField label="تغییر موجودی" hint="برای کاهش موجودی، عدد منفی وارد کنید.">
        {attrs => <GroupedNumberInput {...attrs} className="bf-input" dir="ltr"
          value={adjustment} onValueChange={setAdjustment} />}
      </FormField>
      <p role="status">مقدار مدل: <code dir="ltr">{adjustment ?? 'null'}</code></p>
    </div>
  );
}
