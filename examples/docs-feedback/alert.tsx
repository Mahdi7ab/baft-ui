import {useState} from 'react';
import {BaftAlert} from '../../react';
import '../../styles/tokens.css';
import '../../styles/extra-components.css';

export function AlertDemo() {
  const [visible, setVisible] = useState(true);
  return <div lang="fa" dir="rtl" data-example="alert">{visible ? <BaftAlert title="ارسال با تأخیر" message="زمان تخمینی توسط پیک به‌روز می‌شود." tone="warning"
    dismissLabel="بستن" onDismiss={() => setVisible(false)}/> : null}</div>;
}
