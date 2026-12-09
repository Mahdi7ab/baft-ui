# Exact amounts in Angular

Use `ExactAmountDirective` when the amount must survive editing and submission without floating-point rounding. It is an opt-in directive for a native `<input>` with Angular Reactive Forms. Keep `PriceInputDirective` (`appPriceInput`) and `GroupedNumberInputDirective` for existing numeric consumers; their contracts have not changed. Do not combine `appExactAmount` with another custom form value accessor on the same input, including `appPriceInput`.

## Add an amount field

Import from your pinned Baft checkout's public `angular/index.ts` entry. Keep the checkout's `shared/` sources in place. For the styled example below, load `styles/tokens.css` and then `styles/angular-controls.css` globally. `app-input` and `app-form-field` are optional; the directive itself works on a native input and does not require Angular Material or CDK.

```ts
import {Component, signal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {
  ExactAmountDirective, UiFormFieldComponent, UiInputComponent,
  type ExactAmount, type ExactAmountPolicy,
} from '../vendor/baft-ui/angular'; // Adjust to your checkout.

@Component({
  selector: 'app-amount-review',
  standalone: true,
  imports: [ReactiveFormsModule, ExactAmountDirective, UiFormFieldComponent, UiInputComponent],
  template: `
    <form novalidate [formGroup]="form" (ngSubmit)="review()" (input)="reviewed.set(null)">
      <app-form-field label="Amount (USD)" controlId="transfer-amount" required
        hint="Enter up to two decimal places. This example does not send money."
        [error]="amountError">
        <input app-input id="transfer-amount" required dir="ltr"
          formControlName="amount" [appExactAmount]="policy"
          [attr.aria-invalid]="amountError ? 'true' : null"
          [attr.aria-describedby]="amountError
            ? 'transfer-amount-hint transfer-amount-error' : 'transfer-amount-hint'" />
      </app-form-field>
      <button type="submit">Review amount</button>
      <button type="button" (click)="reset()">Reset</button>
    </form>
    <p role="status">{{ reviewed() ? 'Reviewed USD minor units: ' + reviewed()?.minorUnits : '' }}</p>
  `,
})
export class AmountReviewComponent {
  readonly policy: ExactAmountPolicy = {unit: 'USD', scale: 2};
  readonly amount = new FormControl<ExactAmount | null>(null, Validators.required);
  readonly form = new FormGroup({amount: this.amount});
  readonly reviewed = signal<ExactAmount | null>(null);
  readonly attempted = signal(false);

  get amountError(): string {
    if (!this.amount.invalid || !(this.amount.touched || this.attempted())) return '';
    return this.amount.hasError('exactAmount')
      ? 'Enter a valid nonnegative amount with up to two decimal places.'
      : 'Enter an amount.';
  }

  review() {
    this.attempted.set(true);
    this.reviewed.set(this.form.valid && this.amount.enabled ? this.amount.value : null);
  }

  reset() {
    this.form.reset();
    this.attempted.set(false);
    this.reviewed.set(null);
  }
}
```

## Value and input limits

`[appExactAmount]` takes an `ExactAmountPolicy`: a nonempty `unit` with no surrounding whitespace, an integer `scale` from **0 to 18**, and optional `allowNegative` (off by default). `unit` is a host-defined identifier, not a validated currency code. Without changing the selected unit, `125.40` under the example policy produces `{unit: 'USD', scale: 2, minorUnits: '12540'}`. `minorUnits` is a canonical base-10 integer string: ASCII digits, no grouping, no leading zeroes, and a leading `-` only for a negative nonzero amount. Zero is `'0'`, not `null`. Keep the string across the API boundary; do not convert it to JavaScript `number`.

