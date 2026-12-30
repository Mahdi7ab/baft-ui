import {useState} from 'react';
import {BaftActionMenu, type BaftMenuAction} from '../../react';
import '../../styles/tokens.css';
import '../../styles/action-menu.css';

const actions: readonly BaftMenuAction[] = [
  {
    "id": "view",
    "label": "مشاهدهٔ جزئیات"
  },
  {
    "id": "rename",
    "label": "تغییر نام"
  },
  {
    "id": "archive",
    "label": "بایگانی",
    "disabled": true
  },
  {
    "id": "delete",
    "label": "حذف",
    "danger": true
  }
];

export function ActionMenuDemo() {
  const [selection, setSelection] = useState('');
  return <div lang="fa" dir="rtl">
    <BaftActionMenu label="عملیات انبار" actions={actions} onAction={setSelection}/>
    <p role="status">{actions.find(action => action.id === selection)?.label ?? 'هنوز عملیاتی انتخاب نشده است'}</p>
  </div>;
}
