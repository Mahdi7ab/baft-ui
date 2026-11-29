import {Component, ElementRef, signal, viewChild} from '@angular/core';
import {UiButtonComponent, UiFormFieldComponent, UiInputComponent} from '../../angular';

// Load styles/tokens.css globally. The Baft components include their own styles.
@Component({
  selector: 'app-docs-form-field-example',
  standalone: true,
  imports: [UiButtonComponent, UiFormFieldComponent, UiInputComponent],
  template: `
    <form lang="fa" dir="rtl" novalidate (submit)="submit($event)">
      <app-form-field [controlId]="controlId" label="کد سفارش" required [error]="error()"
        hint="مثلاً AB-1024. خالی بودن کد هنگام ثبت بررسی می‌شود.">
        <input #orderCode app-input [id]="controlId" type="text" dir="auto" required
          [invalid]="!!error()" [attr.aria-describedby]="descriptionIds()" (input)="updateCode()" />
      </app-form-field>
      <button app-button type="submit">بررسی کد</button>
      <div role="status">
        @if (submittedCode()) { کد واردشده: <bdi>{{ submittedCode() }}</bdi> }
      </div>
    </form>
  `,
  styles: `
    form { display: grid; gap: var(--ui-space-3); }
    input { box-sizing: border-box; }
    button { justify-self: start; }
  `,
})
export class FormFieldExampleComponent {
  readonly controlId = 'baft-docs-angular-order-code';
  readonly error = signal('');
  readonly submittedCode = signal('');
  private readonly orderCode = viewChild.required<unknown, ElementRef<HTMLInputElement>>('orderCode', {read: ElementRef});

  descriptionIds(): string {
    const hintId = `${this.controlId}-hint`;
    return this.error() ? `${hintId} ${this.controlId}-error` : hintId;
  }

  updateCode() {
    this.submittedCode.set('');
    if (this.orderCode().nativeElement.value.trim()) this.error.set('');
  }

  submit(event: Event) {
    event.preventDefault();
    const input = this.orderCode().nativeElement;
    const value = input.value.trim();
    this.submittedCode.set(value);
    this.error.set(value ? '' : 'کد سفارش را وارد کنید.');
    if (!value) input.focus();
  }
}
