import {BaftDataGrid, type DataGridColumn} from '../react/data-grid';
import {ActionCard, StatCard} from '../react/primitives';
import {BaftChart} from '../react/chart';
import {RefIcon} from './ref-icon';
import {actionRequiredStatus, orderStatuses, type OrderStatus, type SampleOrder} from './demo-data';
import {orderStatusColumn} from './order-grid';
import {ordersHref, pageHref} from './routes';
import {ordersAwaitingShipment, type OrderOperations} from './shipment-scheduling';

const digits = new Intl.NumberFormat('fa');
const queueColumns: DataGridColumn<SampleOrder>[] = [
  {field: 'id', header: 'سفارش', width: 68, render: order => <bdi>{order.id}</bdi>},
  {field: 'recipient', header: 'گیرنده', width: 75},
  {...orderStatusColumn, width: 115},
];

const statuses = Object.keys(orderStatuses) as OrderStatus[];
const categories = statuses.map(status => status === actionRequiredStatus ? 'منتظر هماهنگی' : orderStatuses[status].label);

export function OrderDashboard({data}: {data: OrderOperations}) {
  const needsAction = ordersAwaitingShipment(data);
  const counts = new Map<OrderStatus, number>();
  for (const {status} of data.orders) counts.set(status, (counts.get(status) ?? 0) + 1);
  return <div className="ref-order-dashboard">
    <section aria-labelledby="demo-summary-title">
      <h2 id="demo-summary-title">خلاصهٔ عملیات</h2>
      <div className="ref-demo-stats">
        <div className="ref-demo-priority">
          <StatCard title="نیازمند اقدام" value={digits.format(needsAction.length)} unit="سفارش">
            <a className="ref-demo-filter-link" href={ordersHref(actionRequiredStatus)}><RefIcon name="filter" />مشاهدهٔ سفارش‌های نیازمند اقدام</a>
          </StatCard>
        </div>
        <StatCard title="سفارش‌های نمونه" value={digits.format(data.orders.length)} unit="سفارش" />
        <StatCard title="ارسال‌های نمونه" value={digits.format(data.shipments.length)} unit="ارسال" />
      </div>
    </section>
    <section className="ref-demo-queue" aria-labelledby="demo-queue-title">
      <h2 id="demo-queue-title" className="ref-icon-label"><RefIcon name="delivery" />صف هماهنگی ارسال</h2>
      <p className="ref-lead">این سفارش‌ها هنوز زمان و مقصد ارسال ندارند.</p>
      <BaftDataGrid label="صف هماهنگی ارسال" rows={needsAction} columns={queueColumns} rowKey={order => order.id}
        emptyText="هیچ سفارشی در انتظار هماهنگی ارسال نیست." />
    </section>
    <section className="ref-demo-chart" aria-labelledby="demo-chart-title">
      <h2 id="demo-chart-title" className="ref-icon-label"><RefIcon name="chart" />گزارش وضعیت</h2>
      <BaftChart type="bar" label="سفارش‌ها به تفکیک وضعیت" description="تعداد سفارش در همین جلسهٔ دمو" categories={categories}
        series={[{label: 'تعداد سفارش', values: statuses.map(status => counts.get(status) ?? 0)}]} />
    </section>
    <nav className="ref-shortcuts bf-auto-grid" aria-label="مسیرهای عملیات سفارش">
      <ActionCard href={ordersHref()} title="همهٔ سفارش‌ها" description="جست‌وجو، مشاهدهٔ جزئیات و دریافت خروجی" />
      <ActionCard href={pageHref('dispatch')} title="هماهنگی ارسال" description="ثبت زمان تحویل و انبار مقصد برای یک سفارش" />
    </nav>
  </div>;
}
