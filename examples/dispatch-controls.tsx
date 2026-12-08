import React, {useEffect, useRef, useState} from 'react';
import {BaftDatePicker, BaftTimePicker} from '../react/calendar';
import {BaftErrorSummary} from '../react/error-summary';
import {Button, FormField, Select, StatusBadge} from '../react/primitives';
import {RefIcon} from './ref-icon';
import {BaftRecordDetails} from '../react/record-views';
import {orderStatuses, sampleDestinations, type SampleOrder} from './demo-data';
import {ordersHref, pageHref} from './routes';
import {destinationLabel, localizedShipmentFields, operationalCopy, orderStatusLabel, scheduleErrorLabel} from './operational-localization';
import {EnglishShipmentPicker} from './english-shipment-picker';
import {ordersAwaitingShipment, type OrderOperations, type ScheduleResult, type ShipmentDraft, type ShipmentErrors} from './shipment-scheduling';

const fieldIds = {
  orderId: 'dispatch-order', destinationKey: 'dispatch-destination',
  deliveryDate: 'dispatch-date', deliveryTime: 'dispatch-time',
} as const;
const fields = Object.keys(fieldIds) as (keyof ShipmentDraft)[];
type Schedule = (draft: ShipmentDraft) => ScheduleResult;

function ShipmentForm({order, pending, onSchedule, onSuccess, focusOrder, english}: {
  order?: SampleOrder; pending: readonly SampleOrder[]; onSchedule: Schedule; onSuccess: (id: string) => void; focusOrder: boolean; english: boolean;
}) {
  const t = operationalCopy(english);
  const formTitle = t('Schedule delivery', 'ثبت زمان و مقصد ارسال');
  const orderLabel = t('Order', 'سفارش');
  const [errors, setErrors] = useState<ShipmentErrors>({});
  const [attempt, setAttempt] = useState(0);
  function clearError(field: keyof ShipmentDraft, value: string | null) {
    if (value && errors[field]) setErrors(previous => ({...previous, [field]: undefined}));
  }
  const errorFor = (field: keyof ShipmentDraft) => scheduleErrorLabel(errors[field], english);
  const dateProps = {label: t('Delivery date', 'تاریخ تحویل'), name: 'deliveryDate', firstControlId: fieldIds.deliveryDate,
    error: errorFor('deliveryDate'), onChange: (value: string | null) => clearError('deliveryDate', value)};
  const timeProps = {label: t('Delivery time', 'ساعت تحویل'), name: 'deliveryTime', firstControlId: fieldIds.deliveryTime,
    error: errorFor('deliveryTime'), onChange: (value: string | null) => clearError('deliveryTime', value)};
  return <section aria-labelledby="dispatch-form-title" className="dispatch-panel">
    <h2 id="dispatch-form-title">{formTitle}</h2>
    {order && <p className="dispatch-order-context">{orderLabel} <bdi>{order.id}</bdi> · {order.recipient}</p>}
    <p className="ref-lead">{t('All fields are required. Shipments are saved only for this demo session.', 'همهٔ فیلدها الزامی‌اند. ثبت ارسال فقط در همین جلسهٔ دمو اثر دارد.')}</p>
    <form className="dispatch-options" noValidate onSubmit={event => {
      event.preventDefault();
      const values = new FormData(event.currentTarget);
      const draft: ShipmentDraft = {
        orderId: order?.id ?? String(values.get('orderId') ?? ''),
        destinationKey: String(values.get('destinationKey') ?? ''),
        deliveryDate: String(values.get('deliveryDate') ?? ''),
        deliveryTime: String(values.get('deliveryTime') ?? ''),
      };
      const result = onSchedule(draft);
      if (result.ok) onSuccess(draft.orderId);
      else { setErrors(result.errors); setAttempt(previous => previous + 1); }
    }}>
      <BaftErrorSummary autoFocus key={attempt} heading={english ? 'Fix the following form errors' : undefined} errors={fields.flatMap(field => {
        const message = errorFor(field);
        return message ? [{message, fieldId: field === 'orderId' && order ? undefined : fieldIds[field]}] : [];
      })} />
      {!order && <FormField id={fieldIds.orderId} label={orderLabel} required error={errorFor('orderId')}>
        {attrs => <Select {...attrs} name="orderId" defaultValue="" controlSize="lg" autoFocus={focusOrder}
          onChange={event => clearError('orderId', event.target.value)}>
          <option value="">{t('Select an order', 'سفارش را انتخاب کنید')}</option>
          {pending.map(row => <option key={row.id} value={row.id}>{row.id} · {row.recipient}</option>)}
        </Select>}
      </FormField>}
      <FormField id={fieldIds.destinationKey} label={t('Destination warehouse', 'انبار مقصد')} required error={errorFor('destinationKey')}>
        {attrs => <Select {...attrs} name="destinationKey" defaultValue="" controlSize="lg"
          onChange={event => clearError('destinationKey', event.target.value)}>
          <option value="">{t('Select a warehouse', 'انبار را انتخاب کنید')}</option>
          {sampleDestinations.map(destination => <option key={destination.key} value={destination.key}>{destinationLabel(destination, english)}</option>)}
        </Select>}
      </FormField>
      {english ? <>
        <EnglishShipmentPicker kind="date" {...dateProps} />
        <EnglishShipmentPicker kind="time" {...timeProps} />
      </> : <>
        <BaftDatePicker {...dateProps} />
        <BaftTimePicker {...timeProps} />
      </>}
      <Button type="submit" size="lg"><RefIcon name="checkmark" />{t('Save shipment', 'ثبت زمان و مقصد ارسال')}</Button>
    </form>
  </section>;
}

