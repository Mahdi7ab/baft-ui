import React, {useEffect, useRef} from 'react';
import {BaftAccordion} from '../react/accordion';
import {BaftDataGrid, type DataGridColumn} from '../react/data-grid';
import {Button, StatusBadge} from '../react/primitives';
import {RefIcon} from './ref-icon';
import {BaftRecordDetails} from '../react/record-views';
import {toCsv, type BaftGridQuery} from '../grid';
import {actionRequiredStatus, orderStatuses, type OrderStatus, type SampleOrder, type SampleShipment} from './demo-data';
import {localizedShipmentFields, operationalCopy, operationalNumbers, orderStatusLabel} from './operational-localization';
import {dispatchHref} from './routes';
import type {OrderOperations} from './shipment-scheduling';

function createOrderColumns(english: boolean): DataGridColumn<SampleOrder>[] {
  const t = operationalCopy(english);
  const digits = operationalNumbers(english);
  return [
    {field: 'id', header: t('Order number', 'شماره سفارش'), filterable: false, render: order => <bdi>{order.id}</bdi>},
    {field: 'recipient', header: t('Recipient', 'گیرنده'), footer: t('Page total', 'جمع همین صفحه'),
      render: english ? order => <bdi>{order.recipient}</bdi> : undefined},
    {field: 'quantity', header: t('Quantity', 'تعداد'), footer: page => digits.format(page.reduce((sum, row) => sum + row.quantity, 0)), render: row => digits.format(row.quantity)},
    {field: 'status', header: t('Status', 'وضعیت'), filterable: false,
      // Keep sort, filter, and CSV values stable when switching presentation language.
      value: order => orderStatuses[order.status].label,
      render: order => <StatusBadge tone={orderStatuses[order.status].tone} label={orderStatusLabel(order.status, english)} />},
    {field: 'marked', header: t('Marked', 'نشان'), render: row => row.marked ? <StatusBadge label={t('Marked', 'نشان‌شده')} tone="info" /> : '—'},
  ];
}

export const orderColumns = createOrderColumns(false);
export const orderStatusColumn = orderColumns[3];
export const englishOrderColumns = createOrderColumns(true);

function OrderDetail({order, shipment, onBack, english}: {order: SampleOrder; shipment?: SampleShipment; onBack: () => void; english: boolean}) {
  const t = operationalCopy(english);
  const digits = operationalNumbers(english);
  const title = t('Order details', 'جزئیات سفارش');
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({preventScroll: true});
    heading.current?.scrollIntoView({block: 'nearest', inline: 'start'});
  }, []);
  return <div className="ref-order-detail bf-stack">
    <h3 ref={heading} tabIndex={-1}>{title} <bdi>{order.id}</bdi></h3>
    <BaftRecordDetails label={`${title} ${order.id}`} fields={[
      {label: t('Order number', 'شماره سفارش'), value: order.id}, {label: t('Recipient', 'گیرنده'), value: order.recipient},
      {label: t('Quantity', 'تعداد'), value: digits.format(order.quantity)}, {label: t('Status', 'وضعیت'), value: orderStatusLabel(order.status, english)},
      ...(shipment ? localizedShipmentFields(shipment, english) : [{label: t('Shipment', 'ارسال'), value: t('Not yet scheduled', 'هنوز هماهنگ نشده است')}]),
    ]}/>
    <BaftAccordion label={t('Delivery information', 'اطلاعات تحویل')} items={[{id: 'note', label: t('Delivery note', 'یادداشت تحویل'), content: order.note}]} />
    <div className="ref-order-detail-actions bf-cluster">
      <Button variant="secondary" onClick={onBack}><RefIcon name="previous" directional />{t('Back to results', 'بازگشت به نتایج')}</Button>
      {!shipment && order.status === actionRequiredStatus &&
        <a className="bf-button" data-variant="primary" href={dispatchHref(order.id)}><RefIcon name="delivery" />{t('Schedule shipment', 'هماهنگی ارسال')}</a>}
    </div>
  </div>;
}

export function ordersInView(orders: readonly SampleOrder[], marked: boolean, status?: OrderStatus) {
  return orders.filter(order => (!status || order.status === status) && (!marked || order.marked));
}

export function OrderGrid({data, query, onQueryChange, marked, status, english = false}: {
  data: OrderOperations; query: BaftGridQuery; onQueryChange: (next: BaftGridQuery) => void; marked: boolean; status?: OrderStatus; english?: boolean;
}) {
  const t = operationalCopy(english);
  const label = t('Orders', 'سفارش‌ها');
  const columns = english ? englishOrderColumns : orderColumns;
  const rows = ordersInView(data.orders, marked, status);
  const hasFilters = status || marked || Object.values(query.filters).some(value => value.trim());
  const emptyText = hasFilters
    ? t('No orders match these filters. Check the order number or clear the filters.', 'سفارشی با این فیلترها پیدا نشد. شمارهٔ سفارش را بررسی کنید یا فیلترها را پاک کنید.')
    : t('No orders found.', 'سفارشی پیدا نشد.');
  return <section className="order-grid" lang={english ? 'en' : undefined}><h2>{label}</h2>
    <p className="ref-lead">{t('To view details, select the button next to the order number.', 'برای دیدن جزئیات، دکمهٔ کنار شمارهٔ سفارش را بزنید.')}</p>
    <BaftDataGrid language={english ? 'en' : 'fa'} sortable filterable selectable configurable paginated query={query} onQueryChange={onQueryChange}
      exportFormats={['csv']} onExport={request => {
      const visible = request.fields.flatMap(field => columns.filter(column => column.field === field));
      const file = new Blob([toCsv(request.rows, visible)], {type: 'text/csv;charset=utf-8'});
      const url = URL.createObjectURL(file);
      const link = document.createElement('a'); link.href = url; link.download = 'baft-orders.csv';
      link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    }} label={label} rows={rows} columns={columns} rowKey={row => row.id}
      emptyText={emptyText} detailRowLabel={row => `${t('Order', 'سفارش')} ${row.id}`}
      renderDetail={(row, {close}) => <OrderDetail english={english} order={row} onBack={close}
        shipment={data.shipments.find(shipment => shipment.orderId === row.id)} />} />
  </section>;
}
