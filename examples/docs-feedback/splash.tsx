import {useState} from 'react';
import {BaftSplash, Button} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/shell.css';

const exampleStyles = `
  [data-demo="splash"] .bf-shell-splash { min-block-size: 7rem; }
  [data-demo="splash"] [data-panel] {
    min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
    border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
    background: var(--ui-surface); text-align: center;
  }
  [data-demo="splash"] .workspace {
    box-sizing: border-box; min-block-size: 7rem; display: grid; place-content: center;
    padding: var(--ui-space-3) var(--ui-space-4);
  }
`;

export function SplashDemo() {
  const [loading, setLoading] = useState(false);

  return (
    <div lang="fa" dir="rtl" data-example="splash" data-demo="splash" data-state={loading ? 'loading' : 'ready'}>
      <style>{exampleStyles}</style>
      <Button variant="secondary" size="lg" data-action={loading ? 'hide' : 'show'}
        onClick={() => setLoading(value => !value)}>
        {loading ? 'پایان راه‌اندازی نمونه' : 'نمایش صفحهٔ آغازین'}
      </Button>
      <div data-panel>
        {loading ? (
          // The library splash defaults to viewport height. Only this preview uses a shorter frame.
          <BaftSplash><strong>میز ارسال بافت</strong><span>در حال خواندن تنظیمات انبار…</span></BaftSplash>
        ) : (
          <div className="workspace">
            <strong>میز ارسال بافت</strong>
            <span>انبار تهران · نوبت بعدازظهر</span>
          </div>
        )}
      </div>
      <p className="bf-support" role="status">{loading ? 'راه‌اندازی میز ارسال آغاز شد.' : 'میز ارسال آماده است.'}</p>
    </div>
  );
}
