import {BaftCopyField} from '../../react';
import '../../styles/tokens.css';
import '../../styles/copy-field.css';

export function CopyFieldDemo() {
  return <div lang="fa" dir="rtl" data-example="copy-field">
    <BaftCopyField label="شناسهٔ سفارش" value="ORD-1042" locale="fa"/>
  </div>;
}
