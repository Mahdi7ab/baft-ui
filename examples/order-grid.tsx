import React from 'react';
import { BaftAccordion, BaftDataGrid, BaftRecordDetails, StatusBadge, toCsv, type DataGridColumn, type State } from '../react';

type Order = { id: string; recipient: string; quantity: number; marked: boolean; note: string };
const orders: readonly Order[] = [
  { id: '۱۰۲۴', recipient: 'فروشگاه آبان', quantity: 4, marked: true, note: 'تحویل در شیفت صبح' },
  { id: '۱۰۲۶', recipient: 'کتاب‌فروشی باران', quantity: 12, marked: true, note: 'ارسال با بار نخست' },
  { id: '۱۰۲۷', recipient: 'تعاونی سپید', quantity: 8, marked: false, note: 'تحویل به انبار مرکزی' },
  { id: '۱۰۲۵', recipient: 'فروشگاه بهار', quantity: 2, marked: false, note: 'هماهنگی پیش از ارسال' },
];
const digits = new Intl.NumberFormat('fa');
const columns: DataGridColumn<Order>[] = [
  { field: 'id', header: 'شماره سفارش' },
  { field: 'recipient', header: 'گیرنده', footer: 'جمع همین صفحه' },
  { field: 'quantity', header: 'تعداد', footer: page => digits.format(page.reduce((sum, row) => sum + row.quantity, 0)), render: row => digits.format(row.quantity) },
  { field: 'marked', header: 'نشان', render: row => row.marked ? <StatusBadge label="نشان‌شده" tone="info" /> : '—' },
];
const normalize = (text: string) => text.trim().replace(/[۰-۹]/g, n => String(n.charCodeAt(0) - 1776))
  .replace(/[٠-٩]/g, n => String(n.charCodeAt(0) - 1632));

export function OrderGrid({ filter, marked, state }: { filter: string; marked: boolean; state: State }) {
  const rows = state === 'empty' ? [] : orders.filter(order => (!marked || order.marked) && normalize(order.id).includes(normalize(filter)));
  return <section className="order-grid"><h2>سفارش‌ها</h2>
    <BaftDataGrid sortable filterable selectable configurable paginated pageSize={2} exportFormats={['csv']} onExport={request => {
      const visible = request.fields.flatMap(field => columns.filter(column => column.field === field));
      const file = new Blob([toCsv(request.rows, visible)], {type: 'text/csv;charset=utf-8'});
      const url = URL.createObjectURL(file);
      const link = document.createElement('a'); link.href = url; link.download = 'baft-orders.csv';
      link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    }} label="سفارش‌ها" rows={rows} columns={columns} rowKey={row => row.id}
      loading={state === 'loading'} loadError={state === 'error' ? 'دریافت سفارش‌ها ناموفق بود.' : null}
      emptyText="سفارشی پیدا نشد." detailRowLabel={row => `سفارش ${row.id}`}
      renderDetail={row => <>
        <BaftRecordDetails label={`جزئیات سفارش ${row.id}`} fields={[
          {label:'شماره سفارش',value:row.id}, {label:'گیرنده',value:row.recipient},
          {label:'تعداد',value:digits.format(row.quantity)},
        ]}/>
        <BaftAccordion label="اطلاعات تحویل" items={[{id:'note',label:'یادداشت تحویل',content:row.note}]}/>
      </>} />
  </section>;
}
