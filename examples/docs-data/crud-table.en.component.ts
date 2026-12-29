import {Component, signal} from '@angular/core';
import {GenericCrudTableComponent, type CrudAction, type CrudColumn} from '../../angular';

type Order = {id: number; recipient: string; status: string; city: string};

const digits = new Intl.NumberFormat('en', {useGrouping: false});

// Load styles/tokens.css and styles/crud.css globally in the host application.
@Component({
  selector: 'app-crud-table-example',
  standalone: true,
  imports: [GenericCrudTableComponent],
  host: {style: 'display: block; min-inline-size: 0'},
  template: `
    <div lang="en" dir="ltr" style="min-inline-size: 0">
      <p>Use <bdi dir="ltr" lang="en">Search</bdi> to find an order by number or recipient, or select a column heading to sort.</p>
      <baft-generic-crud-table
        locale="en"
        title="Store orders"
        [rows]="orders"
        [columns]="columns"
        [rowKey]="rowKey"
        [actions]="actions"
        (action)="selectOrder($event)"
      />
      <p role="status">
        @if (selected(); as order) {
          Order <bdi>{{ digits.format(order.id) }}</bdi> for {{ order.recipient }}; shipping destination: {{ order.city }}.
        } @else {
          Select Details on an order to see its shipping destination.
        }
      </p>
    </div>
  `,
})
export class CrudTableExampleComponent {
  readonly orders: readonly Order[] = [
    {id: 1028, recipient: 'Maryam Kiani', status: 'Ready to ship', city: 'Karaj'},
    {id: 1021, recipient: 'Ali Rezaei', status: 'Shipped', city: 'Rasht'},
    {id: 1034, recipient: 'Sara Mohammadi', status: 'Awaiting packing', city: 'Shiraz'},
  ];
  readonly digits = digits;
  readonly columns: readonly CrudColumn<Order>[] = [
    {key: 'id', header: 'Order number', format: order => digits.format(order.id)},
    {key: 'recipient', header: 'Recipient'},
    {key: 'status', header: 'Status'},
  ];
  readonly actions: readonly CrudAction<Order>[] = [{id: 'details', label: 'Details'}];
  readonly rowKey = (order: Order) => order.id;
  readonly selected = signal<Order | null>(null);

  selectOrder({id, row}: {id: string; row: Order}) {
    if (id === 'details') this.selected.set(row);
  }
}
