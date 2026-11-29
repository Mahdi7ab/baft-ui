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
  [data-demo="loading-bar"] .shipment-label, [data-demo="loading-bar"] .shipment-row {
    display: block; margin: 0; padding: var(--ui-space-2) var(--ui-space-3);
  }
  [data-demo="loading-bar"] .progress-slot {
    min-block-size: .25rem; background: var(--ui-surface-muted);
  }
`;

export function LoadingBarDemo() {
  const [loading, setLoading] = useState(false);
  const label = 'در حال تازه‌سازی فهرست مرسوله‌ها';

  return (
    <div lang="fa" dir="rtl" data-example="loading-bar" data-demo="loading-bar" data-state={loading ? 'loading' : 'idle'}>
      <style>{exampleStyles}</style>
      <Button variant="secondary" size="lg" data-action="toggle" onClick={() => setLoading(value => !value)}>
        {loading ? 'پایان تازه‌سازی نمونه' : 'تازه‌سازی فهرست نمونه'}
      </Button>
      <div data-panel>
        <strong className="shipment-label">مرسوله‌های نوبت بعدازظهر</strong>
        <div className="progress-slot">{loading && <BaftLoadingBar label={label} />}</div>
        <p className="shipment-row" aria-busy={loading}>سفارش <bdi>۱۰۴۲</bdi> · سه بسته آمادهٔ ارسال</p>
      </div>
      <p className="bf-support" role="status">{loading ? `${label}…` : 'فهرست مرسوله‌ها آماده است.'}</p>
    </div>
  );
}
