import {useState} from 'react';
import {BaftChecklist, type BaftChecklistItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/checklist.css';

const items: readonly BaftChecklistItem[] = [
  {
    "id": "address",
    "label": "بررسی نشانی"
  },
  {
    "id": "pack",
    "label": "بسته‌بندی کالاها"
  },
  {
    "id": "ship",
    "label": "ارسال"
  }
];

export default function ChecklistExample() {
  const [checkedIds, setCheckedIds] = useState<string[]>(['address']);
  return <BaftChecklist label="آماده‌سازی سفارش" locale="fa" dir="rtl" items={items} checkedIds={checkedIds} onCheckedChange={setCheckedIds}/>;
}
