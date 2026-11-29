import {Component, signal, ViewEncapsulation} from '@angular/core';
import {BaftAppShell, type BaftShellGroup} from '../../angular';

const views = [
  {href: '#shell-demo-overview', label: 'نمای کلی', summary: 'وضعیت شیفت صبح انبار تهران', rows: ['۶ سفارش در حال بسته‌بندی', '۳ بسته آمادهٔ تحویل به پیک']},
  {href: '#shell-demo-orders', label: 'سفارش‌ها', summary: 'آخرین سفارش‌های ثبت‌شده در این شیفت', rows: ['سفارش ۱۰۴۲، مریم کیانی؛ آمادهٔ ارسال', 'سفارش ۱۰۴۵، علی رضایی؛ در حال بسته‌بندی']},
  {href: '#shell-demo-dispatch', label: 'هماهنگی ارسال', summary: 'برنامهٔ تحویل بسته‌ها به پیک امروز', rows: ['تهران؛ ساعت ۱۴ تا ۱۶', 'کرج؛ ساعت ۱۶ تا ۱۸']},
] as const;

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

// Load styles/tokens.css and styles/shell.css globally in the host application.
@Component({
  selector: 'app-docs-app-shell-demo',
  standalone: true,
  imports: [BaftAppShell],
  host: {style: 'display: block; min-inline-size: 0'},
  // The scoped preview styles reach the library component's layout.
  encapsulation: ViewEncapsulation.None,
  styles: [exampleStyles],
  template: `
    <div lang="fa" dir="rtl" data-example="app-shell" class="docs-app-shell-preview"
      (click)="selectView($event)" (auxclick)="selectView($event)">
      <baft-app-shell [groups]="groups" [currentRoute]="view().href" navigationLabel="ناوبری انبار"
        skipLabel="رفتن به محتوای نمونه" themeLabel="حالت تیرهٔ نمونه">
        <strong baftShellBrand>میز عملیات ارسال</strong>
        <span baftShellToolbar>انبار تهران</span>
        <h3>{{ view().label }}</h3>
        <p>{{ view().summary }}</p>
        <ul>@for (row of view().rows; track row) { <li>{{ row }}</li> }</ul>
      </baft-app-shell>
    </div>
  `,
})
export class AppShellDemo {
  readonly groups: readonly BaftShellGroup[] = [{label: 'عملیات انبار', links: views}];
  readonly view = signal<(typeof views)[number]>(views[0]);

  selectView(event: MouseEvent) {
    const link = (event.target as Element).closest('a');
    const content = (event.currentTarget as HTMLElement).querySelector<HTMLElement>('.bf-shell-main');
    if (link?.matches('.bf-shell-skip')) {
      // The library normally uses a fragment URL; keep the host router's fragment intact here.
      event.preventDefault();
      content?.focus();
      return;
    }
    const next = views.find(item => item.href === link?.getAttribute('href'));
    if (!next) return;
    event.preventDefault();
    if (event.type === 'auxclick' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    this.view.set(next);
    content?.focus();
  }
}
