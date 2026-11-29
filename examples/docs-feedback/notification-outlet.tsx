import {useEffect, useRef, useState, type MouseEvent} from 'react';
import {BaftNotificationOutlet, BaftToastQueue, Button} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/feedback.css';

type NoticeKind = 'success' | 'warning';

const exampleStyles = `
  [data-example="notification-outlet"] {
    display: grid; gap: var(--ui-space-3); max-inline-size: 34rem; min-inline-size: 0; overflow-wrap: anywhere;
  }
  [data-example="notification-outlet"] p { margin: 0; }
  [data-example="notification-outlet"] .demo-notification-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }
  /* Keep the demo outlet in flow instead of overlaying its host page. */
  [data-example="notification-outlet"] .bf-notice-outlet {
    position: static; z-index: auto; inline-size: 100%; max-block-size: none; overflow: visible; pointer-events: auto;
  }
  [data-example="notification-outlet"] .bf-notice-outlet:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
  [data-example="notification-outlet"] .bf-notice { flex-wrap: wrap; }
  [data-example="notification-outlet"] .bf-notice > div { flex: 1 1 13rem; }
  [data-example="notification-outlet"] .bf-notice button {
    min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch);
    max-inline-size: 100%; padding-inline: var(--ui-space-2); cursor: pointer;
  }
  [data-example="notification-outlet"] .bf-notice button:last-child { margin-inline-start: auto; }
  [data-example="notification-outlet"] .bf-notice button:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
  [data-example="notification-outlet"] [role="status"] { color: var(--ui-text-muted); }
  [data-example="notification-outlet"] [role="status"]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
`;

export function NotificationOutletDemo() {
  const [queue] = useState(() => new BaftToastQueue());
  const [result, setResult] = useState('');
  const successButton = useRef<HTMLButtonElement>(null);
  const warningButton = useRef<HTMLButtonElement>(null);

  useEffect(() => () => queue.clear(), [queue]);

  function push(kind: NoticeKind) {
    setResult('');
    if (kind === 'success') {
      queue.notify('نشانی تحویل در سفارش به‌روز شد.', {variant: kind, title: 'تغییرات ذخیره شد', duration: 0});
    } else {
      queue.notify('برای فرستادن تغییرات به انبار دوباره تلاش کنید.', {
        variant: kind, title: 'همگام‌سازی انجام نشد', duration: 0,
        action: {label: 'تلاش دوباره', run: () => setResult('همگام‌سازی سفارش در تلاش دوم انجام شد.')},
      });
    }
  }

  function restoreFocusBeforeRemoval(event: MouseEvent<HTMLDivElement>) {
    // Both the action and dismiss remove their notice. Let the outlet handle the queue operation.
    const button = event.target instanceof Element ? event.target.closest('button') : null;
    const notice = button?.closest<HTMLElement>('.bf-notice');
    const root = event.currentTarget.getRootNode() as Document | ShadowRoot;
    if (notice?.contains(root.activeElement)) {
      (notice.dataset.variant === 'warning' ? warningButton : successButton).current?.focus();
    }
  }

  return (
    <div lang="fa" dir="rtl" data-example="notification-outlet">
      <style>{exampleStyles}</style>
      <p>پیام‌های ذخیره و همگام‌سازی فقط در این جایگاه نمایش داده می‌شوند.</p>
      <div className="demo-notification-actions">
        <Button ref={successButton} variant="secondary" size="lg" data-notification-push="success" onClick={() => push('success')}>
          افزودن پیام موفقیت
        </Button>
        <Button ref={warningButton} variant="secondary" size="lg" data-notification-push="warning" onClick={() => push('warning')}>
          افزودن پیام هشدار
        </Button>
      </div>
      <div onClickCapture={restoreFocusBeforeRemoval}>
        <BaftNotificationOutlet queue={queue} />
      </div>
      <p role="status" data-notification-result>{result}</p>
    </div>
  );
}
