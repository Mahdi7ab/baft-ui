import {useState} from 'react';
import {BaftActionMenu, type BaftMenuAction} from '../../react';
import '../../styles/tokens.css';
import '../../styles/action-menu.css';

const actions: readonly BaftMenuAction[] = [
  {
    "id": "view",
    "label": "View details"
  },
  {
    "id": "rename",
    "label": "Rename"
  },
  {
    "id": "archive",
    "label": "Archive",
    "disabled": true
  },
  {
    "id": "delete",
    "label": "Delete",
    "danger": true
  }
];

export function ActionMenuDemo() {
  const [selection, setSelection] = useState('');
  return <div lang="en" dir="ltr">
    <BaftActionMenu label="Warehouse actions" actions={actions} onAction={setSelection}/>
    <p role="status">{actions.find(action => action.id === selection)?.label ?? 'No action selected'}</p>
  </div>;
}
