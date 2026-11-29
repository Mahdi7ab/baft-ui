import {useState} from 'react';
import {Choice} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

export default function ChoiceExample() {
  const [checked, setChecked] = useState(false);

  return (
    <div lang="fa" dir="rtl">
      <label>
        <Choice type="checkbox" checked={checked} onChange={event => setChecked(event.currentTarget.checked)} />{' '}
        دریافت اعلان سفارش
      </label>
      <p role="status">{checked ? 'اعلان سفارش روشن است.' : 'اعلان سفارش خاموش است.'}</p>
    </div>
  );
}
