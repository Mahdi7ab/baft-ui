import {Component, computed, signal} from '@angular/core';
import {BaftStepbarComponent, UiButtonComponent} from '../../angular';

const shipmentSteps = [
  {label: 'بسته‌بندی', description: 'سه بسته کاغذ آماده است و برچسب سفارش ۱۰۴۲ روی هر بسته نصب شده است.'},
  {label: 'هماهنگی پیک', description: 'پیک در بازهٔ ۱۴ تا ۱۶ برای دریافت بسته‌ها به انبار تهران می‌آید.'},
  {label: 'بازبینی', description: 'بسته‌ها و زمان تحویل به پیک را بررسی کنید. تأیید در این نمونه، پیک رزرو نمی‌کند.'},
];

// Load styles/tokens.css and styles/presentation.css globally in the host application.
@Component({
  selector: 'app-docs-stepbar-demo',
  standalone: true,
  imports: [BaftStepbarComponent, UiButtonComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="stepbar">
      <p>برای هماهنگی ارسال سفارش ۱۰۴۲، هر مرحله را تأیید کنید تا مرحلهٔ بعد در دسترس باشد.</p>
      <baft-stepbar label="مراحل هماهنگی ارسال" [steps]="steps()" [linear]="true"
        [(selectedIndex)]="selectedIndex" />
      <p role="status">
        مرحلهٔ جاری: {{ currentStep().label }}{{ done() ? '؛ هماهنگی ارسال در نمونه تکمیل شد.' : '.' }}
      </p>
      <p>{{ currentStep().description }}</p>
      <button app-button type="button" (click)="confirmStep()">
        {{ done() ? 'شروع دوباره' : isLast() ? 'تأیید نهایی' : 'تأیید و ادامه' }}
      </button>
    </div>
  `,
})
export class StepbarDemoComponent {
  readonly selectedIndex = signal(0);
  private readonly completedCount = signal(0);
  readonly steps = computed(() => shipmentSteps.map(({label}, index) => ({
    label, completed: index < this.completedCount(),
  })));
  readonly currentStep = computed(() => shipmentSteps[this.selectedIndex()]);
  readonly isLast = computed(() => this.selectedIndex() === shipmentSteps.length - 1);
  readonly done = computed(() => this.completedCount() === shipmentSteps.length);

  confirmStep() {
    if (this.done()) {
      this.selectedIndex.set(0);
      this.completedCount.set(0);
      return;
    }

    const index = this.selectedIndex();
    this.completedCount.update(count => Math.max(count, index + 1));
    if (!this.isLast()) this.selectedIndex.set(index + 1);
  }
}
