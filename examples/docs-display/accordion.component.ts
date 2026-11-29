import {Component} from '@angular/core';
import {BaftAccordionComponent, type BaftAccordionItem} from '../../angular';

// Load styles/tokens.css and styles/accordion.css globally in the host application.
@Component({
  selector: 'app-docs-accordion-demo',
  standalone: true,
  imports: [BaftAccordionComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="accordion">
      <p style="margin-block: 0 var(--ui-space-3)">
        نوبت تحویل سفارش <bdi dir="ltr">ORD-1042</bdi>: ۴ آذر، ساعت ۱۴ تا ۱۶
      </p>
      <baft-accordion label="یادداشت‌های تحویل سفارش" [items]="items" [defaultOpenIds]="defaultOpenIds" />
    </div>
  `,
})
export class AccordionDemo {
  readonly items: readonly BaftAccordionItem[] = [
    {
      id: 'courier-note',
      label: 'هماهنگی با نگهبانی و راهنمای ورود پیک به محل تحویل سفارش',
      content: 'اگر پیک از ورودی اصلی می‌رسد، نگهبانی او را به درِ بارگیری در ضلع شرقی ساختمان راهنمایی می‌کند. گیرنده خواسته است پیک پیش از ورود تماس بگیرد تا برای تحویل گرفتن بسته‌ها به بارانداز بیاید.',
    },
    {
      id: 'receipt-note',
      label: 'ثبت رسید پس از تحویل',
      content: 'پس از تحویل بسته‌ها، نام تحویل‌گیرنده و ساعت تحویل را روی رسید بنویسید. یک نسخه از رسید نزد گیرنده می‌ماند.',
    },
  ];
  readonly defaultOpenIds = ['courier-note'];
}
