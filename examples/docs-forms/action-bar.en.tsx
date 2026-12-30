import {useState} from 'react';
import {BaftActionBar, type BaftActionBarItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/action-bar.css';

const actions: BaftActionBarItem[] = [
  {id: 'save', label: 'Save', tone: 'primary'}, {id: 'cancel', label: 'Cancel'},
  {id: 'sync', label: 'Sync', busy: true},
];
export function ActionBarDemo() {
  const [last, setLast] = useState('');
  return <div lang="en" dir="ltr"><BaftActionBar actions={actions} label="Order actions" locale="en" onAction={setLast}/>
    <p role="status">{last && `Selected action: ${last}`}</p></div>;
}
