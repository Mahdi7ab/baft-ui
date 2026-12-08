import {useEffect, useRef, useState} from 'react';
import {BaftNotification, Button, type BaftToastMessage} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/feedback.css';

const exampleStyles = `
  [data-example="notification"] {
    display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;
  }
  [data-example="notification"] p { margin: 0; }
  [data-example="notification"] .bf-notice { flex-wrap: wrap; }
  [data-example="notification"] .bf-notice > div { flex: 1 1 13rem; }
  [data-example="notification"] .bf-notice button {
    min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);
    max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;
  }
  [data-example="notification"] .bf-notice button:last-child { margin-inline-start: auto; }
  [data-example="notification"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
  [data-example="notification"] [data-notification-restore] { justify-self: start; }
  [data-example="notification"] [role="status"] { color: var(--ui-text-muted); }
  [data-example="notification"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
`;

export function NotificationDemo() {
  const [visible, setVisible] = useState(true);
  const [result, setResult] = useState('');
  const example = useRef<HTMLDivElement>(null);
  const restoreButton = useRef<HTMLButtonElement>(null);
  const moveFocus = useRef(false);
  const item: BaftToastMessage = {
    id: 1, variant: 'info', title: 'Order draft saved',
    message: 'It has not been sent to the warehouse yet.',
    action: {label: 'View details', run: () => setResult('You can edit the draft before sending it.')},
  };

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    const target = visible ? example.current?.querySelector<HTMLButtonElement>('.bf-notice button') : restoreButton.current;
    target?.focus();
  }, [visible]);

  function dismiss() {
    const root = example.current;
    const tree = root?.getRootNode() as Document | ShadowRoot | undefined;
    moveFocus.current = !!root?.querySelector('.bf-notice')?.contains(tree?.activeElement ?? null);
    setVisible(false);
    setResult('Notification dismissed.');
  }

  function restore(button: HTMLButtonElement) {
    moveFocus.current = button === (button.getRootNode() as Document | ShadowRoot).activeElement;
    setVisible(true);
    setResult('Draft notification restored.');
  }

  return (
    <div ref={example} lang="en" dir="ltr" data-example="notification">
      <style>{exampleStyles}</style>
      {visible ? <BaftNotification dismissLabel="Dismiss" item={item} onDismiss={dismiss} /> : (
        <Button ref={restoreButton} size="lg" variant="secondary" data-notification-restore
          onClick={event => restore(event.currentTarget)}>Restore notification</Button>
      )}
      <p role="status" data-notification-result>{result}</p>
    </div>
  );
}
