import {useState} from 'react';
import {BaftChecklist, type BaftChecklistItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/checklist.css';

const items: readonly BaftChecklistItem[] = [
  {
    "id": "address",
    "label": "Verify address"
  },
  {
    "id": "pack",
    "label": "Pack items"
  },
  {
    "id": "ship",
    "label": "Dispatch"
  }
];

export default function ChecklistExample() {
  const [checkedIds, setCheckedIds] = useState<string[]>(['address']);
  return <BaftChecklist label="Order preparation" locale="en" dir="ltr" items={items} checkedIds={checkedIds} onCheckedChange={setCheckedIds}/>;
}
