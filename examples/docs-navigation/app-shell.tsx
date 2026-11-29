import {useState, type MouseEvent} from 'react';
import {BaftAppShell, type BaftShellGroup} from '../../react';
import '../../styles/tokens.css';
import '../../styles/shell.css';

const views = [
  {href: '#shell-demo-overview', label: 'نمای کلی', summary: 'وضعیت شیفت صبح انبار تهران', rows: ['۶ سفارش در حال بسته‌بندی', '۳ بسته آمادهٔ تحویل به پیک']},
  {href: '#shell-demo-orders', label: 'سفارش‌ها', summary: 'آخرین سفارش‌های ثبت‌شده در این شیفت', rows: ['سفارش ۱۰۴۲، مریم کیانی؛ آمادهٔ ارسال', 'سفارش ۱۰۴۵، علی رضایی؛ در حال بسته‌بندی']},
  {href: '#shell-demo-dispatch', label: 'هماهنگی ارسال', summary: 'برنامهٔ تحویل بسته‌ها به پیک امروز', rows: ['تهران؛ ساعت ۱۴ تا ۱۶', 'کرج؛ ساعت ۱۶ تا ۱۸']},
] as const;
const groups: readonly BaftShellGroup[] = [{label: 'عملیات انبار', links: views}];

const exampleStyles = `
  .docs-app-shell-preview { container: app-shell-demo / inline-size; min-inline-size: 0; }
  .docs-app-shell-preview .bf-shell { border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md); isolation: isolate; }
  /* Light is also selectable inside an otherwise dark host. */
  .docs-app-shell-preview .bf-shell[data-theme='light'] {
    --ui-page: #f8fafc; --ui-surface: #fff; --ui-surface-muted: #f1f5f9;
    --ui-text: #172033; --ui-text-muted: #526176;
    --ui-border: #dbe3ee; --ui-border-strong: #c4d0df;
    --ui-primary: #2563eb; --ui-info: #1e40af; --ui-info-surface: #eff6ff;
  }
  .docs-app-shell-preview .bf-shell-layout { min-block-size: 15rem; }
  .docs-app-shell-preview .bf-shell-header { border-radius: var(--ui-radius-md) var(--ui-radius-md) 0 0; }
  .docs-app-shell-preview .bf-shell-side { inline-size: min(12rem, 30vw); }
  .docs-app-shell-preview .bf-shell-main { padding: var(--ui-space-4); }
  .docs-app-shell-preview .bf-shell-main:focus-visible { outline-offset: -3px; }
  .docs-app-shell-preview .bf-shell-main :is(h3, p) { margin: 0 0 var(--ui-space-2); }
  .docs-app-shell-preview .bf-shell-main p { color: var(--ui-text-muted); }
  .docs-app-shell-preview .bf-shell-main ul { margin: 0; padding-inline-start: var(--ui-space-6); }
  .docs-app-shell-preview .bf-shell-actions > button:is(:hover, [aria-pressed='true']),
  .docs-app-shell-preview .bf-shell-toggle:hover { background: var(--ui-surface-muted); }
  @container app-shell-demo (max-width: 34rem) {
    .docs-app-shell-preview .bf-shell-layout { grid-template-columns: minmax(0, 1fr); }
    .docs-app-shell-preview .bf-shell-side, .docs-app-shell-preview .bf-shell-side + .bf-shell-main { grid-column: 1; }
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; border-inline-end: 0; border-block-end: 1px solid var(--ui-border); }
    .docs-app-shell-preview .bf-shell-toggle { display: inline-block; }
    .docs-app-shell-preview .bf-shell-side nav[data-expanded='false'] { display: none; }
  }
  @media (max-width: 48rem) {
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; }
  }
`;

export function AppShellDemo() {
  const [view, setView] = useState<(typeof views)[number]>(views[0]);

  function selectView(event: MouseEvent<HTMLDivElement>) {
    const link = (event.target as Element).closest('.bf-shell-side a');
    const next = views.find(item => item.href === link?.getAttribute('href'));
    if (!next) return;
    // The preview hosts its own routes; do not navigate the enclosing docs site.
    event.preventDefault();
    if (event.type === 'auxclick' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    setView(next);
    event.currentTarget.querySelector<HTMLElement>('.bf-shell-main')?.focus();
  }

  return (
    <div lang="fa" dir="rtl" data-example="app-shell" className="docs-app-shell-preview"
      onClick={selectView} onAuxClick={selectView}>
      <style>{exampleStyles}</style>
      <BaftAppShell groups={groups} currentRoute={view.href} navigationLabel="ناوبری انبار"
        skipLabel="رفتن به محتوای نمونه" themeLabel="حالت تیرهٔ نمونه"
        brand={<strong>میز عملیات ارسال</strong>} toolbar={<span>انبار تهران</span>}>
        <h3>{view.label}</h3>
        <p>{view.summary}</p>
        <ul>{view.rows.map(row => <li key={row}>{row}</li>)}</ul>
      </BaftAppShell>
    </div>
  );
}
