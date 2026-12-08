import {BaftDataGrid, type DataGridColumn} from '../react/data-grid';
import {StatusBadge, StatCard} from '../react/primitives';
import {BaftChart} from '../react/chart';
import {RefIcon} from './ref-icon';
import {actionRequiredStatus, orderStatuses, type OrderStatus, type SampleOrder} from './demo-data';
import {orderStatusColumn} from './order-grid';
import {ordersHref, pageHref} from './routes';
import {ordersAwaitingShipment, type OrderOperations} from './shipment-scheduling';

const latinDigits = (text: string) => text.replace(/[۰-۹٠-٩]/g, digit => String('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩'.indexOf(digit) % 10));
const searchKey = (text: string) => latinDigits(text).trim().toLowerCase();
const digits = new Intl.NumberFormat('fa');
const queueColumns: DataGridColumn<SampleOrder>[] = [
  {field: 'id', header: 'سفارش', width: 68, render: order => <bdi>{order.id}</bdi>},
  {field: 'recipient', header: 'گیرنده', width: 75},
  {...orderStatusColumn, width: 115},
];

const statuses = Object.keys(orderStatuses) as OrderStatus[];
const englishStatuses: Record<OrderStatus, string> = {'needs-scheduling': 'Awaiting shipment', 'ready-to-ship': 'Ready to ship', shipped: 'Shipped'};
const englishQueueColumns: DataGridColumn<SampleOrder>[] = [
  {...queueColumns[0], header: 'Order', render: order => <bdi>{latinDigits(order.id)}</bdi>},
  {...queueColumns[1], header: 'Recipient', render: order => <bdi lang="fa">{order.recipient}</bdi>},
  {...queueColumns[2], header: 'Status', render: order => <StatusBadge tone={orderStatuses[order.status].tone} label={englishStatuses[order.status]} />},
];
const categories = statuses.map(status => status === actionRequiredStatus ? 'منتظر هماهنگی' : orderStatuses[status].label);

export function OrderDashboard({data, english = false, filter = ''}: {data: OrderOperations; english?: boolean; filter?: string}) {
  const t = (en: string, fa: string) => english ? en : fa;
  const format = (count: number) => english ? String(count) : digits.format(count);
  const needsAction = ordersAwaitingShipment(data);
  const query = searchKey(filter);
  const visibleQueue = query ? needsAction.filter(order => searchKey(`${order.id} ${order.recipient} ${englishStatuses[order.status]}`).includes(query)) : needsAction;
  const counts = new Map<OrderStatus, number>();
  for (const {status} of data.orders) counts.set(status, (counts.get(status) ?? 0) + 1);
  return <div className="ref-order-dashboard">
    <nav className="ref-shortcuts ref-drive-shortcuts" aria-label={t('Order shortcuts', 'مسیرهای عملیات سفارش')}>
      <a className="ref-drive-primary" href={ordersHref()}><RefIcon name="folder" />{t('All orders', 'همهٔ سفارش‌ها')}</a>
      <a href={pageHref('dispatch')}><RefIcon name="delivery" />{t('Schedule shipment', 'هماهنگی ارسال')}</a>
    </nav>
    <section className="ref-demo-queue" aria-labelledby="demo-queue-title">
      <h2 id="demo-queue-title" className="ref-icon-label"><RefIcon name="delivery" />{t('Shipping queue', 'صف هماهنگی ارسال')}</h2>
      <p className="ref-lead">{t('Orders that still need a delivery time and destination.', 'این سفارش‌ها هنوز زمان و مقصد ارسال ندارند.')}</p>
      {english && <p className="bf-visually-hidden" role="status">{query ? `${visibleQueue.length} matching orders` : ''}</p>}
      <BaftDataGrid label={t('Shipping queue', 'صف هماهنگی ارسال')} rows={visibleQueue} columns={english ? englishQueueColumns : queueColumns} rowKey={order => order.id}
        emptyText={query ? 'No matching orders.' : t('No orders are awaiting shipment.', 'هیچ سفارشی در انتظار هماهنگی ارسال نیست.')} />
    </section>
    <section className="ref-demo-overview" aria-labelledby="demo-summary-title">
      <h2 id="demo-summary-title">{t('Summary', 'خلاصهٔ عملیات')}</h2>
      <div className="ref-demo-stats">
        <div className="ref-demo-priority">
          <StatCard title={t('Needs action', 'نیازمند اقدام')} value={format(needsAction.length)} unit={t('orders', 'سفارش')}>
            <a className="ref-demo-filter-link" href={ordersHref(actionRequiredStatus)}><RefIcon name="filter" />{t('View orders that need action', 'مشاهدهٔ سفارش‌های نیازمند اقدام')}</a>
          </StatCard>
        </div>
        <StatCard title={t('Sample orders', 'سفارش‌های نمونه')} value={format(data.orders.length)} unit={t('orders', 'سفارش')} />
        <StatCard title={t('Sample shipments', 'ارسال‌های نمونه')} value={format(data.shipments.length)} unit={t('shipments', 'ارسال')} />
      </div>
    </section>
    <section className="ref-demo-chart" aria-labelledby="demo-chart-title">
      <h2 id="demo-chart-title" className="ref-icon-label"><RefIcon name="chart" />{t('Status report', 'گزارش وضعیت')}</h2>
      <BaftChart type="bar" label={t('Orders by status', 'سفارش‌ها به تفکیک وضعیت')} description={t('Orders in this demo session', 'تعداد سفارش در همین جلسهٔ دمو')} categories={english ? statuses.map(status => englishStatuses[status]) : categories}
        series={[{label: t('Orders', 'تعداد سفارش'), values: statuses.map(status => counts.get(status) ?? 0)}]} />
    </section>
  </div>;
}
