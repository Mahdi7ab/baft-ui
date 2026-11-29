import {Component, computed, signal} from '@angular/core';
import {BaftDataGridComponent, UiButtonComponent, defaultQuery, type BaftGridQuery, type UiGridColumn} from '../../angular';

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
  imports: [BaftDataGridComponent, UiButtonComponent],
  template: `
    <div lang="fa" dir="rtl" style="min-inline-size: 0">
      <p>داده‌ها ساختگی‌اند. در فیلتر شهر مقصد، «رشت» را برای دیدن یک نتیجه و «تبریز» را برای دیدن حالت بی‌نتیجه وارد کنید.</p>
      <div style="display: flex; flex-wrap: wrap; gap: var(--ui-space-2)">
        <button app-button variant="secondary" (click)="toggleSource()">
          {{ sourceEmpty() ? 'بازگرداندن داده‌های نمونه' : 'نمایش منبع خالی' }}
        </button>
        <button app-button variant="ghost" (click)="clearFilter()">پاک‌کردن فیلتر</button>
      </div>
      <p role="status">تعداد ردیف‌های منبع: {{ rows().length.toLocaleString('fa') }}</p>
      <baft-data-grid
        label="مرسوله‌های نمونه"
        [rows]="rows()"
        [columns]="columns"
        [rowKey]="rowKey"
        filterable
        [(query)]="query"
        [emptyText]="emptyText()"
      />
    </div>
  `,
})
export class DataGridExampleComponent {
  readonly columns: readonly UiGridColumn<Shipment>[] = [
    {field: 'city', header: 'شهر مقصد', width: 118},
    {field: 'status', header: 'وضعیت', width: 90, filterable: false},
  ];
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
    this.query.set(defaultQuery());
  }
}
