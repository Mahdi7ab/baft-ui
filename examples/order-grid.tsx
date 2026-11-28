import React from 'react';
import { DataGrid, StatusBadge, type DataGridColumn, type State } from '../react';

type Order = { id: string; recipient: string; quantity: number; marked: boolean; note: string };
const orders: readonly Order[] = [
  { id: '۱۰۲۴', recipient: 'فروشگاه آبان', quantity: 4, marked: true, note: 'تحویل در شیفت صبح' },
  { id: '۱۰۲۵', recipient: 'فروشگاه بهار', quantity: 2, marked: false, note: 'هماهنگی پیش از ارسال' },
];
const digits = new Intl.NumberFormat('fa');
const columns: DataGridColumn<Order>[] = [
  { field: 'id', header: 'شماره سفارش' },
  { field: 'recipient', header: 'گیرنده' },
  { field: 'quantity', header: 'تعداد', render: row => digits.format(row.quantity) },
  { field: 'marked', header: 'نشان', render: row => row.marked ? <StatusBadge label="نشان‌شده" tone="info" /> : '—' },
];
const normalize = (text: string) => text.trim().replace(/[۰-۹]/g, n => String(n.charCodeAt(0) - 1776))
  .replace(/[٠-٩]/g, n => String(n.charCodeAt(0) - 1632));

export function OrderGrid({ filter, marked, state }: { filter: string; marked: boolean; state: State }) {
  const rows = state === 'empty' ? [] : orders.filter(order => (!marked || order.marked) && normalize(order.id).includes(normalize(filter)));
  return <section className="order-grid"><h2>سفارش‌ها</h2>
    <DataGrid label="سفارش‌ها" rows={rows} columns={columns} rowKey={row => row.id}
      loading={state === 'loading'} loadError={state === 'error' ? 'دریافت سفارش‌ها ناموفق بود.' : null}
      emptyText="سفارشی پیدا نشد." detailRowLabel={row => `سفارش ${row.id}`}
      renderDetail={row => <p>{row.note}</p>} />
  </section>;
}
