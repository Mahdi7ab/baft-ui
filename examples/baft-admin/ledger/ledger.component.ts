import {DOCUMENT, NgTemplateOutlet} from '@angular/common';
import {afterNextRender, ChangeDetectionStrategy, Component, computed, ElementRef, inject, Injector, input, linkedSignal, signal, viewChild, type OnChanges, type SimpleChanges} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {BaftDataGridComponent, ExactAmountDirective, UiButtonComponent, UiGridColumnDirective, UiGridDetailRowDirective, UiInputComponent, UiSelectDirective, defaultQuery, type BaftGridQuery, type ExactAmount, type ExactAmountPolicy} from '../../../angular';
import {AdminStore, type AdminTransaction} from '../store';
import {adminHref} from '../navigation';
import {compareDiscrepancy, emptyLedgerFilters, filterLedger, ledgerCsv, ledgerReceipt, receiptMask, type LedgerFilters} from './ledger-model';
import {AdminReceiptComponent} from './receipt.component';

type Transfer = {customerId: string; destinationId: string; minorUnits: string};
type TransferStep = {kind: 'input'} | {kind: 'review'; transfer: Transfer} | {kind: 'result'; id: string};

@Component({
  selector: 'admin-ledger', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AdminReceiptComponent, BaftDataGridComponent, ExactAmountDirective, NgTemplateOutlet, ReactiveFormsModule,
    UiButtonComponent, UiGridColumnDirective, UiGridDetailRowDirective, UiInputComponent, UiSelectDirective],
  templateUrl: './ledger.component.html', styleUrl: './ledger.component.css',
})
export class AdminLedgerComponent implements OnChanges {
  readonly english = input(false);
  readonly view = input('transactions');
  protected readonly store = inject(AdminStore);
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  protected readonly locale = computed(() => this.english() ? 'en' : 'fa');
  protected readonly transactionsHref = adminHref('transactions');
  protected readonly tracking = computed(() => this.view() === 'transactions' ? this.store.tracking() : this.filters().tracking);
  protected readonly filters = linkedSignal({source: this.view, computation: () => ({...emptyLedgerFilters})});
  protected readonly query = linkedSignal({source: () => ({view: this.view(), tracking: this.tracking(), filters: this.filters()}),
    computation: (_, previous): BaftGridQuery => ({...defaultQuery(), pageSize: previous?.value.pageSize ?? 5})});
  protected readonly badDates = computed(() => {
    const {from, to} = this.filters();
    return !!(from && to && from > to);
  });
  protected readonly rows = computed(() => this.badDates() ? [] : filterLedger(this.store.transactions(), {
    ...this.filters(),
    status: this.view() === 'settlement' ? 'review' : this.filters().status,
    tracking: this.tracking(),
  }));
  protected readonly compareDiscrepancy = compareDiscrepancy;
  protected readonly rowKey = (row: AdminTransaction) => row.id;
  protected readonly receiptId = linkedSignal({source: () => ({query: this.query(), rows: this.rows()}), computation: (): string | null => null});
  protected readonly receipt = computed(() => {
    const row = this.rows().find(row => row.id === this.receiptId());
    return row && ledgerReceipt(row, this.destination(row.destinationId)?.masked);
  });
  protected readonly status = linkedSignal({source: () => this.view(), computation: () => ''});
  protected readonly policy: ExactAmountPolicy = {unit: 'IRR', scale: 0};
  protected readonly form = new FormGroup({
    customer: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    destination: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    amount: new FormControl<ExactAmount | null>(null, [Validators.required,
      ({value}) => value?.minorUnits === '0' ? {positiveAmount: true} : null]),
  });
  protected readonly step = signal<TransferStep>({kind: 'input'});
  protected readonly attempted = signal(false);
  protected readonly failure = signal(false);
  protected readonly heading = viewChild<ElementRef<HTMLElement>>('stepHeading');
  private readonly customerField = viewChild('customerField', {read: ElementRef<HTMLElement>});
  private readonly destinationField = viewChild('destinationField', {read: ElementRef<HTMLElement>});
  private readonly amountField = viewChild('amountField', {read: ElementRef<HTMLElement>});
  private readonly receiptHeading = viewChild<ElementRef<HTMLElement>>('receiptHeading');
  private readonly settlementStatus = viewChild<ElementRef<HTMLElement>>('settlementStatus');
  private receiptTrigger?: HTMLElement;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['view']?.previousValue !== 'transfer' || this.view() === 'transfer') return;
    this.step.set({kind: 'input'});
    this.form.reset();
    this.attempted.set(false);
    this.failure.set(false);
  }

  protected t(en: string, fa: string) { return this.english() ? en : fa; }
  protected statusLabel(status: AdminTransaction['status']) {
    return status === 'settled' ? this.t('Settled', 'تسویه‌شده') : this.t('Needs review', 'نیازمند بررسی');
  }
  protected customerLabel(id: string) { return this.store.customers().find(row => row.id === id)?.label ?? '—'; }
  private destination(id: string) { return this.store.destinations().find(row => row.id === id); }
  protected destinationLabel(id: string) { return this.destination(id)?.label ?? '—'; }
  protected mask(id: string) { return receiptMask(this.destination(id)?.masked); }
  protected filter(field: keyof LedgerFilters, value: string) {
    if (field === 'tracking' && this.view() === 'transactions') {
      this.store.tracking.set(value);
      return;
    }
    this.filters.update((current: LedgerFilters) => ({...current, [field]: value}));
  }
  protected filterInput(field: 'from' | 'to' | 'tracking', event: Event) {
    this.filter(field, (event.currentTarget as HTMLInputElement).value);
  }
  protected clearFilters() {
    this.filters.set({...emptyLedgerFilters});
    if (this.view() === 'transactions') this.store.tracking.set('');
  }
  protected showReceipt(id: string, event: Event) {
    this.receiptTrigger = event.currentTarget as HTMLElement;
    this.receiptId.set(id);
    afterNextRender(() => this.receiptHeading()?.nativeElement.focus(), {injector: this.injector});
  }
  protected closeReceipt() {
    this.receiptId.set(null);
    this.receiptTrigger?.focus();
    this.receiptTrigger = undefined;
  }
  protected resolve(id: string) {
    if (!this.rows().some(row => row.id === id && row.status === 'review')) return;
    this.store.resolve(id);
    this.status.set(this.t(`Resolved ${id}.`, `مغایرت ${id} رفع شد.`));
    this.settlementStatus()?.nativeElement.focus();
  }
  protected get amountError() {
    const {amount} = this.form.controls;
    if (!amount.invalid || !(amount.touched || this.attempted())) return '';
    if (amount.hasError('exactAmount')) return this.t('Enter a whole amount in rials without a decimal separator.', 'مبلغ را به ریال و بدون ممیز وارد کنید.');
    if (amount.hasError('positiveAmount')) return this.t('Enter an amount greater than zero.', 'مبلغی بیشتر از صفر وارد کنید.');
    return this.t('Enter an amount.', 'مبلغ را وارد کنید.');
  }
  protected review() {
    if (this.step().kind !== 'input') return;
    this.attempted.set(true);
    this.failure.set(false);
    const {customer, destination, amount} = this.form.getRawValue();
    if (!this.form.valid || !amount) {
      const target = this.form.controls.customer.invalid ? this.customerField
        : this.form.controls.destination.invalid ? this.destinationField : this.amountField;
      // Let the browser finish the submit button's focus behavior and render the field error first.
      afterNextRender(() => target()?.nativeElement.focus(), {injector: this.injector});
      return;
    }
    if (!this.store.customers().some(row => row.id === customer && row.verified) || !this.store.destinations().some(row => row.id === destination)) {
      this.failure.set(true);
      return;
    }
    this.go({kind: 'review', transfer: {customerId: customer, destinationId: destination, minorUnits: amount.minorUnits}});
  }
  protected confirm() {
    const step = this.step();
    if (step.kind !== 'review') return;
    const {customerId, destinationId, minorUnits} = step.transfer;
    try {
      const id = this.store.submitTransfer(customerId, destinationId, minorUnits);
      this.form.reset();
      this.attempted.set(false);
      this.go({kind: 'result', id});
    } catch {
      this.go({kind: 'input'});
      this.failure.set(true);
    }
  }
  protected editTransfer() { this.go({kind: 'input'}); }
  private go(step: TransferStep) {
    this.failure.set(false);
    this.step.set(step);
    afterNextRender(() => this.heading()?.nativeElement.focus(), {injector: this.injector});
  }
  protected exportReport() {
    const rows = this.rows();
    if (!rows.length) return;
    const url = URL.createObjectURL(new Blob([ledgerCsv(rows)], {type: 'text/csv;charset=utf-8'}));
    const link = this.document.createElement('a');
    link.href = url;
    link.download = 'baft-demo-ledger.csv';
    this.document.body.append(link);
    link.click();
    link.remove();
    globalThis.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
