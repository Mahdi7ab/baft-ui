import {JsonPipe} from '@angular/common';
import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';
import {CrudSimpleFormComponent, UiButtonComponent, crudFormMessagesFa, type CrudField, type CrudValues} from '../../angular';

// Load styles/tokens.css and styles/crud.css globally in the host application.
@Component({
  selector: 'app-crud-form-example',
  standalone: true,
  imports: [CrudSimpleFormComponent, JsonPipe, UiButtonComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="crud-form">
      <p #message tabindex="-1">{{ submitted()
        ? 'مقادیر ثبت‌شدهٔ کالا در این نمونه'
        : 'اطلاعات یک کالا را وارد کنید. داده‌ای به سرور فرستاده نمی‌شود.' }}</p>
      @if (submitted(); as record) {
        <pre dir="ltr" style="white-space: pre-wrap; overflow-wrap: anywhere; text-align: start"><code>{{ record | json }}</code></pre>
        <button app-button variant="secondary" (click)="retry()">ثبت کالای دیگر</button>
      } @else {
        <baft-crud-simple-form [messages]="messages" [fields]="fields" [values]="values()" (valuesChange)="values.set($event)"
          (saved)="save($event)" />
      }
    </div>
  `,
})
export class CrudFormExampleComponent {
  readonly messages = crudFormMessagesFa;
  readonly fields: readonly CrudField[] = [
    {key: 'productName', header: 'نام کالا', required: true},
    {key: 'unitPrice', header: 'قیمت واحد (تومان)', type: 'price', required: true, min: 1,
      hint: 'مثلاً ۱۲۰٬۰۰۰ تومان'},
    {key: 'note', header: 'یادداشت کالا', type: 'textarea'},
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
