import {useState} from 'react';
import {BaftAlert} from '../../react';
import '../../styles/tokens.css';
import '../../styles/extra-components.css';

export function AlertDemo() {
  const [visible, setVisible] = useState(true);
  return <div lang="en" dir="ltr" data-example="alert">{visible ? <BaftAlert title="Shipping delayed" message="The carrier will update the estimate." tone="warning"
    dismissLabel="Close" onDismiss={() => setVisible(false)}/> : null}</div>;
}
