import {useState} from 'react';
import {BaftBulkActionBar} from '../../react';
import '../../styles/tokens.css';
import '../../styles/action-bar.css';
import '../../styles/selection-highlights.css';

export function BulkActionBarDemo() {
  const [count, setCount] = useState(2);
  const [message, setMessage] = useState('');
  return <div lang="en" dir="ltr" data-example="bulk-action-bar">
    <BaftBulkActionBar selectedCount={count} totalCount={5} locale="en"
      actions={[{id: 'archive', label: 'Archive', tone: 'primary'}]}
      onAction={() => setMessage('Archive requested')} onClear={() => {setCount(0); setMessage('');}}/>
    {message && <p role="status">{message}</p>}
  </div>;
}
