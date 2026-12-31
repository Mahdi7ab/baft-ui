import {BaftCopyField} from '../../react';
import '../../styles/tokens.css';
import '../../styles/copy-field.css';

export function CopyFieldDemo() {
  return <div lang="en" dir="ltr" data-example="copy-field">
    <BaftCopyField label="Order ID" value="ORD-1042" locale="en"/>
  </div>;
}
