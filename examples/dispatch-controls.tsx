import React, {useEffect, useRef, useState} from 'react';
import {BaftDatePicker, BaftTimePicker} from '../react/calendar';
import {BaftErrorSummary} from '../react/error-summary';
import {Button, FormField, Select, StatusBadge} from '../react/primitives';
import {RefIcon} from './ref-icon';
import {BaftRecordDetails} from '../react/record-views';
import {orderStatuses, sampleDestinations, type SampleOrder} from './demo-data';
import {ordersHref, pageHref} from './routes';
import {shipmentFields} from './shipment-fields';
import {ordersAwaitingShipment, type OrderOperations, type ScheduleResult, type ShipmentDraft, type ShipmentErrors} from './shipment-scheduling';

const fieldIds = {
  orderId: 'dispatch-order', destinationKey: 'dispatch-destination',
  deliveryDate: 'dispatch-date', deliveryTime: 'dispatch-time',
} as const;
const fields = Object.keys(fieldIds) as (keyof ShipmentDraft)[];
type Schedule = (draft: ShipmentDraft) => ScheduleResult;

function ShipmentForm({order, pending, onSchedule, onSuccess, focusOrder}: {
  order?: SampleOrder; pending: readonly SampleOrder[]; onSchedule: Schedule; onSuccess: (id: string) => void; focusOrder: boolean;
}) {
  const [errors, setErrors] = useState<ShipmentErrors>({});
  const [attempt, setAttempt] = useState(0);
  function clearError(field: keyof ShipmentDraft, value: string | null) {
    if (value && errors[field]) setErrors(previous => ({...previous, [field]: undefined}));
  }
  return <section aria-labelledby="dispatch-form-title" className="dispatch-panel">
    <h2 id="dispatch-form-title">ثبت زمان و مقصد ارسال</h2>
    {order && <p className="dispatch-order-context">سفارش <bdi>{order.id}</bdi> · {order.recipient}</p>}
    <p className="ref-lead">همهٔ فیلدها الزامی‌اند. ثبت ارسال فقط در همین جلسهٔ دمو اثر دارد.</p>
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
      <BaftErrorSummary autoFocus key={attempt} errors={fields.flatMap(field => {
        const message = errors[field];
        return message ? [{message, fieldId: field === 'orderId' && order ? undefined : fieldIds[field]}] : [];
      })} />
      {!order && <FormField id={fieldIds.orderId} label="سفارش" required error={errors.orderId}>
        {attrs => <Select {...attrs} name="orderId" defaultValue="" controlSize="lg" autoFocus={focusOrder}
          onChange={event => clearError('orderId', event.target.value)}>
          <option value="">سفارش را انتخاب کنید</option>
          {pending.map(row => <option key={row.id} value={row.id}>{row.id} · {row.recipient}</option>)}
        </Select>}
      </FormField>}
      <FormField id={fieldIds.destinationKey} label="انبار مقصد" required error={errors.destinationKey}>
        {attrs => <Select {...attrs} name="destinationKey" defaultValue="" controlSize="lg"
          onChange={event => clearError('destinationKey', event.target.value)}>
          <option value="">انبار را انتخاب کنید</option>
          {sampleDestinations.map(destination => <option key={destination.key} value={destination.key}>{destination.label}</option>)}
        </Select>}
      </FormField>
      <BaftDatePicker label="تاریخ تحویل" name="deliveryDate" firstControlId={fieldIds.deliveryDate}
        error={errors.deliveryDate} onChange={value => clearError('deliveryDate', value)} />
      <BaftTimePicker label="ساعت تحویل" name="deliveryTime" firstControlId={fieldIds.deliveryTime}
        error={errors.deliveryTime} onChange={value => clearError('deliveryTime', value)} />
      <Button type="submit" size="lg"><RefIcon name="checkmark" />ثبت زمان و مقصد ارسال</Button>
    </form>
  </section>;
}

/** All changes stay in the reference app's local order and shipment state. */
export function DispatchControls({data, orderId, onSchedule}: {data: OrderOperations; orderId?: string; onSchedule: Schedule}) {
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

  return <div className="dispatch-controls">
    {canSchedule ? <ShipmentForm order={order} pending={pending} onSchedule={onSchedule}
      onSuccess={setSubmittedId} focusOrder={submittedId === null} /> :
      <section aria-labelledby="dispatch-result-title" className="dispatch-panel">
        <h2 id="dispatch-result-title" className="ref-icon-label" ref={confirmation} tabIndex={-1}>
          <RefIcon name={submittedId ? 'checkmark' : 'info'} />
          {submittedId ? 'زمان و مقصد ارسال ثبت شد' : order ? 'وضعیت هماهنگی سفارش' : orderId === undefined ? 'سفارشی در انتظار هماهنگی نیست' : 'سفارش پیدا نشد'}
        </h2>
        {order ? <>
          <p className="dispatch-order-context">
            <span>سفارش <bdi>{order.id}</bdi> · {order.recipient}</span>
            <StatusBadge {...orderStatuses[order.status]} />
          </p>
          {shipment && <BaftRecordDetails label={`ارسال سفارش ${order.id}`} fields={shipmentFields(shipment)} />}
        </> : <p className="ref-lead">{orderId === undefined ? 'برای پیگیری سفارش‌ها به میز عملیات برگردید.' : 'این پیوند به یک سفارش معتبر در دمو اشاره نمی‌کند.'}</p>}
        <div className="dispatch-actions bf-cluster">
          <a className="bf-button" data-variant={submittedId ? 'primary' : 'secondary'} href={submittedId || orderId === undefined ? pageHref('demo') : ordersHref()}>
            <RefIcon name={submittedId || orderId === undefined ? 'dashboard' : 'list'} />
            {submittedId || orderId === undefined ? 'بازگشت به داشبورد' : 'مشاهدهٔ سفارش‌ها'}
          </a>
          {pending.length > 0 && (orderId !== undefined ? <a className="bf-button" data-variant="secondary" href={pageHref('dispatch')}><RefIcon name="list" />انتخاب سفارش دیگر</a> :
            <Button variant="secondary" onClick={() => setSubmittedId(null)}><RefIcon name="list" />انتخاب سفارش دیگر</Button>)}
        </div>
      </section>}
    <section className="dispatch-records" aria-labelledby="dispatch-records-title">
      <h2 id="dispatch-records-title">ارسال‌های نمونه</h2>
      <ul role="list">
        {data.shipments.map(record => <li key={record.orderId}>
          <BaftRecordDetails label={`ارسال سفارش ${record.orderId}`} fields={[
            {label: 'شماره سفارش', value: record.orderId}, ...shipmentFields(record),
          ]}/>
        </li>)}
      </ul>
    </section>
  </div>;
}
