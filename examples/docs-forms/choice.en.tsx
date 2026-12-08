import {useState} from 'react';
import {Choice} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

export default function ChoiceExample() {
  const [checked, setChecked] = useState(false);

  return (
    <div lang="en" dir="ltr">
      <label>
        <Choice type="checkbox" checked={checked} onChange={event => setChecked(event.currentTarget.checked)} />{' '}
        Receive order notifications
      </label>
      <p role="status">{checked ? 'Order notifications are on.' : 'Order notifications are off.'}</p>
    </div>
  );
}
