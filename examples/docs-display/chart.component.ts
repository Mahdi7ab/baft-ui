import {Component, computed, signal} from '@angular/core';
import {BaftChartComponent, UiSelectDirective, type BaftChartType} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/chart.css globally.
@Component({
  selector: 'app-docs-chart-demo',
  standalone: true,
  imports: [BaftChartComponent, UiSelectDirective],
  template: `
    <div lang="fa" dir="rtl" data-example="chart">
      <label>
        نوع نمودار
        <select app-select [value]="type()" (change)="setType($event)">
          <option value="column">ستونی</option>
          <option value="bar">میله‌ای افقی</option>
          <option value="line">خطی</option>
          <option value="area">مساحتی</option>
          <option value="pie">دایره‌ای</option>
          <option value="donut">دونات</option>
        </select>
      </label>
      <baft-chart [label]="label()" description="دادهٔ آزمایشی · تعداد سفارش"
        [categories]="categories" [series]="series" [type]="type()" />
    </div>
  `,
})
export class ChartDemoComponent {
  readonly categories = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور'];
  readonly series = [
    {label: 'ثبت‌شده', values: [24, 32, 28, 41, 36, 48]},
    {label: 'ارسال‌شده', values: [18, 23, 25, 31, 29, 42]},
  ];
  readonly type = signal<BaftChartType>('column');
  readonly label = computed(() => ['pie', 'donut'].includes(this.type()) ? 'سهم هر ماه از سفارش‌های ثبت‌شده' : 'سفارش‌های نیمهٔ اول سال');

  setType(event: Event) {
    this.type.set((event.target as HTMLSelectElement).value as BaftChartType);
  }
}
