import {JsonPipe} from '@angular/common';
import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';
import {CrudWizardComponent, UiButtonComponent, crudFormMessagesFa, type CrudField, type CrudValues} from '../../angular';

// Load styles/tokens.css and styles/crud.css globally in the host application.
@Component({
  selector: 'app-crud-wizard-example',
  standalone: true,
  imports: [CrudWizardComponent, JsonPipe, UiButtonComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="crud-wizard">
      <p #message tabindex="-1">{{ submitted()
        ? 'مقادیر ثبت‌شدهٔ ارسال در این نمونه'
        : 'جزئیات ارسال سفارش را در دو مرحله تکمیل کنید. داده‌ای به سرور فرستاده نمی‌شود.' }}</p>
      @if (submitted(); as record) {
        <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere; text-align: start"><code>{{ record | json }}</code></pre>
        <button app-button variant="secondary" (click)="retry()">ثبت ارسال دیگر</button>
      } @else {
        <baft-crud-wizard [messages]="messages" [fields]="fields" [values]="values()" (valuesChange)="values.set($event)"
          (saved)="save($event)" />
      }
    </div>
  `,
})
export class CrudWizardExampleComponent {
  readonly messages = crudFormMessagesFa;
  readonly fields: readonly CrudField[] = [
    {key: 'orderNumber', header: 'شمارهٔ سفارش', required: true, hint: 'مثلاً ۱۰۴۲',
      step: 1, stepTitle: 'مشخصات سفارش'},
    {key: 'recipient', header: 'نام گیرنده', required: true, step: 1},
    {key: 'shippingMethod', header: 'شیوهٔ ارسال', type: 'select', required: true,
      options: [{label: 'پیک', value: 'courier'}, {label: 'پست', value: 'post'}],
      step: 2, stepTitle: 'جزئیات ارسال'},
    {key: 'deliveryAddress', header: 'نشانی تحویل', type: 'textarea', required: true, step: 2},
  ];
  readonly values = signal<CrudValues>({});
  readonly submitted = signal<CrudValues | null>(null);
  private readonly injector = inject(Injector);
  private readonly message = viewChild.required<ElementRef<HTMLParagraphElement>>('message');

  save(record: CrudValues) {
    this.submitted.set(record);
    this.focusMessage();
  }

  retry() {
    this.values.set({});
    this.submitted.set(null);
    this.focusMessage();
  }

  private focusMessage() {
    afterNextRender({write: () => this.message().nativeElement.focus()}, {injector: this.injector});
  }
}
