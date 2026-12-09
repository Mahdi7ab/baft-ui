import {Component, computed, signal} from '@angular/core';
import {BaftDataGridComponent, UiButtonComponent, defaultQuery, type BaftGridQuery, UiGridColumnDirective} from '../../angular';

type Shipment = {id: number; city: string; status: string};

const sampleRows: readonly Shipment[] = [
  {id: 1, city: 'تهران', status: 'آمادهٔ ارسال'},
  {id: 2, city: 'رشت', status: 'در مسیر'},
  {id: 3, city: 'شیراز', status: 'تحویل شد'},
];
const emptyRows: readonly Shipment[] = [];

// Load styles/tokens.css globally. The Angular grid and button include their component styles.
@Component({
  selector: 'app-data-grid-example',
  standalone: true,
  imports: [BaftDataGridComponent, UiButtonComponent, UiGridColumnDirective],
  styles: [`
    .list-filters { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2); }
    .list-filters select { font: inherit; color: var(--ui-text); background: var(--ui-surface);
      border: 1px solid var(--ui-control-border); border-radius: 999px; min-block-size: var(--ui-control-compact); padding-inline: var(--ui-space-2); }
    .list-filters select:focus-visible { outline: var(--ui-focus-width) solid var(--ui-primary); }
    .list-identity { display: flex; align-items: center; gap: var(--ui-space-2); }
    .list-identity svg { color: var(--ui-text-muted); flex: none; }
    .list-action { display: grid; place-items: center; margin-inline: auto; inline-size: var(--ui-control-touch); block-size: var(--ui-control-touch);
      color: var(--ui-text); background: transparent; border: 0; border-radius: 50%; }
    .list-action:hover, .list-action[aria-expanded=true] { background: var(--ui-surface-muted); }
    .list-details:not(:empty) { padding: var(--ui-space-3); background: var(--ui-surface-muted); border-radius: var(--ui-radius-md); }
  `],
  template: `
    <div lang="fa" dir="rtl" style="min-inline-size: 0">
      <p>داده‌ها ساختگی‌اند. در فیلتر شهر مقصد، «رشت» را برای دیدن یک نتیجه و «تبریز» را برای دیدن حالت بی‌نتیجه وارد کنید.</p>
      <div class="list-filters">
        <label>وضعیت
          <select #status [value]="query().filters['status'] || ''" (change)="filterStatus(status.value)">
            <option value="">همه وضعیت‌ها</option>
            @for (option of statuses; track option) { <option [value]="option">{{ option }}</option> }
          </select>
        </label>
        <button app-button class="list-source-toggle" variant="secondary" (click)="toggleSource()">
          {{ sourceEmpty() ? 'بازگرداندن داده‌های نمونه' : 'نمایش منبع خالی' }}
        </button>
        <button app-button variant="ghost" (click)="clearFilter()">پاک‌کردن فیلتر</button>
      </div>
      <p role="status">تعداد ردیف‌های منبع: {{ rows().length.toLocaleString('fa') }}</p>
      <ng-template #actions let-row>
        <button type="button" class="list-action" [attr.aria-label]="'جزئیات مرسولهٔ ' + row.city"
          [attr.aria-expanded]="details() === row" [attr.aria-controls]="detailsId" (click)="toggleDetails(row)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>
        </button>
      </ng-template>
      <baft-data-grid
        variant="list" locale="fa" sortable selectable [rowActions]="actions"
        label="مرسوله‌های نمونه"
        [rows]="rows()"
        [rowKey]="rowKey"
        filterable
        [(query)]="query"
        [emptyText]="emptyText()"
      >
        <ng-template uiGridColumn="city" header="شهر مقصد" [width]="144" let-row>
          <span class="list-identity">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" aria-hidden="true"><path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/></svg>
            {{ row.city }}
          </span>
        </ng-template>
        <ng-template uiGridColumn="status" header="وضعیت" [width]="120" [filterable]="false" let-row>{{ row.status }}</ng-template>
      </baft-data-grid>
      <div class="list-details" role="status" [id]="detailsId">@if (details(); as row) {
        <strong>مرسوله {{ row.id }}:</strong> {{ row.city }} · {{ row.status }}
      }</div>
    </div>
  `,
})
export class DataGridExampleComponent {
  private static nextId = 0;
  readonly detailsId = `baft-grid-example-details-${DataGridExampleComponent.nextId++}`;
  readonly statuses = sampleRows.map(row => row.status);
  readonly details = signal<Shipment | null>(null);

  toggleDetails(row: Shipment) {
    this.details.update(current => current === row ? null : row);
  }

  filterStatus(status: string) {
    this.details.set(null);
    this.query.update(query => ({...query, page: 0, filters: {...query.filters, status}}));
  }
  readonly rowKey = (row: Shipment) => row.id;
  readonly sourceEmpty = signal(false);
  readonly rows = computed(() => this.sourceEmpty() ? emptyRows : sampleRows);
  readonly query = signal<BaftGridQuery>(defaultQuery());
  readonly emptyText = computed(() => this.rows().length === 0
    ? 'هنوز مرسوله‌ای در منبع نیست. داده‌های نمونه را بازگردانید.'
    : 'هیچ مرسوله‌ای با این فیلتر پیدا نشد. فیلتر را تغییر دهید یا پاک کنید.');

  toggleSource() {
    this.sourceEmpty.update(empty => !empty);
    this.clearFilter();
  }

  clearFilter() {
    this.details.set(null);
    this.query.update(query => ({...query, page: 0, filters: {}}));
  }
}
