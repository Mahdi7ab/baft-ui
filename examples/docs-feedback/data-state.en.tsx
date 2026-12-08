import {useEffect, useRef, useState} from 'react';
import {Button, DataState} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

type State = 'ready' | 'loading' | 'empty' | 'error';

const states = [
  {value: 'ready', label: 'Ready'},
  {value: 'loading', label: 'Loading'},
  {value: 'empty', label: 'No results'},
  {value: 'error', label: 'Error'},
] as const;
const messages = {
  loading: {title: 'Loading shipment report', description: 'Getting delivery times and package counts from the warehouse.'},
  empty: {title: 'No shipments are scheduled for this shift', description: 'Check another day or shift in the full report.'},
  error: {title: 'Shipment report unavailable', description: 'The warehouse connection was lost. Select Retry to load the report again.'},
};

const exampleStyles = `
  [data-demo="data-state"] .state-options { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }
  [data-demo="data-state"] [data-panel] { min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere; }
  [data-demo="data-state"] ul {
    list-style: none; margin: 0; padding: 0;
  }
  [data-demo="data-state"] li { padding-block: var(--ui-space-2); text-wrap: pretty; }
  [data-demo="data-state"] li + li { border-block-start: 1px solid var(--ui-border); }
`;

export function DataStateDemo() {
  const [state, setState] = useState<State>('ready');
  const readyButton = useRef<HTMLButtonElement>(null);
  const restoringFromRetry = useRef(false);

  useEffect(() => {
    if (state !== 'ready' || !restoringFromRetry.current) return;
    restoringFromRetry.current = false;
    readyButton.current?.focus();
  }, [state]);

  function retry() {
    // Simulate a successful retry; move focus because the retry button no longer exists.
    restoringFromRetry.current = true;
    setState('ready');
  }

  return (
    <div lang="en" dir="ltr" data-example="data-state" data-demo="data-state" data-state={state}>
      <style>{exampleStyles}</style>
      <div className="state-options" role="group" aria-label="Sample report state">
        {states.map(({value, label}) => (
          <Button key={value} ref={value === 'ready' ? readyButton : undefined}
            variant={state === value ? 'primary' : 'secondary'} size="lg" aria-pressed={state === value}
            data-action={value} onClick={() => setState(value)}>{label}</Button>
        ))}
      </div>
      <div data-panel>
        {state === 'ready' ? (
          <ul role="list" aria-label="Afternoon shipments">
            <li>Order <bdi>1042</bdi> · 3 packages, delivery 14:00–16:00</li>
            <li>Order <bdi>1043</bdi> · 1 package, awaiting address confirmation</li>
          </ul>
        ) : (
          <DataState state={state} stateTitle={messages[state].title} description={messages[state].description}
            retryLabel="Retry" onRetry={state === 'error' ? retry : undefined} />
        )}
      </div>
      <p className="bf-support" role="status">{state === 'ready' ? 'The sample report is ready.' :
        state === 'loading' ? 'The sample report is loading.' : ''}</p>
    </div>
  );
}
