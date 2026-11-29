import {useEffect, useRef, useState} from 'react';
import {Button, DataState} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

type State = 'ready' | 'loading' | 'empty' | 'error';

const states = [
  {value: 'ready', label: 'آماده'},
  {value: 'loading', label: 'در حال دریافت'},
  {value: 'empty', label: 'بدون نتیجه'},
  {value: 'error', label: 'خطا'},
] as const;
const messages = {
  loading: {title: 'در حال دریافت گزارش ارسال', description: 'زمان تحویل و تعداد بسته‌ها از انبار دریافت می‌شود.'},
  empty: {title: 'مرسوله‌ای برای این نوبت ثبت نشده است', description: 'در گزارش اصلی می‌توانید روز یا نوبت دیگری را بررسی کنید.'},
  error: {title: 'گزارش ارسال در دسترس نیست', description: 'ارتباط با انبار قطع شده است. برای دریافت دوباره، تلاش مجدد را انتخاب کنید.'},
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
    <div lang="fa" dir="rtl" data-example="data-state" data-demo="data-state" data-state={state}>
      <style>{exampleStyles}</style>
      <div className="state-options" role="group" aria-label="وضعیت گزارش نمونه">
        {states.map(({value, label}) => (
          <Button key={value} ref={value === 'ready' ? readyButton : undefined}
            variant={state === value ? 'primary' : 'secondary'} size="lg" aria-pressed={state === value}
            data-action={value} onClick={() => setState(value)}>{label}</Button>
        ))}
      </div>
      <div data-panel>
        {state === 'ready' ? (
          <ul role="list" aria-label="مرسوله‌های نوبت بعدازظهر">
            <li>سفارش <bdi>۱۰۴۲</bdi> · ۳ بسته، تحویل ۱۴ تا ۱۶</li>
            <li>سفارش <bdi>۱۰۴۳</bdi> · ۱ بسته، در انتظار تأیید نشانی</li>
          </ul>
        ) : (
          <DataState state={state} stateTitle={messages[state].title} description={messages[state].description}
            onRetry={state === 'error' ? retry : undefined} />
        )}
      </div>
      <p className="bf-support" role="status">{state === 'ready' ? 'گزارش نمونه آماده است.' :
        state === 'loading' ? 'درخواست گزارش نمونه در جریان است.' : ''}</p>
    </div>
  );
}
