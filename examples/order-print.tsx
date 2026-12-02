import React from 'react';
import {queryRows, type BaftGridQuery} from '../grid';
import {Button, type State} from '../react/primitives';
import {orderStatuses, type OrderStatus, type SampleOrder} from './demo-data';
import {demoStateTitles} from './demo-scenario';
import {orderColumns, ordersInView} from './order-grid';
import './order-print.css';

const digits = new Intl.NumberFormat('fa');

export function OrderPrintAction() {
  return <Button type="button" variant="secondary" className="bf-no-print ref-order-print-action" onClick={() => window.print()}>
    چاپ گزارش سفارش‌ها
  </Button>;
}

export function OrderPrintReport({orders, query, marked, status, state}: {
  orders: readonly SampleOrder[]; query: BaftGridQuery; marked: boolean; status?: OrderStatus; state: State;
}) {
  const matches = state === 'ready' ? queryRows(ordersInView(orders, marked, status), orderColumns, query) : [];
  const filters = [status && orderStatuses[status].label, marked && 'فقط سفارش‌های نشان‌شده',
    ...orderColumns.flatMap(({field, header}) => {
      const term = query.filters[field]?.trim();
      return term ? [`${header}: ${term}`] : [];
    })].filter(Boolean);
  return <section className="bf-print-document bf-print-only ref-order-print" lang="fa" dir="rtl" aria-labelledby="order-print-title">
    <h1 id="order-print-title">گزارش سفارش‌ها</h1>
    <p className="ref-order-print-filters">فیلترها: {filters.length ? filters.join('، ') : 'بدون فیلتر'}</p>
    {state === 'loading' || state === 'error' ? <p>{demoStateTitles[state]}</p> : <>
      <p>تعداد سفارش‌ها: {digits.format(matches.length)}</p>
      {matches.length ? <table className="bf-print-table">
        <caption>جزئیات سفارش‌های این گزارش</caption>
        <thead><tr>{orderColumns.map(({field, header}) => <th key={field} scope="col">{header}</th>)}</tr></thead>
        <tbody>{matches.map(order => <tr key={order.id}>
          <th scope="row"><bdi>{order.id}</bdi></th><td>{order.recipient}</td><td>{digits.format(order.quantity)}</td>
          <td>{orderStatuses[order.status].label}</td><td>{order.marked ? 'نشان‌شده' : '—'}</td>
        </tr>)}</tbody>
      </table> : <p className="ref-order-print-empty">{filters.length ? 'سفارشی با این فیلترها پیدا نشد.' : 'سفارشی پیدا نشد.'}</p>}
    </>}
  </section>;
}
