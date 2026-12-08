import {orderStatuses, sampleDestinations, type OrderStatus, type SampleShipment} from './demo-data';
import {shipmentFields} from './shipment-fields';

const englishStatuses: Record<OrderStatus, string> = {
  'needs-scheduling': 'Awaiting shipment', 'ready-to-ship': 'Ready to ship', shipped: 'Shipped',
};
const englishDestinations: Record<SampleShipment['destinationKey'], string> = {
  central: 'Central warehouse', west: 'West warehouse', north: 'North warehouse',
};
const numbers = {en: new Intl.NumberFormat('en'), fa: new Intl.NumberFormat('fa')};
const englishDate = new Intl.DateTimeFormat('en', {calendar: 'gregory', dateStyle: 'long', timeZone: 'UTC'});

export const operationalCopy = (english: boolean) => (en: string, fa: string) => english ? en : fa;
export const operationalNumbers = (english: boolean) => numbers[english ? 'en' : 'fa'];
export const orderStatusLabel = (status: OrderStatus, english: boolean) => english ? englishStatuses[status] : orderStatuses[status].label;
export const destinationLabel = (destination: (typeof sampleDestinations)[number], english: boolean) =>
  english ? englishDestinations[destination.key] : destination.label;

export function localizedShipmentFields(shipment: SampleShipment, english: boolean) {
  if (!english) return shipmentFields(shipment);
  return [
    {label: 'Shipping destination', value: englishDestinations[shipment.destinationKey]},
    {label: 'Delivery date', value: englishDate.format(new Date(shipment.deliveryDate))},
    {label: 'Delivery time', value: shipment.deliveryTime},
  ];
}

// Scheduling returns Persian messages as part of its existing contract. Translate only known messages.
const englishScheduleErrors = new Map([
  ['یک سفارش در انتظار هماهنگی را انتخاب کنید.', 'Select an order awaiting shipment.'],
  ['این سفارش دیگر در انتظار هماهنگی نیست.', 'This order is no longer awaiting shipment.'],
  ['انبار مقصد را انتخاب کنید.', 'Select a destination warehouse.'],
  ['سال، ماه و روز تحویل را انتخاب کنید.', 'Select the delivery year, month, and day.'],
  ['ساعت و دقیقهٔ تحویل را انتخاب کنید.', 'Select the delivery hour and minute.'],
]);

export function scheduleErrorLabel(message: string | undefined, english: boolean) {
  return english && message ? englishScheduleErrors.get(message) ?? message : message;
}
