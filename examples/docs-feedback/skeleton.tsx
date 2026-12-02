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
    <div lang="fa" dir="rtl" data-example="skeleton" data-demo="skeleton" data-state={loading ? 'loading' : 'ready'}>
      <style>{exampleStyles}</style>
      <Button variant="secondary" size="lg" data-action="toggle" onClick={() => setLoading(value => !value)}>
        {loading ? 'نمایش اطلاعات دریافت‌شده' : 'بارگیری دوبارهٔ نمونه'}
      </Button>
      <div data-panel>
        <strong>اطلاعات ارسال سفارش <bdi>۱۰۴۲</bdi></strong>
        <div className="shipment-content" aria-busy={loading}>
          <div className="shipment-summary">
            {loading ? <BaftSkeleton variant="avatar" /> : <span className="shipment-avatar" role="img" aria-label="گروه ارسال تهران">ت</span>}
            {loading ? <BaftSkeleton variant="text" lines={3} /> : (
              <dl>
                <div><dt>مبدأ:</dt><dd>انبار تهران</dd></div>
                <div><dt>بسته‌ها:</dt><dd>۳ بسته کاغذ</dd></div>
                <div><dt>زمان تحویل:</dt><dd>۱۴ تا ۱۶</dd></div>
              </dl>
            )}
          </div>
          <div className="shipment-media">
            {loading ? <BaftSkeleton variant="media" /> : (
              <div className="shipment-label"><span>برچسب مقصد</span><strong>تهران، ونک</strong></div>
            )}
          </div>
        </div>
      </div>
      <p className="bf-support" role="status">{loading ? 'در حال دریافت اطلاعات ارسال…' : 'اطلاعات ارسال آماده است.'}</p>
    </div>
  );
}
