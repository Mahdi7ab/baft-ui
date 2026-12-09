import {afterNextRender, Component, computed, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';
import {BaftDataGridComponent, UiButtonComponent, UiFormFieldComponent, UiGridColumnDirective, UiInputComponent,
  UiSelectDirective, toCsv, type UiGridColumn} from '../baft/angular';
import {formatExactAmount} from '../baft/shared/money/exact-amount';
import {readMatchingTransactions, readTransactionPage, type Transaction, type TransactionFilters} from './transaction-history-data';

const emptyFilters: TransactionFilters = {from: '', to: '', status: ''};
const emptyPage = {rows: [], total: 0} as const;
const statusLabels = {posted: 'Posted', pending: 'Pending', reversed: 'Reversed'} as const;

function decimalAmount(amount: Transaction['amount']): string {
  const value = formatExactAmount(amount, {unit: amount.unit, scale: amount.scale, allowNegative: true});
  if (value === null) throw new Error('Invalid exact amount in the sample transaction source');
  return value;
}

@Component({
  selector: 'fixture-transaction-history',
  imports: [BaftDataGridComponent, UiButtonComponent, UiFormFieldComponent, UiGridColumnDirective, UiInputComponent, UiSelectDirective],
  styles: `
    :host { display: block; min-inline-size: 0; max-inline-size: 64rem; }
    .filters { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(11rem, 100%), 1fr)); gap: var(--ui-space-3); }
    input[type="date"] { box-sizing: border-box; inline-size: 100%; min-inline-size: 0; }
    .actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2); margin-block: var(--ui-space-3); }
    .detail { margin-block: var(--ui-space-3); padding: var(--ui-space-3); border: 1px solid var(--ui-border); background: var(--ui-surface); }
    dl { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: var(--ui-space-2); }
    dd { margin: 0; overflow-wrap: anywhere; }
  `,
  template: `
    <section aria-labelledby="transactions-title">
      <h2 id="transactions-title">Practice transaction history</h2>
      <p>These are sample records. Filter by date or status, then review details or download a CSV statement.</p>
      <form #filtersForm (submit)="apply($event, filtersForm)">
        <div class="filters">
          <app-form-field label="From date" controlId="transactions-from">
            <input name="from" app-input type="date" id="transactions-from" />
          </app-form-field>
          <app-form-field label="To date" controlId="transactions-to" [error]="dateError()">
            <input name="to" app-input type="date" id="transactions-to" [attr.aria-invalid]="dateError() ? 'true' : null"
              [attr.aria-describedby]="dateError() ? 'transactions-to-error' : null" />
          </app-form-field>
          <app-form-field label="Status" controlId="transactions-status">
            <select name="status" app-select id="transactions-status">
              <option value="">All statuses</option>
              <option value="posted">Posted</option>
              <option value="pending">Pending</option>
              <option value="reversed">Reversed</option>
            </select>
          </app-form-field>
        </div>
        <div class="actions">
          <button app-button type="submit">Apply filters</button>
          <button app-button type="button" variant="secondary" (click)="filtersForm.reset(); reset()">Reset filters</button>
        </div>
      </form>
      <div class="actions">
        <button #simulate app-button type="button" variant="secondary" [disabled]="failed()" (click)="fail()">Simulate load failure</button>
        @if (failed()) {
          <button #retry app-button type="button" (click)="recover()">Retry loading transactions</button>
        }
      </div>
      <p role="status">{{ resultsMessage() }}</p>
      <baft-data-grid mode="server" label="Sample transactions" [rows]="result().rows" [totalRows]="result().total"
        [rowKey]="rowKey" [columns]="columns" [loadError]="failed() ? 'Could not load sample transactions.' : null"
        emptyText="No transactions match these filters.">
        <ng-template uiGridColumn="details" header="Details" let-row>
          <button app-button type="button" variant="secondary" [attr.aria-label]="'View details for ' + row.id"
            (click)="open(row, $event)">View</button>
        </ng-template>
      </baft-data-grid>
      @if (detail(); as row) {
        <section class="detail" aria-labelledby="transactions-detail">
          <h3 #detailHeading id="transactions-detail" tabindex="-1">Transaction details</h3>
          <dl>
            <dt>Reference</dt><dd><bdi>{{ row.id }}</bdi></dd>
            <dt>Date</dt><dd><bdi>{{ row.date }}</bdi></dd>
            <dt>Description</dt><dd>{{ row.description }}</dd>
            <dt>Status</dt><dd>{{ statuses[row.status] }}</dd>
            <dt>Amount</dt><dd><bdi>{{ money(row.amount) }}</bdi></dd>
          </dl>
          <button app-button type="button" variant="secondary" (click)="close()">Close details</button>
        </section>
      }
      <nav class="actions" aria-label="Transaction pages">
        <button app-button type="button" variant="secondary" [disabled]="failed() || page() === 0"
          (click)="go(page() - 1)">Previous page</button>
        <button app-button type="button" variant="secondary" [disabled]="failed() || (page() + 1) * pageSize >= result().total"
          (click)="go(page() + 1)">Next page</button>
      </nav>
      <div class="actions" role="group" aria-label="CSV export">
        <button app-button type="button" variant="secondary" [disabled]="!result().rows.length"
          (click)="exportCsv('page')">Export current page</button>
        <button app-button type="button" variant="secondary" [disabled]="!result().total"
          (click)="exportCsv('matching')">Export all matching transactions</button>
      </div>
    </section>
  `,
})
export class FixtureTransactionHistory {
  readonly #injector = inject(Injector);
  private readonly detailHeadingRef = viewChild<ElementRef<HTMLHeadingElement>>('detailHeading');
  private readonly retryRef = viewChild<UiButtonComponent, ElementRef<HTMLButtonElement>>('retry', {read: ElementRef});
  private readonly simulateRef = viewChild<UiButtonComponent, ElementRef<HTMLButtonElement>>('simulate', {read: ElementRef});
  #opener: HTMLButtonElement | null = null;

  readonly filters = signal(emptyFilters);
  readonly page = signal(0);
  readonly pageSize = 2;
  readonly failed = signal(false);
  readonly dateError = signal('');
  readonly detail = signal<Transaction | null>(null);
  readonly statuses = statusLabels;
  readonly money = (amount: Transaction['amount']) => `${decimalAmount(amount)} ${amount.unit}`;
  readonly rowKey = (row: Transaction) => row.id;
  readonly result = computed(() => this.failed() ? emptyPage : readTransactionPage(this.filters(), this.page(), this.pageSize));
  readonly resultsMessage = computed(() => {
    const {rows, total} = this.result();
    if (!total) return '';
    const start = this.page() * this.pageSize + 1;
    return `Showing ${start}–${start + rows.length - 1} of ${total} transactions.`;
  });
  readonly columns: readonly UiGridColumn<Transaction>[] = [
    {field: 'id', header: 'Reference'}, {field: 'date', header: 'Date'}, {field: 'description', header: 'Description'},
    {field: 'status', header: 'Status', value: row => statusLabels[row.status]},
    {field: 'amount', header: 'Amount', value: row => decimalAmount(row.amount)},
    {field: 'currency', header: 'Currency', value: row => row.amount.unit},
  ];

  apply(event: SubmitEvent, form: HTMLFormElement) {
    event.preventDefault();
    const data = new FormData(form);
    const [from, to, status] = ['from', 'to', 'status'].map(name => String(data.get(name) ?? ''));
    if (from && to && from > to) {
      this.dateError.set('To date must be on or after From date.');
      const endField = form.querySelector<HTMLInputElement>('#transactions-to');
      this.afterRender(() => endField?.focus());
      return;
    }
    const validStatus = status === 'posted' || status === 'pending' || status === 'reversed' ? status : '';
    this.setFilters({from, to, status: validStatus});
  }

  reset() { this.setFilters(emptyFilters); }

  go(page: number) {
    if (this.failed() || page < 0 || page * this.pageSize >= this.result().total) return;
    this.clearDetail();
    this.page.set(page);
  }

  fail() {
    this.clearDetail();
    this.failed.set(true);
    this.afterRender(() => this.retryRef()?.nativeElement.focus());
  }

  recover() {
    this.failed.set(false);
    this.afterRender(() => this.simulateRef()?.nativeElement.focus());
  }

  open(row: Transaction, event: MouseEvent) {
    this.#opener = event.currentTarget instanceof HTMLButtonElement ? event.currentTarget : null;
    this.detail.set(row);
    this.afterRender(() => this.detailHeadingRef()?.nativeElement.focus());
  }

  close() {
    const opener = this.#opener;
    this.clearDetail();
    this.afterRender(() => opener?.focus());
  }

  exportCsv(scope: 'page' | 'matching') {
    if (this.failed() || !this.result().total) return;
    const rows = scope === 'page' ? this.result().rows : readMatchingTransactions(this.filters());
    // Keep magnitude as exact decimal text; direction carries the sign without formula-like cells.
    const exportColumns: UiGridColumn<Transaction>[] = [
      ...this.columns.filter(column => column.field !== 'amount'),
      {field: 'direction', header: 'Direction', value: row => row.amount.minorUnits.startsWith('-') ? 'Debit' : 'Credit'},
      {field: 'magnitude', header: 'Amount', value: row => decimalAmount(row.amount).replace(/^-/, '')},
    ];
    const url = URL.createObjectURL(new Blob([toCsv(rows, exportColumns)], {type: 'text/csv;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = scope === 'page' ? `transactions-page-${this.page() + 1}.csv` : 'transactions-matching.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  private setFilters(filters: TransactionFilters) {
    this.clearDetail();
    this.dateError.set('');
    this.filters.set(filters);
    this.page.set(0);
  }

  private clearDetail() {
    this.detail.set(null);
    this.#opener = null;
  }

  private afterRender(callback: () => void) { afterNextRender(callback, {injector: this.#injector}); }
}
