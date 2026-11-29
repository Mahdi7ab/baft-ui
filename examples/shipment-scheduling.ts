import {readValue} from '../shared/calendar';
import {actionRequiredStatus, sampleDestinations, type SampleOrder, type SampleShipment} from './demo-data';

export type OrderOperations = Readonly<{
  orders: readonly SampleOrder[];
  shipments: readonly SampleShipment[];
}>;

export type ShipmentDraft = Readonly<Record<'orderId' | 'destinationKey' | 'deliveryDate' | 'deliveryTime', string>>;
export type ShipmentErrors = Partial<Record<keyof ShipmentDraft, string>>;
export type ScheduleResult = {ok: false; errors: ShipmentErrors} | {ok: true; data: OrderOperations};

export function ordersAwaitingShipment({orders, shipments}: OrderOperations) {
  const scheduledIds = new Set(shipments.map(shipment => shipment.orderId));
  return orders.filter(order => order.status === actionRequiredStatus && !scheduledIds.has(order.id));
}

export function scheduleShipment(data: OrderOperations, draft: ShipmentDraft): ScheduleResult {
  const order = data.orders.find(order => order.id === draft.orderId);
  const destination = sampleDestinations.find(destination => destination.key === draft.destinationKey);
  const errors: ShipmentErrors = {};
  if (!order) errors.orderId = 'یک سفارش در انتظار هماهنگی را انتخاب کنید.';
  else if (order.status !== actionRequiredStatus || data.shipments.some(shipment => shipment.orderId === order.id)) {
    errors.orderId = 'این سفارش دیگر در انتظار هماهنگی نیست.';
  }
  if (!destination) errors.destinationKey = 'انبار مقصد را انتخاب کنید.';
  if (readValue('date', draft.deliveryDate).includes(null)) errors.deliveryDate = 'سال، ماه و روز تحویل را انتخاب کنید.';
  if (readValue('time', draft.deliveryTime).includes(null)) errors.deliveryTime = 'ساعت و دقیقهٔ تحویل را انتخاب کنید.';
  if (!order || !destination || Object.keys(errors).length > 0) return {ok: false, errors};

  return {ok: true, data: {
    orders: data.orders.map(row => row === order ? {...row, status: 'ready-to-ship'} : row),
    shipments: [...data.shipments, {
      orderId: order.id, destinationKey: destination.key, deliveryDate: draft.deliveryDate, deliveryTime: draft.deliveryTime,
    }],
  }};
}
