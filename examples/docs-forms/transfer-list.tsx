import {useState} from 'react';
import {BaftTransferList, type BaftTransferOption} from '../../react';
import '../../styles/tokens.css';
import '../../styles/transfer-list.css';

const options: readonly BaftTransferOption[] = [
  {
    "id": "sara",
    "label": "سارا احمدی"
  },
  {
    "id": "amir",
    "label": "امیر کریمی"
  },
  {
    "id": "mina",
    "label": "مینا رحیمی"
  }
];

export function TransferListDemo() {
  const [value, setValue] = useState(['sara']);
  return <div lang="fa" dir="rtl">
    <BaftTransferList label="اعضای تیم" options={options} value={value} onChange={setValue} locale="fa"/>
  </div>;
}
