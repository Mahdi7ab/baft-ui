/* Synthetic records shared by the reference app. No requests or persistence. */
export const orderStatuses = {
  'needs-scheduling': {label: 'در انتظار هماهنگی ارسال', tone: 'warning'},
  'ready-to-ship': {label: 'آمادهٔ ارسال', tone: 'success'},
  shipped: {label: 'ارسال‌شده', tone: 'info'},
} as const;

export type OrderStatus = keyof typeof orderStatuses;
export const actionRequiredStatus = 'needs-scheduling';

export type SampleOrder = Readonly<{
  id: string;
  recipient: string;
  quantity: number;
  marked: boolean;
  note: string;
  status: OrderStatus;
}>;

export const featuredOrder: SampleOrder = {
  id: '۱۰۲۴', recipient: 'فروشگاه آبان', quantity: 4, marked: true, note: 'تحویل در شیفت صبح', status: 'needs-scheduling',
};

export const sampleOrders: readonly SampleOrder[] = [
  featuredOrder,
  {id: '۱۰۲۶', recipient: 'کتاب‌فروشی باران', quantity: 12, marked: true, note: 'ارسال با بار نخست', status: 'ready-to-ship'},
  {id: '۱۰۲۷', recipient: 'تعاونی سپید', quantity: 8, marked: false, note: 'تحویل به انبار مرکزی', status: 'shipped'},
  {id: '۱۰۲۵', recipient: 'فروشگاه بهار', quantity: 2, marked: false, note: 'هماهنگی پیش از ارسال', status: 'needs-scheduling'},
];

export const sampleDestinations = [
  {key: 'central', label: 'انبار مرکزی'},
  {key: 'west', label: 'انبار غرب'},
  {key: 'north', label: 'انبار شمال'},
] as const;

export type SampleShipment = Readonly<{
  orderId: SampleOrder['id'];
  destinationKey: (typeof sampleDestinations)[number]['key'];
  // Calendar date and local wall-clock time, not a UTC instant.
  deliveryDate: string;
  deliveryTime: string;
}>;

export const sampleShipments: readonly SampleShipment[] = [
  {orderId: '۱۰۲۶', destinationKey: 'west', deliveryDate: '2026-12-01', deliveryTime: '09:30'},
  {orderId: '۱۰۲۷', destinationKey: 'central', deliveryDate: '2026-11-26', deliveryTime: '14:15'},
];

export function sampleShipmentForOrder(orderId: SampleOrder['id']): SampleShipment | undefined {
  return sampleShipments.find(shipment => shipment.orderId === orderId);
}
