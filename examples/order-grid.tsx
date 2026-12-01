import React, {useEffect, useRef} from 'react';
import {BaftAccordion} from '../react/accordion';
import {BaftDataGrid, type DataGridColumn} from '../react/data-grid';
import {Button, StatusBadge} from '../react/primitives';
import {RefIcon} from './ref-icon';
import {BaftRecordDetails} from '../react/record-views';
import {toCsv, type BaftGridQuery} from '../grid';
import {actionRequiredStatus, orderStatuses, type OrderStatus, type SampleOrder, type SampleShipment} from './demo-data';
import {shipmentFields} from './shipment-fields';
import {dispatchHref} from './routes';
import type {OrderOperations} from './shipment-scheduling';

const digits = new Intl.NumberFormat('fa');
export const orderStatusColumn: DataGridColumn<SampleOrder> = {
  field: 'status', header: 'وضعیت', filterable: false,
  value: order => orderStatuses[order.status].label,
  render: order => <StatusBadge {...orderStatuses[order.status]} />,
};
export const orderColumns: DataGridColumn<SampleOrder>[] = [
  { field: 'id', header: 'شماره سفارش', filterable: false, render: order => <bdi>{order.id}</bdi> },
  { field: 'recipient', header: 'گیرنده', footer: 'جمع همین صفحه' },
  { field: 'quantity', header: 'تعداد', footer: page => digits.format(page.reduce((sum, row) => sum + row.quantity, 0)), render: row => digits.format(row.quantity) },
  orderStatusColumn,
  { field: 'marked', header: 'نشان', render: row => row.marked ? <StatusBadge label="نشان‌شده" tone="info" /> : '—' },
];
function OrderDetail({order, shipment, onBack}: {order: SampleOrder; shipment?: SampleShipment; onBack: () => void}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({preventScroll: true});
    heading.current?.scrollIntoView({block: 'nearest', inline: 'start'});
  }, []);
  return <div className="ref-order-detail bf-stack">
    <h3 ref={heading} tabIndex={-1}>جزئیات سفارش <bdi>{order.id}</bdi></h3>
    <BaftRecordDetails label={`جزئیات سفارش ${order.id}`} fields={[
      {label: 'شماره سفارش', value: order.id}, {label: 'گیرنده', value: order.recipient},
      {label: 'تعداد', value: digits.format(order.quantity)}, {label: 'وضعیت', value: orderStatuses[order.status].label},
      ...(shipment ? shipmentFields(shipment) : [{label: 'ارسال', value: 'هنوز هماهنگ نشده است'}]),
    ]}/>
    <BaftAccordion label="اطلاعات تحویل" items={[{id: 'note', label: 'یادداشت تحویل', content: order.note}]} />
    <div className="ref-order-detail-actions bf-cluster">
      <Button variant="secondary" onClick={onBack}><RefIcon name="previous" directional />بازگشت به نتایج</Button>
      {!shipment && order.status === actionRequiredStatus &&
        <a className="bf-button" data-variant="primary" href={dispatchHref(order.id)}><RefIcon name="delivery" />هماهنگی ارسال</a>}
    </div>
  </div>;
}

export function ordersInView(orders: readonly SampleOrder[], marked: boolean, status?: OrderStatus) {
  return orders.filter(order => (!status || order.status === status) && (!marked || order.marked));
}

export function OrderGrid({data, query, onQueryChange, marked, status}: {
  data: OrderOperations; query: BaftGridQuery; onQueryChange: (next: BaftGridQuery) => void; marked: boolean; status?: OrderStatus;
}) {
  const rows = ordersInView(data.orders, marked, status);
  const hasFilters = status || marked || Object.values(query.filters).some(value => value.trim());
  const emptyText = hasFilters
    ? 'سفارشی با این فیلترها پیدا نشد. شمارهٔ سفارش را بررسی کنید یا فیلترها را پاک کنید.' : 'سفارشی پیدا نشد.';
  return <section className="order-grid"><h2>سفارش‌ها</h2>
    <p className="ref-lead">برای دیدن جزئیات، دکمهٔ کنار شمارهٔ سفارش را بزنید.</p>
    <BaftDataGrid sortable filterable selectable configurable paginated query={query} onQueryChange={onQueryChange}
      exportFormats={['csv']} onExport={request => {
      const visible = request.fields.flatMap(field => orderColumns.filter(column => column.field === field));
      const file = new Blob([toCsv(request.rows, visible)], {type: 'text/csv;charset=utf-8'});
      const url = URL.createObjectURL(file);
      const link = document.createElement('a'); link.href = url; link.download = 'baft-orders.csv';
      link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    }} label="سفارش‌ها" rows={rows} columns={orderColumns} rowKey={row => row.id}
      emptyText={emptyText} detailRowLabel={row => `سفارش ${row.id}`}
      renderDetail={(row, {close}) => <OrderDetail order={row} onBack={close}
        shipment={data.shipments.find(shipment => shipment.orderId === row.id)} />} />
  </section>;
}
