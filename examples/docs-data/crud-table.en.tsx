import {useState} from 'react';
import {GenericCrudTable, type CrudAction, type CrudColumn} from '../../react';
import '../../styles/tokens.css';
import '../../styles/crud.css';

type Order = {id: number; recipient: string; status: string; city: string};

const orders: readonly Order[] = [
  {id: 1028, recipient: 'Maryam Kiani', status: 'Ready to ship', city: 'Karaj'},
  {id: 1021, recipient: 'Ali Rezaei', status: 'Shipped', city: 'Rasht'},
  {id: 1034, recipient: 'Sara Mohammadi', status: 'Awaiting packing', city: 'Shiraz'},
];
const digits = new Intl.NumberFormat('en', {useGrouping: false});
const columns: readonly CrudColumn<Order>[] = [
  {key: 'id', header: 'Order number', format: order => digits.format(order.id)},
  {key: 'recipient', header: 'Recipient'},
  {key: 'status', header: 'Status'},
];
const actions: readonly CrudAction<Order>[] = [{id: 'details', label: 'Details'}];
const rowKey = (order: Order) => order.id;

export default function CrudTableExample() {
  const [selected, setSelected] = useState<Order | null>(null);

  return (
    <div lang="en" dir="ltr" style={{minInlineSize: 0}}>
      <p>Use <bdi dir="ltr" lang="en">Search</bdi> to find an order by number or recipient, or select a column heading to sort.</p>
      <GenericCrudTable
        locale="en"
        title="Store orders"
        rows={orders}
        columns={columns}
        rowKey={rowKey}
        actions={actions}
        onAction={(id, order) => { if (id === 'details') setSelected(order); }}
      />
      <p role="status">
        {selected ? (
          <>Order <bdi>{digits.format(selected.id)}</bdi> for {selected.recipient}; shipping destination: {selected.city}.</>
        ) : 'Select Details on an order to see its shipping destination.'}
      </p>
    </div>
  );
}