- Typing and paste use the same parser. It accepts ASCII, Persian (`۰–۹`) and Arabic-Indic (`٠–٩`) digits, with optional outer whitespace. Use `1,234.50` or `۱٬۲۳۴٫۵۰`; do not mix the separator families. Grouping requires complete three-digit groups and a decimal separator must follow whole digits (use `0.5`, not `.5`).
- Leading `-` or `−` requires `allowNegative: true`. Plus signs, exponents, currency text, internal spaces, malformed grouping and repeated decimal separators are rejected rather than removed.
- Fewer fraction digits than the scale are padded in the model. Excess fraction digits are rejected, even if they are zero; scale `0` accepts no decimal separator. There is no rounding or truncation.
- Raw input is limited to **128 UTF-16 code units** before trimming; the canonical minor-unit magnitude is limited to **38 digits**, excluding the sign. Use host validators for tighter business limits (positive-only, minimum, maximum, or account-specific rules).
- The draft stays as entered; a compatible programmatic model write displays ungrouped ASCII text with exactly `scale` fraction digits. The directive provides editing, not localized currency display. It never converts currencies or infers whether a value is in rial or toman. On a unit or scale change, clear the field for re-entry or explicitly supply a new model under the new policy. Replace the policy object when changing settings rather than mutating it in place.

## Validation and submission

The directive is a `ControlValueAccessor` and a validator. It marks the control touched on blur, follows the Angular control's disabled state, and clears the draft on programmatic writes and reset. With the example's default change-based updates, blank, incomplete and invalid edits yield `null`; incomplete and invalid edits retain their visible text for correction. Empty input has no `exactAmount` error: add `Validators.required` when empty input must fail. Check `exactAmount` before `required` when both are present. On submit, check form validity and only consume a non-null amount from an enabled field. Do not submit a previous valid value or a model merely because it is non-null.

Read the error code with `amount.getError('exactAmount')`. The app supplies and localizes the message:

| Code | Meaning |
| --- | --- |
| `incomplete` | The draft needs more input, such as `12.` at scale 2, or a standalone minus when negatives are allowed. |
| `syntax` | Unsupported characters, invalid grouping or misplaced separators. |
| `negative` | The policy does not allow negatives. |
| `precision` | Too many fractional digits, or any decimal separator at scale 0. |
| `range` | The raw input or minor-unit magnitude exceeds the parser limit. |
| `policy` | Invalid field configuration. |
| `policyChanged` | The unit, scale or sign rule changed while a draft was present. A new edit uses the new policy; reset or replace the draft if a change requires explicit re-entry. |
| `model` | The bound amount is incompatible with the policy or its `minorUnits` string is not canonical. An incompatible programmatic value is not displayed. |

Use specific correction messages when possible, and handle `policy` and `model` as configuration or data problems rather than blaming the user's typing. The host owns business validation, explicit conversions, review and confirmation, and server-side validation. This directive does not authorize or send a payment.

## Accessibility and compatibility

Use a visible label with the unit in the user's language. Give each field a unique ID, reference its hint in `aria-describedby`, and add the error ID and `aria-invalid="true"` when showing an error. For a required field, also set native `required`. The directive uses a text input with `inputmode="decimal"`; this requests a keyboard layout but is not validation. Keep keyboard editing and paste available. In an RTL form, `dir="ltr"` on the amount input can keep the number and sign in reading order without changing the form's direction. On unsuccessful submit, keep the draft editable and help users find the error; in a multi-field form, use an error summary or move focus to the first invalid field. Verify announcement and focus behavior in your own locale and host.

Verified with Angular **21.2.13** in the [independent strict-template host](../tests/fixtures/hosts/angular/src/exact-amount.ts), built and exercised in Chromium. The exact-amount smoke covers rejection and correction, localized and large amounts, clearing a stale review after an invalid edit, and reset. It also checks the textbox name and error description in the browser accessibility tree. Other Angular versions, Firefox/WebKit for this field, real mobile keyboards and manual screen-reader behavior have not been verified here. See [FIN-01 verification and remaining readiness work](./angular-fintech-readiness.fa.md#fin-01-نتیجه) for the commands and scope.
