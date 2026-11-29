import {useState} from 'react';
import {BaftBusyIndicator, Button} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/feedback.css';

const exampleStyles = `
  [data-demo="busy-indicator"] [data-panel] {
    min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
    background: var(--ui-surface);
  }
  [data-demo="busy-indicator"] .shipment-actions { padding: var(--ui-space-3) var(--ui-space-4); }
  [data-demo="busy-indicator"] .shipment-actions p { margin: 0 0 var(--ui-space-2); }
`;

export function BusyIndicatorDemo() {
  const [busy, setBusy] = useState(false);
  const [checked, setChecked] = useState(false);

  return (
    <div lang="fa" dir="rtl" data-example="busy-indicator" data-demo="busy-indicator" data-state={busy ? 'busy' : 'idle'}>
      <style>{exampleStyles}</style>
      <Button variant="secondary" size="lg" data-action="toggle" onClick={event => {
        // Keep focus outside the region before it becomes inert.
        event.currentTarget.focus();
        setBusy(value => !value);
      }}>
        {busy ? 'پایان پردازش نمونه' : 'شروع پردازش نمونه'}
      </Button>
      <div data-panel>
        <BaftBusyIndicator busy={busy} label="در حال آماده‌سازی برچسب‌ها…">
          <div className="shipment-actions">
            <p>بسته‌های سفارش <bdi>۱۰۴۲</bdi></p>
            <Button variant="secondary" size="lg" data-action="check" onClick={() => setChecked(true)}>
              بررسی بسته‌ها
            </Button>
          </div>
        </BaftBusyIndicator>
      </div>
      <p className="bf-support" role="status">
        {checked ? 'هر سه بسته آمادهٔ تحویل به پیک‌اند.' : 'این بررسی فقط روی سفارش نمونه انجام می‌شود.'}
      </p>
    </div>
  );
}
