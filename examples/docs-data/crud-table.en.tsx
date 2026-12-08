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

// Let the named, focusable region scroll instead of nesting two scroll areas.
const exampleStyles = `
  .docs-crud-scroll { max-inline-size: 100%; overflow-x: auto; container-type: inline-size; }
  .docs-crud-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }
  .docs-crud-scroll .baft-crud { inline-size: max-content; min-inline-size: 100%; }
  .docs-crud-scroll .baft-crud > :is(h2, .baft-crud-tools, p) {
    position: sticky;
    inset-inline-start: 0;
    inline-size: 100cqi;
  }
  .docs-crud-scroll .baft-crud-scroll { overflow: visible; }
  .docs-crud-scroll table { min-inline-size: 26rem; }
`;

export default function CrudTableExample() {
  const [selected, setSelected] = useState<Order | null>(null);

  return (
    <div lang="en" dir="ltr" style={{minInlineSize: 0}}>
      <style>{exampleStyles}</style>
      <p>Use <bdi dir="ltr" lang="en">Search</bdi> to find an order by number or recipient, or select a column heading to sort.</p>
      <div className="docs-crud-scroll" role="region" aria-label="Scrollable orders table" tabIndex={0}>
        <GenericCrudTable
          title="Store orders"
          rows={orders}
          columns={columns}
          rowKey={rowKey}
          actions={actions}
          onAction={(id, order) => { if (id === 'details') setSelected(order); }}
        />
      </div>
      <p role="status">
        {selected ? (
          <>Order <bdi>{digits.format(selected.id)}</bdi> for {selected.recipient}; shipping destination: {selected.city}.</>
        ) : 'Select Details on an order to see its shipping destination.'}
      </p>
    </div>
  );
}
