import {Component, computed, signal} from '@angular/core';
import {BaftChartComponent, UiSelectDirective, type BaftChartPoint, type BaftChartType} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/chart.css globally.
@Component({
  selector: 'app-docs-chart-demo',
  standalone: true,
  imports: [BaftChartComponent, UiSelectDirective],
  template: `
    <div class="ref-docs-chart-example" lang="fa" dir="rtl" data-example="chart">
      <label>
        نوع نمودار
        <select app-select [value]="type()" (change)="setType($event)">
          <option value="column">ستونی</option>
          <option value="bar">میله‌ای افقی</option>
          <option value="line">خطی</option>
          <option value="area">مساحتی</option>
          <option value="stacked-column">ستونی انباشته</option>
          <option value="stacked-bar">میله‌ای افقی انباشته</option>
          <option value="step">خطی پله‌ای</option>
          <option value="pie">دایره‌ای</option>
          <option value="donut">دونات</option>
        </select>
      </label>
      <fieldset class="ref-docs-chart-controls">
        <legend>رفتار نمودار</legend>
        <label><input #tooltip type="checkbox" [checked]="showTooltip()" (change)="showTooltip.set(tooltip.checked)" /> نمایش جزئیات با نشانگر</label>
        <label><input #points type="checkbox" [checked]="interactive()" (change)="interactive.set(points.checked); lastPoint.set(undefined)" /> انتخاب نقطه</label>
        <label><input #motion type="checkbox" [checked]="animated()" (change)="animated.set(motion.checked)" /> انیمیشن</label>
      </fieldset>
      <baft-chart [label]="label()" description="دادهٔ آزمایشی · تعداد سفارش"
        [categories]="categories" [series]="stacked() ? stackedSeries : series" [type]="type()" [showTooltip]="showTooltip()"
        [interactive]="interactive()" [animated]="animated()" (pointClick)="lastPoint.set($event)" />
      <p class="ref-docs-chart-status" role="status">
        @if (lastPoint(); as point) {
          آخرین نقطهٔ فعال‌شده: <bdi>{{point.category}} · {{point.series}}: {{point.formattedValue}}</bdi>
        } @else if (interactive()) {
          برای انتخاب لمس یا کلیک کنید، یا با Tab به نقطه بروید و Enter بزنید.
        } @else { انتخاب نقطه خاموش است. }
      </p>
    </div>
  `,
})
export class ChartDemoComponent {
  readonly categories = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور'];
  readonly series = [
    {label: 'ثبت‌شده', values: [24, 32, 28, 41, 36, 48]},
    {label: 'ارسال‌شده', values: [18, 23, 25, 31, 29, 42]},
  ];
  readonly stackedSeries = [
    {label: 'ارسال‌شده', values: [18, 23, 25, 31, 29, 42]},
    {label: 'در انتظار ارسال', values: [6, 9, 3, 10, 7, 6]},
  ];
  readonly type = signal<BaftChartType>('column');
  readonly stacked = computed(() => this.type() === 'stacked-column' || this.type() === 'stacked-bar');
  readonly showTooltip = signal(true);
  readonly interactive = signal(true);
  readonly animated = signal(true);
  readonly lastPoint = signal<BaftChartPoint | undefined>(undefined);
  readonly label = computed(() => ['pie', 'donut'].includes(this.type()) ? 'سهم هر ماه از سفارش‌های ثبت‌شده' : 'سفارش‌های نیمهٔ اول سال');

  setType(event: Event) {
    this.lastPoint.set(undefined);
    this.type.set((event.target as HTMLSelectElement).value as BaftChartType);
  }
}
