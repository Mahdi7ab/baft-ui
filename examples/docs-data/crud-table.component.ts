import {Component, signal} from '@angular/core';
import {GenericCrudTableComponent, type CrudAction, type CrudColumn} from '../../angular';

type Order = {id: number; recipient: string; status: string; city: string};

const digits = new Intl.NumberFormat('fa-IR', {useGrouping: false});

// Load styles/tokens.css and styles/crud.css globally in the host application.
@Component({
  selector: 'app-crud-table-example',
  standalone: true,
  imports: [GenericCrudTableComponent],
  host: {style: 'display: block; min-inline-size: 0'},
  template: `
    <div lang="fa" dir="rtl" style="min-inline-size: 0">
      <p>شماره یا نام گیرنده را در کادر «جست‌وجو» وارد کنید، یا برای مرتب‌سازی روی عنوان ستون بزنید.</p>
      <baft-generic-crud-table
        locale="fa"
        title="سفارش‌های فروشگاه"
        [rows]="orders"
        [columns]="columns"
        [rowKey]="rowKey"
        [actions]="actions"
        (action)="selectOrder($event)"
      />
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
