import {useEffect, useRef, useState} from 'react';
import {BaftChip, Button} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/fields.css';

const deliveryFilter = 'Weekday delivery after calling the recipient';

const exampleStyles = `
  [data-example="chip"] ul {
    display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2);
    margin: 0; padding: 0; list-style: none;
  }
  [data-example="chip"] li { min-inline-size: 0; max-inline-size: 100%; }
  [data-example="chip"] .bf-chip { box-sizing: border-box; max-inline-size: min(100%, 24rem); }
  [data-example="chip"] .bf-chip > span { min-inline-size: 0; }
  [data-example="chip"] .bf-chip > button {
    flex: none; min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch); cursor: pointer;
  }
  [data-example="chip"] [role="status"] { color: var(--ui-text-muted); }
`;

export function ChipDemo() {
  const [active, setActive] = useState(true);
  const example = useRef<HTMLDivElement>(null);
  const shouldMoveFocus = useRef(false);

  useEffect(() => {
    if (!shouldMoveFocus.current) return;
    shouldMoveFocus.current = false;
    example.current?.querySelector<HTMLButtonElement>('[data-chip-action] button')?.focus();
  }, [active]);

  function toggleFilter() {
    // The current action is removed; move focus to its replacement after rendering.
    shouldMoveFocus.current = true;
    setActive(visible => !visible);
  }

  return (
    <div ref={example} lang="en" dir="ltr" data-example="chip">
      <style>{exampleStyles}</style>
      <p>Active filters for the order list</p>
      <ul role="list" aria-label="Active order filters">
        <li><BaftChip locale="en" text="Tehran warehouse" tone="secondary" appearance="outlined" /></li>
        {active && <li data-chip-action><BaftChip locale="en" text={deliveryFilter} tone="info" onRemove={toggleFilter} /></li>}
      </ul>
      <p role="status">{active ? 'The delivery time filter is active.' : 'The delivery time filter was removed.'}</p>
      {!active && (
        <div data-chip-action>
          <Button type="button" variant="secondary" size="lg" onClick={toggleFilter}>
            Restore delivery time filter
          </Button>
        </div>
      )}
    </div>
  );
}
