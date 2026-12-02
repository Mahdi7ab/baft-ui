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
    .shipment-content { display: grid; gap: var(--ui-space-3); margin-block-start: var(--ui-space-2); }
    .shipment-summary { display: grid; grid-template-columns: min(100%, var(--ui-control-main, 2.5rem)) minmax(0, 1fr); align-items: start; gap: var(--ui-space-2); min-block-size: 5rem; }
    .shipment-avatar { display: grid; place-items: center; inline-size: min(100%, var(--ui-control-main, 2.5rem)); aspect-ratio: 1; border-radius: 50%; background: var(--ui-surface-muted); }
    .shipment-media { inline-size: min(100%, 16rem); }
    .shipment-label { display: grid; place-content: center; text-align: center; aspect-ratio: 16 / 9; background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }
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
          <div class="shipment-summary">
            @if (loading()) {
              <baft-skeleton variant="avatar" />
              <baft-skeleton variant="text" [lines]="3" />
            } @else {
              <span class="shipment-avatar" role="img" aria-label="گروه ارسال تهران">ت</span>
              <dl>
                <div><dt>مبدأ:</dt><dd>انبار تهران</dd></div>
                <div><dt>بسته‌ها:</dt><dd>۳ بسته کاغذ</dd></div>
                <div><dt>زمان تحویل:</dt><dd>۱۴ تا ۱۶</dd></div>
              </dl>
            }
          </div>
          <div class="shipment-media">
            @if (loading()) {
              <baft-skeleton variant="media" />
            } @else {
              <div class="shipment-label"><span>برچسب مقصد</span><strong>تهران، ونک</strong></div>
            }
          </div>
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