/** All changes stay in the reference app's local order and shipment state. */
export function DispatchControls({data, orderId, onSchedule, english = false}: {data: OrderOperations; orderId?: string; onSchedule: Schedule; english?: boolean}) {
  const t = operationalCopy(english);
  const orderLabel = t('Order', 'سفارش');
  const shipmentLabel = (id: string) => english ? `Shipment for order ${id}` : `ارسال سفارش ${id}`;
  const anotherOrder = t('Select another order', 'انتخاب سفارش دیگر');
  const [submittedId, setSubmittedId] = useState<string | null>();
  const confirmation = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (submittedId) confirmation.current?.focus();
  }, [submittedId]);

  const pending = ordersAwaitingShipment(data);
  const visibleOrderId = submittedId ?? orderId;
  const order = data.orders.find(row => row.id === visibleOrderId);
  const shipment = data.shipments.find(row => row.orderId === visibleOrderId);
  const canSchedule = !submittedId && (orderId === undefined ? pending.length > 0 : pending.some(row => row.id === orderId));

  return <div className="dispatch-controls" lang={english ? 'en' : undefined}>
    {canSchedule ? <ShipmentForm english={english} order={order} pending={pending} onSchedule={onSchedule}
      onSuccess={setSubmittedId} focusOrder={submittedId === null} /> :
      <section aria-labelledby="dispatch-result-title" className="dispatch-panel">
        <h2 id="dispatch-result-title" className="ref-icon-label" ref={confirmation} tabIndex={-1}>
          <RefIcon name={submittedId ? 'checkmark' : 'info'} />
          {submittedId ? t('Shipment scheduled', 'زمان و مقصد ارسال ثبت شد')
            : order ? t('Order shipment status', 'وضعیت هماهنگی سفارش')
            : orderId === undefined ? t('No orders awaiting shipment', 'سفارشی در انتظار هماهنگی نیست')
            : t('Order not found', 'سفارش پیدا نشد')}
        </h2>
        {order ? <>
          <p className="dispatch-order-context">
            <span>{orderLabel} <bdi>{order.id}</bdi> · {order.recipient}</span>
            <StatusBadge tone={orderStatuses[order.status].tone} label={orderStatusLabel(order.status, english)} />
          </p>
          {shipment && <BaftRecordDetails label={shipmentLabel(order.id)} fields={localizedShipmentFields(shipment, english)} />}
        </> : <p className="ref-lead">{orderId === undefined ? t('Return to the dashboard to track orders.', 'برای پیگیری سفارش‌ها به میز عملیات برگردید.')
          : t('This link does not point to a valid demo order.', 'این پیوند به یک سفارش معتبر در دمو اشاره نمی‌کند.')}</p>}
        <div className="dispatch-actions bf-cluster">
          <a className="bf-button" data-variant={submittedId ? 'primary' : 'secondary'} href={submittedId || orderId === undefined ? pageHref('demo') : ordersHref()}>
            <RefIcon name={submittedId || orderId === undefined ? 'dashboard' : 'list'} />
            {submittedId || orderId === undefined ? t('Back to dashboard', 'بازگشت به داشبورد') : t('View orders', 'مشاهدهٔ سفارش‌ها')}
          </a>
          {pending.length > 0 && (orderId !== undefined ? <a className="bf-button" data-variant="secondary" href={pageHref('dispatch')}><RefIcon name="list" />{anotherOrder}</a> :
            <Button variant="secondary" onClick={() => setSubmittedId(null)}><RefIcon name="list" />{anotherOrder}</Button>)}
        </div>
      </section>}
    <section className="dispatch-records" aria-labelledby="dispatch-records-title">
      <h2 id="dispatch-records-title">{t('Sample shipments', 'ارسال‌های نمونه')}</h2>
      <ul role="list">
        {data.shipments.map(record => <li key={record.orderId}>
          <BaftRecordDetails label={shipmentLabel(record.orderId)} fields={[
            {label: t('Order number', 'شماره سفارش'), value: record.orderId}, ...localizedShipmentFields(record, english),
          ]}/>
        </li>)}
      </ul>
    </section>
  </div>;
}
