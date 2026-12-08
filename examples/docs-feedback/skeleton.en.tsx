import {useState} from 'react';
import {BaftSkeleton, Button} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/skeleton.css';

const exampleStyles = `
  [data-demo="skeleton"] [data-panel] {
    min-inline-size: 0; margin-block: var(--ui-space-3); padding: var(--ui-space-3);
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
    background: var(--ui-surface); overflow-wrap: anywhere;
  }
  [data-demo="skeleton"] .shipment-content { display: grid; gap: var(--ui-space-3); margin-block-start: var(--ui-space-2); }
  [data-demo="skeleton"] .shipment-summary { display: grid; grid-template-columns: min(100%, var(--ui-control-main, 2.5rem)) minmax(0, 1fr); align-items: start; gap: var(--ui-space-2); min-block-size: 5rem; }
  [data-demo="skeleton"] .shipment-avatar { display: grid; place-items: center; inline-size: min(100%, var(--ui-control-main, 2.5rem)); aspect-ratio: 1; border-radius: 50%; background: var(--ui-surface-muted); }
  [data-demo="skeleton"] .shipment-media { inline-size: min(100%, 16rem); }
  [data-demo="skeleton"] .shipment-label { display: grid; place-content: center; text-align: center; aspect-ratio: 16 / 9; background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }
  [data-demo="skeleton"] dl { margin: 0; }
  [data-demo="skeleton"] dl > div { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-2); }
  [data-demo="skeleton"] dd { margin: 0; font-weight: 600; }
`;

export function SkeletonDemo() {
  const [loading, setLoading] = useState(true);

  return (
    <div lang="en" dir="ltr" data-example="skeleton" data-demo="skeleton" data-state={loading ? 'loading' : 'ready'}>
      <style>{exampleStyles}</style>
      <Button variant="secondary" size="lg" data-action="toggle" onClick={() => setLoading(value => !value)}>
        {loading ? 'Show loaded information' : 'Reload sample'}
      </Button>
      <div data-panel>
        <strong>Shipping information for order <bdi>1042</bdi></strong>
        <div className="shipment-content" aria-busy={loading}>
          <div className="shipment-summary">
            {loading ? <BaftSkeleton variant="avatar" /> : <span className="shipment-avatar" role="img" aria-label="Tehran shipping team">T</span>}
            {loading ? <BaftSkeleton variant="text" lines={3} /> : (
              <dl>
                <div><dt>Origin:</dt><dd>Tehran warehouse</dd></div>
                <div><dt>Packages:</dt><dd>3 packs of paper</dd></div>
                <div><dt>Delivery window:</dt><dd>14:00–16:00</dd></div>
              </dl>
            )}
          </div>
          <div className="shipment-media">
            {loading ? <BaftSkeleton variant="media" /> : (
              <div className="shipment-label"><span>Destination label</span><strong>Vanak, Tehran</strong></div>
            )}
          </div>
        </div>
      </div>
      <p className="bf-support" role="status">{loading ? 'Loading shipping information…' : 'Shipping information is ready.'}</p>
    </div>
  );
}
