import {BaftKeyHint} from '../../react';
import '../../styles/tokens.css';
import '../../styles/indicators.css';

const shortcuts = [
  {label: 'Save order draft', keys: ['Ctrl', 'S']},
  {label: 'Search archived orders and shipments', keys: ['Ctrl', 'Shift', 'F']},
  {label: 'Close the search window', keys: ['Esc']},
];

export function KeyHintDemo() {
  return (
    <div lang="en" dir="ltr" data-example="key-hint">
      <p>These shortcuts are for working with orders. Pressing them in this example does not run a command.</p>
      <ul style={{display: 'grid', gap: 'var(--ui-space-2)', paddingInlineStart: 'var(--ui-space-6)'}}>
        {shortcuts.map(({label, keys}) => <li key={label}><BaftKeyHint label={label} keys={keys} /></li>)}
      </ul>
    </div>
  );
}
