import {useState} from 'react';
import {BaftTransferList, type BaftTransferOption} from '../../react';
import '../../styles/tokens.css';
import '../../styles/transfer-list.css';

const options: readonly BaftTransferOption[] = [
  {
    "id": "sara",
    "label": "Sara Ahmadi"
  },
  {
    "id": "amir",
    "label": "Amir Karimi"
  },
  {
    "id": "mina",
    "label": "Mina Rahimi"
  }
];

export function TransferListDemo() {
  const [value, setValue] = useState(['sara']);
  return <div lang="en" dir="ltr">
    <BaftTransferList label="Team members" options={options} value={value} onChange={setValue} locale="en"/>
  </div>;
}
