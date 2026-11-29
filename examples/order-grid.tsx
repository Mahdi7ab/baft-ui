import React from 'react';
import {BaftAccordion} from '../react/accordion';
import {BaftDataGrid, type DataGridColumn} from '../react/data-grid';
import {StatusBadge, type State} from '../react/primitives';
import {BaftRecordDetails} from '../react/record-views';
import {toCsv} from '../grid';
import {orderStatuses, sampleOrders, sampleShipmentForOrder, type OrderStatus, type SampleOrder} from './demo-data';
import {shipmentFields} from './shipment-fields';

const digits = new Intl.NumberFormat('fa');
export const orderStatusColumn: DataGridColumn<SampleOrder> = {
  field: 'status', header: 'وضعیت', filterable: false,
  value: order => orderStatuses[order.status].label,
  render: order => <StatusBadge {...orderStatuses[order.status]} />,
};
const columns: DataGridColumn<SampleOrder>[] = [
  { field: 'id', header: 'شماره سفارش' },
  { field: 'recipient', header: 'گیرنده', footer: 'جمع همین صفحه' },
  { field: 'quantity', header: 'تعداد', footer: page => digits.format(page.reduce((sum, row) => sum + row.quantity, 0)), render: row => digits.format(row.quantity) },
  orderStatusColumn,
  { field: 'marked', header: 'نشان', render: row => row.marked ? <StatusBadge label="نشان‌شده" tone="info" /> : '—' },
];
const normalize = (text: string) => text.trim().replace(/[۰-۹]/g, n => String(n.charCodeAt(0) - 1776))
  .replace(/[٠-٩]/g, n => String(n.charCodeAt(0) - 1632));

export function OrderGrid({filter, marked, status, state}: {filter: string; marked: boolean; status?: OrderStatus; state: State}) {
  const orderNumber = normalize(filter);
  const rows = state === 'empty' ? [] : sampleOrders.filter(order =>
    (!status || order.status === status) && (!marked || order.marked) && normalize(order.id).includes(orderNumber));
  const emptyText = status && state === 'ready' ? 'سفارشی با این وضعیت و فیلترها پیدا نشد.' : 'سفارشی پیدا نشد.';
  return <section className="order-grid"><h2>سفارش‌ها</h2>
    <BaftDataGrid sortable filterable selectable configurable paginated pageSize={2} exportFormats={['csv']} onExport={request => {
      const visible = request.fields.flatMap(field => columns.filter(column => column.field === field));
      const file = new Blob([toCsv(request.rows, visible)], {type: 'text/csv;charset=utf-8'});
      const url = URL.createObjectURL(file);
      const link = document.createElement('a'); link.href = url; link.download = 'baft-orders.csv';
      link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    }} label="سفارش‌ها" rows={rows} columns={columns} rowKey={row => row.id}
      loading={state === 'loading'} loadError={state === 'error' ? 'دریافت سفارش‌ها ناموفق بود.' : null}
      emptyText={emptyText} detailRowLabel={row => `سفارش ${row.id}`}
      renderDetail={row => {
        const shipment = sampleShipmentForOrder(row.id);
        return <>
          <BaftRecordDetails label={`جزئیات سفارش ${row.id}`} fields={[
            {label:'شماره سفارش',value:row.id}, {label:'گیرنده',value:row.recipient},
            {label:'تعداد',value:digits.format(row.quantity)}, {label:'وضعیت',value:orderStatuses[row.status].label},
            ...(shipment ? shipmentFields(shipment) : [{label: 'ارسال', value: 'هنوز هماهنگ نشده است'}]),
          ]}/>
          <BaftAccordion label="اطلاعات تحویل" items={[{id:'note',label:'یادداشت تحویل',content:row.note}]}/>
        </>;
      }} />
  </section>;
}
