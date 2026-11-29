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
  [data-demo="skeleton"] .shipment-content { min-block-size: 5rem; margin-block-start: var(--ui-space-2); }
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
          {loading ? <BaftSkeleton lines={3} /> : (
            <dl>
              <div><dt>مبدأ:</dt><dd>انبار تهران</dd></div>
              <div><dt>بسته‌ها:</dt><dd>۳ بسته کاغذ</dd></div>
              <div><dt>زمان تحویل:</dt><dd>۱۴ تا ۱۶</dd></div>
            </dl>
          )}
        </div>
      </div>
      <p className="bf-support" role="status">{loading ? 'در حال دریافت اطلاعات ارسال…' : 'اطلاعات ارسال آماده است.'}</p>
    </div>
  );
}
