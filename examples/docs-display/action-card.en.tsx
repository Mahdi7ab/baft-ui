import {useState} from 'react';
import {ActionCard} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

const number = new Intl.NumberFormat('en-US');

export function ActionCardDemo() {
  const [checks, setChecks] = useState(0);

  return (
    <div lang="en" dir="ltr" data-example="action-card" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>
      <ActionCard
        title="Check whether order 1042 is ready for afternoon pickup"
        description="Select this card to check three packages of paper. The check uses sample data: it does not book a courier or change the order status."
        onActivate={() => setChecks(count => count + 1)}
      />
      <p role="status" style={{margin: 'var(--ui-space-3) 0 0', color: 'var(--ui-text-muted)'}}>
        {checks === 0 ? 'No check has been run yet.' : `All three packages are ready. Checks run: ${number.format(checks)}`}
      </p>
    </div>
  );
}
