import {Component, signal} from '@angular/core';
import {BaftTabsComponent, type BaftTabItem} from '../../angular';

let nextDemoId = 0;

// Load styles/tokens.css and styles/presentation.css globally in the host application.
@Component({
  selector: 'app-docs-tabs-demo',
  standalone: true,
  imports: [BaftTabsComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="tabs">
      <p>جزئیات سفارش ۱۰۴۲ را در زبانه‌ها ببینید. زبانهٔ «پرداخت» در این نمونه در دسترس نیست.</p>
      <baft-tabs [idPrefix]="idPrefix" label="بخش‌های سفارش ۱۰۴۲" [tabs]="tabs"
        [(selectedIndex)]="selectedIndex" />
    </div>
  `,
})
export class TabsDemoComponent {
  readonly idPrefix = `docs-tabs-demo-${++nextDemoId}`;
  readonly selectedIndex = signal(0);
  readonly tabs: readonly BaftTabItem[] = [
    {label: 'خلاصه', content: 'سفارش ۱۰۴۲ شامل ۳ بسته کاغذ است و آمادهٔ ارسال از انبار تهران است.'},
    {label: 'پرداخت', disabled: true, content: 'اطلاعات پرداخت در این نمونه در دسترس نیست.'},
    {label: 'ارسال', content: 'پیک امروز بین ساعت ۱۴ تا ۱۶ سفارش را از انبار تحویل می‌گیرد.'},
    {label: 'یادداشت‌ها', content: 'گیرنده درخواست کرده است پیک پیش از تحویل تماس بگیرد.'},
  ];
}
