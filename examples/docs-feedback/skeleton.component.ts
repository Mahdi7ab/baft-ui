import {Component, signal} from '@angular/core';
import {BaftSkeletonComponent, UiButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/skeleton.css globally in the host application.
@Component({
  selector: 'app-docs-skeleton-demo',
  standalone: true,
  imports: [BaftSkeletonComponent, UiButtonComponent],
  styles: `
    [data-panel] {
      min-inline-size: 0; margin-block: var(--ui-space-3); padding: var(--ui-space-3);
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
      background: var(--ui-surface); overflow-wrap: anywhere;
    }
    .shipment-content { min-block-size: 5rem; margin-block-start: var(--ui-space-2); }
    dl { margin: 0; }
    dl > div { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-2); }
    dd { margin: 0; font-weight: 600; }
    .loading-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }
  `,
  template: `
    <div lang="fa" dir="rtl" data-example="skeleton" data-demo="skeleton" [attr.data-state]="loading() ? 'loading' : 'ready'">
      <button app-button variant="secondary" size="lg" data-action="toggle" (click)="toggle()">
        {{ loading() ? 'نمایش اطلاعات دریافت‌شده' : 'بارگیری دوبارهٔ نمونه' }}
      </button>
      <div data-panel>
        <strong>اطلاعات ارسال سفارش <bdi>۱۰۴۲</bdi></strong>
        <div class="shipment-content" [attr.aria-busy]="loading()">
          @if (loading()) {
            <baft-skeleton [lines]="3" />
          } @else {
            <dl>
              <div><dt>مبدأ:</dt><dd>انبار تهران</dd></div>
              <div><dt>بسته‌ها:</dt><dd>۳ بسته کاغذ</dd></div>
              <div><dt>زمان تحویل:</dt><dd>۱۴ تا ۱۶</dd></div>
            </dl>
          }
        </div>
      </div>
      <p class="loading-status" role="status">{{ loading() ? 'در حال دریافت اطلاعات ارسال…' : 'اطلاعات ارسال آماده است.' }}</p>
    </div>
  `,
})
export class SkeletonDemoComponent {
  readonly loading = signal(true);

  toggle() {
    this.loading.update(value => !value);
  }
}
