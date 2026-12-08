import {useState} from 'react';
import {BaftLoadingBar, Button} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/shell.css';

const exampleStyles = `
  [data-demo="loading-bar"] [data-panel] {
    min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
    background: var(--ui-surface);
  }
  [data-demo="loading-bar"] fieldset[data-panel] {
    display: grid; gap: var(--ui-space-3); padding: var(--ui-space-4); margin-inline: 0;
  }
  [data-demo="loading-bar"] fieldset[data-panel] legend { padding-inline: var(--ui-space-2); }
  [data-demo="loading-bar"] fieldset[data-panel] button { justify-self: start; max-inline-size: 100%; }
  [data-demo="loading-bar"] .shipment-label, [data-demo="loading-bar"] .shipment-row {
    display: block; margin: 0; padding: var(--ui-space-2) var(--ui-space-3);
  }
  [data-demo="loading-bar"] .progress-slot {
    min-block-size: .25rem; background: var(--ui-surface-muted);
  }
`;

export function LoadingBarDemo() {
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState<number | null>(null);
  const total = 3;
  const label = 'Refreshing shipments';

  return (
    <div lang="en" dir="ltr" data-example="loading-bar" data-demo="loading-bar" data-state={loading ? 'loading' : 'idle'}>
      <style>{exampleStyles}</style>
      <Button variant="secondary" size="lg" data-action="toggle" onClick={() => setLoading(value => !value)}>
        {loading ? 'Finish sample refresh' : 'Refresh sample list'}
      </Button>
      <div data-panel>
        <strong className="shipment-label">Afternoon shipments</strong>
        <div className="progress-slot">{loading && <BaftLoadingBar label={label} />}</div>
        <p className="shipment-row" aria-busy={loading}>Order <bdi>1042</bdi> · three packages ready to ship</p>
      </div>
      <p className="bf-support" role="status">{loading ? `${label}…` : 'The shipment list is ready.'}</p>
      <fieldset data-panel>
        <legend>Register three shipments and track progress</legend>
        <Button variant="secondary" data-action="advance" onClick={() => setCompleted(count => count === null || count === total ? 0 : count + 1)}>
          {completed === null ? 'Start registering shipments' : completed === total ? 'Restart registration' : 'Register one shipment'}
        </Button>
        <div className="progress-slot">{completed !== null && <BaftLoadingBar label="Shipment registration progress" value={completed} max={total} />}</div>
        <p className="bf-support" role="status">{completed === null ? 'Registration has not started yet.' :
          `${completed.toLocaleString('en')} of ${total.toLocaleString('en')} shipments registered.`}</p>
      </fieldset>
    </div>
  );
}
