import {Component} from '@angular/core';
import {BaftCapacityMeterComponent} from '../../angular';

// Load styles/tokens.css and styles/indicators.css globally in the host application.
@Component({
  selector: 'app-docs-capacity-meter-demo',
  standalone: true,
  imports: [BaftCapacityMeterComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="capacity-meter">
      <p>پیش از تحویل به پیک، تعداد بسته‌های موجود را با ظرفیت هر بخش انبار مقایسه کنید.</p>
      <div style="display: grid; gap: var(--ui-space-4); max-inline-size: 28rem">
        <baft-capacity-meter label="قفسه‌های نگهداری سفارش‌های آمادهٔ ارسال (بسته)" [value]="72" [max]="120" />
        <baft-capacity-meter label="جایگاه تحویل به پیک (بسته)" [value]="48" [max]="48" />
      </div>
      <p>جایگاه تحویل به پیک پر است؛ بسته‌های بعدی در قفسه می‌مانند.</p>
    </div>
  `,
})
export class CapacityMeterDemoComponent {}
