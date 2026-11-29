export const orderStatuses = {
  'needs-scheduling': {label: 'در انتظار هماهنگی ارسال', tone: 'warning'},
  'ready-to-ship': {label: 'آمادهٔ ارسال', tone: 'success'},
  shipped: {label: 'ارسال‌شده', tone: 'info'},
} as const;

export type SampleOrder = Readonly<{
  id: string;
  recipient: string;
  quantity: number;
  marked: boolean;
  note: string;
  status: keyof typeof orderStatuses;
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
