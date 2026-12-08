import {useState} from 'react';
import {Button, PlatformAdminPageShell} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/pattern-admin.css';

const title = 'Manage order shipments';
const shipments = [
  {id: '1042', city: 'Tehran', recipient: 'Maryam Kiani', ready: true},
  {id: '1045', city: 'Rasht', recipient: 'Ali Rezaei', ready: false},
  {id: '1048', city: 'Shiraz', recipient: 'Sara Mohammadi', ready: true},
];
const digits = new Intl.NumberFormat('en');

const exampleStyles = `
  [data-example='platform-admin-page-shell'] .docs-admin-header-option {
    display: flex; align-items: center; gap: var(--ui-space-2); width: fit-content;
    min-block-size: var(--ui-control-touch); margin-block-end: var(--ui-space-3); cursor: pointer;
  }
  [data-example='platform-admin-page-shell'] .docs-admin-header-option input {
    margin: 0; accent-color: var(--ui-primary);
  }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin {
    margin: 0; border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md);
  }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin header { margin-block-end: var(--ui-space-4); }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin header > div { min-inline-size: 0; }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin h1 { font-size: var(--ui-font-lg); }
  [data-example='platform-admin-page-shell'] .baft-pattern-admin svg { display: block; color: var(--ui-info); }
  [data-example='platform-admin-page-shell'] button[aria-pressed='true'] {
    background: var(--ui-info-surface); color: var(--ui-info); border-color: currentColor;
  }
  [data-example='platform-admin-page-shell'] .docs-admin-count { margin: 0 0 var(--ui-space-2); color: var(--ui-text-muted); }
  [data-example='platform-admin-page-shell'] .docs-admin-orders { margin: 0; padding: 0; list-style: none; }
  [data-example='platform-admin-page-shell'] .docs-admin-orders li { border-block-start: 1px solid var(--ui-border); }
  [data-example='platform-admin-page-shell'] summary {
    min-block-size: var(--ui-control-touch); align-content: center; padding-block: var(--ui-space-2); cursor: pointer;
  }
  [data-example='platform-admin-page-shell'] summary:hover { text-decoration: underline; }
  [data-example='platform-admin-page-shell'] summary span { color: var(--ui-text-muted); }
  [data-example='platform-admin-page-shell'] details p { margin: 0 0 var(--ui-space-3); }
  [data-example='platform-admin-page-shell'] :is(input, summary):focus-visible {
    outline: 2px solid var(--ui-primary); outline-offset: 2px;
  }
`;

export function PlatformAdminPageShellDemo() {
  const [showHeader, setShowHeader] = useState(true);
  const [readyOnly, setReadyOnly] = useState(false);
  const visibleShipments = readyOnly ? shipments.filter(shipment => shipment.ready) : shipments;

  return (
    <div lang="en" dir="ltr" data-example="platform-admin-page-shell">
      <style>{exampleStyles}</style>
      <label className="docs-admin-header-option">
        <input type="checkbox" checked={showHeader} onChange={event => {
          setShowHeader(event.currentTarget.checked);
          setReadyOnly(false);
        }} />
        Show page header
      </label>
      <PlatformAdminPageShell title={title} eyebrow="" description="Check destinations and package status for this shift."
        showHeader={showHeader}
        icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" focusable="false">
          <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zm0 0 9 4.5 9-4.5M12 12v9M7.5 5.25l9 4.5" />
        </svg>}
        actions={<Button variant="secondary" size="lg" aria-pressed={readyOnly} onClick={() => setReadyOnly(value => !value)}>
          Ready to ship only
        </Button>}>
        {!showHeader && <h3>{title}</h3>}
        <p className="docs-admin-count" role="status">{digits.format(visibleShipments.length)} orders in the list</p>
        <ul className="docs-admin-orders" aria-label="Orders in this shift" role="list">
          {visibleShipments.map(({id, city, recipient, ready}) => (
            <li key={id}>
              <details>
                <summary>Order <bdi>{id}</bdi>, {city}; <span>{ready ? 'Ready to ship' : 'Packing in progress'}</span></summary>
                <p>Recipient: {recipient}</p>
              </details>
            </li>
          ))}
        </ul>
      </PlatformAdminPageShell>
    </div>
  );
}
