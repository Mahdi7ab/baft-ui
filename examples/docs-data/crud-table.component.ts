import {Component, signal, ViewEncapsulation} from '@angular/core';
import {GenericCrudTableComponent, type CrudAction, type CrudColumn} from '../../angular';

type Order = {id: number; recipient: string; status: string; city: string};

const digits = new Intl.NumberFormat('fa-IR', {useGrouping: false});

// Load styles/tokens.css and styles/crud.css globally in the host application.
@Component({
  selector: 'app-crud-table-example',
  standalone: true,
  imports: [GenericCrudTableComponent],
  host: {style: 'display: block; min-inline-size: 0'},
  // The example-specific selectors also reach the table's own scroll wrapper.
  encapsulation: ViewEncapsulation.None,
  styles: [`
    .docs-crud-scroll .baft-crud { inline-size: max-content; min-inline-size: 100%; }
    .docs-crud-scroll .baft-crud > :is(h2, .baft-crud-tools, p) {
      position: sticky;
      inset-inline-start: 0;
      inline-size: 100cqi;
    }
    .docs-crud-scroll .baft-crud-scroll { overflow: visible; }
    .docs-crud-scroll table { min-inline-size: 26rem; }
    .docs-crud-scroll { max-inline-size: 100%; overflow-x: auto; container-type: inline-size; }
    .docs-crud-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }
  `],
  template: `
    <div lang="fa" dir="rtl" style="min-inline-size: 0">
      <p>شماره یا نام گیرنده را در کادر <bdi dir="ltr" lang="en">Search</bdi> جست‌وجو کنید، یا برای مرتب‌سازی روی عنوان ستون بزنید.</p>
      <div class="docs-crud-scroll" role="region" aria-label="ناحیهٔ پیمایش سفارش‌ها" tabindex="0">
        <baft-generic-crud-table
          title="سفارش‌های فروشگاه"
          [rows]="orders"
          [columns]="columns"
          [rowKey]="rowKey"
          [actions]="actions"
          (action)="selectOrder($event)"
        />
      </div>
      <p role="status">
        @if (selected(); as order) {
          سفارش <bdi>{{ digits.format(order.id) }}</bdi> برای {{ order.recipient }}؛ مقصد ارسال: {{ order.city }}.
        } @else {
          برای دیدن مقصد ارسال، «جزئیات» یکی از سفارش‌ها را بزنید.
        }
      </p>
    </div>
  `,
})
export class CrudTableExampleComponent {
  readonly orders: readonly Order[] = [
    {id: 1028, recipient: 'مریم کیانی', status: 'آمادهٔ ارسال', city: 'کرج'},
    {id: 1021, recipient: 'علی رضایی', status: 'ارسال‌شده', city: 'رشت'},
    {id: 1034, recipient: 'سارا محمدی', status: 'در انتظار بسته‌بندی', city: 'شیراز'},
  ];
  readonly digits = digits;
  readonly columns: readonly CrudColumn<Order>[] = [
    {key: 'id', header: 'شمارهٔ سفارش', format: order => digits.format(order.id)},
    {key: 'recipient', header: 'گیرنده'},
    {key: 'status', header: 'وضعیت'},
  ];
  readonly actions: readonly CrudAction<Order>[] = [{id: 'details', label: 'جزئیات'}];
  readonly rowKey = (order: Order) => order.id;
  readonly selected = signal<Order | null>(null);

  selectOrder({id, row}: {id: string; row: Order}) {
    if (id === 'details') this.selected.set(row);
  }
}
