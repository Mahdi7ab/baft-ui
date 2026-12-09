import {Component, signal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {ExactAmountDirective, UiFormFieldComponent, UiInputComponent, type ExactAmount, type ExactAmountPolicy} from '../baft/angular';

@Component({
  selector: 'fixture-exact-amount',
  imports: [ExactAmountDirective, ReactiveFormsModule, UiFormFieldComponent, UiInputComponent],
  template: `
    <section data-host-exact-amount>
      <h2>Transfer amount example</h2>
      <form novalidate [formGroup]="form" (ngSubmit)="review()" (input)="reviewed.set(null)">
        <app-form-field label="Amount (USD)" controlId="fixture-amount" required
          hint="Enter up to two decimal places. This example does not send money."
          [error]="amount.invalid && (amount.touched || attempted()) ? (amount.hasError('exactAmount') ?
            'Enter a valid nonnegative amount with up to two decimal places.' : 'Enter an amount.') : ''">
          <input app-input id="fixture-amount" required dir="ltr" [appExactAmount]="policy" formControlName="amount"
            [attr.aria-invalid]="amount.invalid && (amount.touched || attempted()) ? 'true' : null"
            [attr.aria-describedby]="amount.invalid && (amount.touched || attempted()) ?
              'fixture-amount-hint fixture-amount-error' : 'fixture-amount-hint'" />
        </app-form-field>
        <button type="submit">Review amount</button>
        <button type="button" (click)="reset()">Reset amount</button>
      </form>
      <p role="status">{{ reviewed() ? 'Reviewed minor units: ' + reviewed()?.minorUnits : '' }}</p>
    </section>
  `,
})
export class FixtureExactAmount {
  readonly policy: ExactAmountPolicy = {unit: 'USD', scale: 2};
  readonly amount = new FormControl<ExactAmount | null>(null, Validators.required);
  readonly form = new FormGroup({amount: this.amount});
  readonly attempted = signal(false);
  readonly reviewed = signal<ExactAmount | null>(null);

  review() {
    this.attempted.set(true);
    this.reviewed.set(this.form.valid ? this.amount.value : null);
  }

  reset() {
    this.form.reset();
    this.attempted.set(false);
    this.reviewed.set(null);
  }
}
