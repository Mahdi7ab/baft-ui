import {useState} from 'react';
import {BaftActionBar, type BaftActionBarItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/action-bar.css';

const actions: BaftActionBarItem[] = [
  {id: 'save', label: 'ذخیره', tone: 'primary'}, {id: 'cancel', label: 'انصراف'},
  {id: 'sync', label: 'همگام‌سازی', busy: true},
];
export function ActionBarDemo() {
  const [last, setLast] = useState('');
  return <div lang="fa" dir="rtl"><BaftActionBar actions={actions} label="عملیات سفارش" onAction={setLast}/>
    <p role="status">{last && `عملیات انتخاب‌شده: ${last}`}</p></div>;
}
