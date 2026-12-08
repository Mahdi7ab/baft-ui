import React from 'react';
import {queryRows, type BaftGridQuery} from '../grid';
import {Button, type State} from '../react/primitives';
import type {OrderStatus, SampleOrder} from './demo-data';
import {demoStateTitles, englishDemoStates} from './demo-scenario';
import {englishOrderColumns, orderColumns, ordersInView} from './order-grid';
import {operationalCopy, operationalNumbers, orderStatusLabel} from './operational-localization';
import './order-print.css';

export function OrderPrintAction({english = false}: {english?: boolean} = {}) {
  const t = operationalCopy(english);
  return <Button type="button" variant="secondary" className="bf-no-print ref-order-print-action" onClick={() => window.print()}>
    {t('Print order report', 'چاپ گزارش سفارش‌ها')}
  </Button>;
}

export function OrderPrintReport({orders, query, marked, status, state, english = false}: {
  orders: readonly SampleOrder[]; query: BaftGridQuery; marked: boolean; status?: OrderStatus; state: State; english?: boolean;
}) {
  const t = operationalCopy(english);
  const digits = operationalNumbers(english);
  const columns = english ? englishOrderColumns : orderColumns;
  const matches = state === 'ready' ? queryRows(ordersInView(orders, marked, status), columns, query) : [];
  const filters = [status && orderStatusLabel(status, english), marked && t('Marked orders only', 'فقط سفارش‌های نشان‌شده'),
    ...columns.flatMap(({field, header}) => {
      const term = query.filters[field]?.trim();
      return term ? [`${header}: ${term}`] : [];
    })].filter(Boolean);
  return <section className="bf-print-document bf-print-only ref-order-print" lang={t('en', 'fa')} dir={t('ltr', 'rtl')} aria-labelledby="order-print-title">
    <h1 id="order-print-title">{t('Order report', 'گزارش سفارش‌ها')}</h1>
    <p className="ref-order-print-filters">{t('Filters:', 'فیلترها:')} {filters.length ? filters.join(t(', ', '، ')) : t('No filters', 'بدون فیلتر')}</p>
    {state === 'loading' || state === 'error' ? <p>{(english ? englishDemoStates : demoStateTitles)[state]}</p> : <>
      <p>{t('Order count:', 'تعداد سفارش‌ها:')} {digits.format(matches.length)}</p>
      {matches.length ? <table className="bf-print-table">
        <caption>{t('Details of orders in this report', 'جزئیات سفارش‌های این گزارش')}</caption>
        <thead><tr>{columns.map(({field, header}) => <th key={field} scope="col">{header}</th>)}</tr></thead>
        <tbody>{matches.map(order => <tr key={order.id}>
          <th scope="row"><bdi>{order.id}</bdi></th><td>{english ? <bdi>{order.recipient}</bdi> : order.recipient}</td><td>{digits.format(order.quantity)}</td>
          <td>{orderStatusLabel(order.status, english)}</td><td>{order.marked ? t('Marked', 'نشان‌شده') : '—'}</td>
        </tr>)}</tbody>
      </table> : <p className="ref-order-print-empty">{filters.length ? t('No orders match these filters.', 'سفارشی با این فیلترها پیدا نشد.') : t('No orders found.', 'سفارشی پیدا نشد.')}</p>}
    </>}
  </section>;
}
