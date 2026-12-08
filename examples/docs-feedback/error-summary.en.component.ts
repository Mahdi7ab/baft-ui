import {afterNextRender, Component, computed, inject, Injector, signal, ViewEncapsulation} from '@angular/core';
import {BaftErrorSummaryComponent, UiButtonComponent, UiInputComponent, type BaftErrorSummaryItem} from '../../angular';

type Field = 'phone' | 'address';
const fields = ['phone', 'address'] as const;
let nextId = 0;

function validate(field: Field, value: string) {
  const text = value.trim();
  if (field === 'address') return text ? '' : 'Enter the delivery address.';
  if (!text) return 'Enter a mobile number.';
  // Normalize Persian and Arabic-Indic digits without changing the user's input.
  const digits = text.replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) - (digit >= '۰' ? 0x06f0 : 0x0660)));
  return /^09[0-9]{9}$/.test(digits) ? '' : 'The mobile number must have 11 digits and start with 09.';
}

// Load styles/tokens.css and styles/error-summary.css globally in the host application.
@Component({
  selector: 'app-docs-error-summary-demo',
  standalone: true,
  imports: [BaftErrorSummaryComponent, UiButtonComponent, UiInputComponent],
  encapsulation: ViewEncapsulation.None,
  styles: `
    [data-example="error-summary"] {
      display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--ui-space-3);
      max-inline-size: 34rem; overflow-wrap: anywhere;
    }
    [data-example="error-summary"] :is(p, .bf-error-summary) { margin: 0; }
    [data-example="error-summary"] .bf-error-summary__action { min-block-size: var(--ui-control-touch); }
    [data-example="error-summary"] .demo-error-field { display: grid; gap: var(--ui-space-2); min-inline-size: 0; }
    [data-example="error-summary"] .demo-error-field p { color: var(--ui-text-muted); font-size: 0.875rem; }
    [data-example="error-summary"] label { font-weight: 600; }
    [data-example="error-summary"] .demo-error-field [data-field-error] { color: var(--ui-danger); }
    [data-example="error-summary"] input { box-sizing: border-box; }
    [data-example="error-summary"] [data-error-result] { color: var(--ui-text-muted); }
    [data-example="error-summary"] [data-error-result]:empty { margin-block-start: calc(-1 * var(--ui-space-3)); }
    [data-example="error-summary"] [data-error-submit] { justify-self: start; }
  `,
  template: `
    <form #form lang="en" dir="ltr" data-example="error-summary" novalidate (submit)="submit($event, form)">
      <p>Complete both fields to save the shipping address.</p>
      <baft-error-summary heading="Fix the form errors" [errors]="items()" />
      <div class="demo-error-field">
        <label [for]="ids.phone">Recipient mobile number</label>
        <input app-input [id]="ids.phone" data-error-field="phone" name="phone" type="tel" dir="ltr" required
          controlSize="lg" [invalid]="!!errors().phone" [attr.aria-describedby]="phoneDescription()"
          (input)="updateField('phone', $event)" />
        @if (errors().phone; as error) { <p [id]="ids.phone + '-error'" data-field-error>{{ error }}</p> }
        <p [id]="ids.phone + '-hint'">For example, 09123456789</p>
      </div>
      <div class="demo-error-field">
        <label [for]="ids.address">Delivery address</label>
        <input app-input [id]="ids.address" data-error-field="address" name="address" type="text" dir="auto" required
          controlSize="lg" [invalid]="!!errors().address" [attr.aria-describedby]="errors().address ? ids.address + '-error' : null"
          (input)="updateField('address', $event)" />
        @if (errors().address; as error) { <p [id]="ids.address + '-error'" data-field-error>{{ error }}</p> }
      </div>
      <button app-button type="submit" size="lg" data-error-submit>Save shipping address</button>
      <p role="status" data-error-result>{{ saved() ? 'The shipping address was saved in this example.' : '' }}</p>
    </form>
  `,
})
export class ErrorSummaryDemo {
  private readonly injector = inject(Injector);
  private readonly id = `docs-angular-delivery-${++nextId}`;
  readonly ids = {phone: `${this.id}-phone`, address: `${this.id}-address`};
  readonly errors = signal<Record<Field, string>>({phone: '', address: ''});
  readonly saved = signal(false);
  readonly items = computed<BaftErrorSummaryItem[]>(() => fields.flatMap(field => {
    const message = this.errors()[field];
    return message ? [{fieldId: this.ids[field], message}] : [];
  }));
  readonly phoneDescription = computed(() => this.errors().phone
    ? `${this.ids.phone}-error ${this.ids.phone}-hint` : `${this.ids.phone}-hint`);

  submit(event: Event, form: HTMLFormElement) {
    event.preventDefault();
    const data = new FormData(form);
    const next = {phone: validate('phone', String(data.get('phone') ?? '')),
      address: validate('address', String(data.get('address') ?? ''))};
    const valid = !next.phone && !next.address;
    this.errors.set(next);
    this.saved.set(valid);
    // Move focus on every failed submit, even if the same summary is already visible.
    if (!valid) afterNextRender({write: () => form.querySelector<HTMLElement>('.bf-error-summary')?.focus()}, {injector: this.injector});
  }

  updateField(field: Field, event: Event) {
    if (!(event.currentTarget instanceof HTMLInputElement)) return;
    this.saved.set(false);
    const message = validate(field, event.currentTarget.value);
    const current = this.errors()[field];
    if (current && current !== message) this.errors.update(previous => ({...previous, [field]: message}));
  }
}
