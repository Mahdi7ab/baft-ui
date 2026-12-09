import {afterNextRender, Component, inject, Injector, signal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {ExactAmountDirective, UiButtonComponent, UiFormFieldComponent, UiInputComponent, UiSelectDirective,
  type ExactAmount, type ExactAmountPolicy} from '../baft/angular';
import {createTransferQuote, formatTransferAmount, type TransferQuote} from './transfer-quote';

type TransferState = {phase: 'review' | 'pending' | 'receipt'; quote: TransferQuote};

@Component({
  selector: 'fixture-transfer-review',
  imports: [ReactiveFormsModule, ExactAmountDirective, UiButtonComponent, UiFormFieldComponent, UiInputComponent, UiSelectDirective],
  styles: `
    :host { display: block; max-inline-size: 34rem; }
    .actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); margin-block: var(--ui-space-3); }
    .summary { overflow-wrap: anywhere; }
    dd { margin-inline-start: 0; margin-block-end: var(--ui-space-2); }
  `,
  template: `
    <section data-host-transfer aria-labelledby="transfer-title" [attr.data-requests]="requests()">
      <h2 id="transfer-title">Practice transfer</h2>
      <p>These are sample accounts. No money is sent.</p>
      @if (state(); as current) {
        <h3 id="transfer-stage" tabindex="-1">{{ titles[current.phase] }}</h3>
        <dl class="summary">
          <dt>From</dt><dd data-transfer="from">{{ accountName(current.quote.from) }}</dd>
          <dt>To</dt><dd data-transfer="to">{{ accountName(current.quote.to) }}</dd>
          <dt>Amount</dt><dd data-transfer="amount"><bdi>{{ money(current.quote.amount) }}</bdi></dd>
          <dt>Fee</dt><dd data-transfer="fee"><bdi>{{ money(current.quote.fee) }}</bdi></dd>
          <dt>Total debit</dt><dd data-transfer="total"><strong><bdi>{{ money(current.quote.total) }}</bdi></strong></dd>
        </dl>
        @switch (current.phase) {
          @case ('review') {
            <div class="actions">
              <button app-button type="button" data-action="edit" variant="secondary" (click)="edit()">Edit transfer</button>
              <button app-button type="button" data-action="cancel" variant="secondary" (click)="cancel()">Cancel transfer</button>
              <button app-button type="button" data-action="confirm" (click)="confirm()">Confirm mock transfer</button>
            </div>
          }
          @case ('pending') {
            <button app-button type="button" data-action="finish" (click)="finish()">Deliver mock response</button>
          }
          @case ('receipt') {
            <p>Reference: <bdi data-transfer="reference">DEMO-{{ requests() }}</bdi></p>
            <button app-button type="button" data-action="restart" (click)="cancel()">Start another transfer</button>
          }
        }
      } @else {
        <form novalidate [formGroup]="form" (ngSubmit)="review()" (input)="notice.set('')">
          @for (field of accountFields; track field.key) {
            @let id = 'transfer-' + field.key;
            @let error = accountError(field.key);
            <app-form-field [label]="field.label" [controlId]="id" [error]="error" required>
              <select app-select [id]="id" [formControlName]="field.key" required
                [attr.aria-invalid]="error ? 'true' : null" [attr.aria-describedby]="error ? id + '-error' : null">
                <option value="">Choose an account</option>
                @for (account of accounts; track account.id) {
                  <option [value]="account.id">{{ account.name }}</option>
                }
              </select>
            </app-form-field>
          }
          @let error = amountError();
          <app-form-field label="Amount (USD)" controlId="transfer-amount" required [error]="error"
            hint="Enter a positive amount with up to two decimal places. The sample fee is 1.25 USD.">
            <input app-input id="transfer-amount" required dir="ltr" [appExactAmount]="policy" formControlName="amount"
              [attr.aria-invalid]="error ? 'true' : null"
              [attr.aria-describedby]="error ? 'transfer-amount-hint transfer-amount-error' : 'transfer-amount-hint'" />
          </app-form-field>
          <div class="actions"><button app-button type="submit">Review transfer</button></div>
        </form>
      }
      <p role="status">{{ notice() }}</p>
    </section>
  `,
})
export class FixtureTransferReview {
  readonly #injector = inject(Injector);
  readonly policy: ExactAmountPolicy = {unit: 'USD', scale: 2};
  readonly form = new FormGroup({
    from: new FormControl('', {nonNullable: true, validators: Validators.required}),
    to: new FormControl('', {nonNullable: true, validators: Validators.required}),
    amount: new FormControl<ExactAmount | null>(null, Validators.required),
  });
  readonly accountFields = [{key: 'from', label: 'From account'}, {key: 'to', label: 'To account'}] as const;
  readonly accounts = [{id: 'everyday', name: 'Everyday account'}, {id: 'reserve', name: 'Reserve account'}];
  readonly titles = {review: 'Review transfer', pending: 'Awaiting mock response', receipt: 'Mock transfer receipt'};
  readonly money = formatTransferAmount;
  readonly state = signal<TransferState | null>(null);
  readonly attempted = signal(false);
  readonly notice = signal('');
  readonly requests = signal(0);

  accountName(id: string) { return this.accounts.find(account => account.id === id)?.name ?? id; }

  accountError(key: 'from' | 'to') {
    if (!this.attempted()) return '';
    const {from, to} = this.form.getRawValue();
    if (!this.accounts.some(account => account.id === (key === 'from' ? from : to))) return 'Choose an account.';
    return key === 'to' && from === to ? 'Choose a destination different from the source.' : '';
  }

  amountError() {
    if (!this.attempted()) return '';
    const {amount} = this.form.controls;
    if (amount.invalid || !amount.value || amount.value.minorUnits === '0') return 'Enter a positive amount with up to two decimal places.';
    const {from, to} = this.form.getRawValue();
    return !this.accountError('from') && !this.accountError('to') && !createTransferQuote(from, to, amount.value)
      ? 'Enter a smaller amount to allow for the fee.' : '';
  }

  review() {
    if (this.state()) return;
    this.attempted.set(true);
    const {from, to, amount} = this.form.getRawValue();
    const quote = this.form.valid ? createTransferQuote(from, to, amount) : null;
    if (!quote) {
      this.notice.set('Check the highlighted fields before reviewing.');
      this.focus(this.accountError('from') ? 'transfer-from' : this.accountError('to') ? 'transfer-to' : 'transfer-amount');
      return;
    }
    this.notice.set('');
    this.state.set({phase: 'review', quote});
    this.focus('transfer-stage');
  }

  edit() {
    if (this.state()?.phase !== 'review') return;
    this.state.set(null);
    this.focus('transfer-amount');
  }

  cancel() {
    if (this.state()?.phase === 'pending') return;
    const cancelled = this.state()?.phase === 'review';
    this.form.reset();
    this.attempted.set(false);
    this.state.set(null);
    this.notice.set(cancelled ? 'Transfer cancelled. No mock request was made.' : '');
    this.focus('transfer-from');
  }

  confirm() {
    const current = this.state();
    if (current?.phase !== 'review') return;
    // Change state before any work so a repeated action cannot create a second request.
    this.state.set({...current, phase: 'pending'});
    this.requests.update(n => n + 1);
    this.focus('transfer-stage');
  }

  finish() {
    const current = this.state();
    if (current?.phase !== 'pending') return;
    this.state.set({...current, phase: 'receipt'});
    this.focus('transfer-stage');
  }

  private focus(id: string) {
    afterNextRender(() => document.getElementById(id)?.focus(), {injector: this.#injector});
  }
}
