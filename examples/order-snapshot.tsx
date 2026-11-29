import {BaftCard} from '../react/presentation/display';
import {StatusBadge} from '../react/primitives';
import {pageHref} from './routes';
import {orderStatuses, type SampleOrder} from './sample-orders';

export function OrderSnapshot({order, showDemoLink = false}: {order: SampleOrder; showDemoLink?: boolean}) {
  return <BaftCard>
    <header className="ref-order-snapshot-header">
      <h2>{showDemoLink ? 'میز عملیات سفارش' : 'سفارش نمونه'}</h2>
      <span>دادهٔ آزمایشی</span>
    </header>
    <dl className="ref-order-snapshot-row">
      <div>
        <dt>سفارش <bdi>{order.id}</bdi></dt>
        <dd>{order.recipient}</dd>
      </div>
      <div>
        <dt>وضعیت</dt>
        <dd><StatusBadge {...orderStatuses[order.status]} /></dd>
      </div>
    </dl>
    {showDemoLink && <footer className="ref-order-snapshot-footer">
      <a className="ref-landing-demo" href={pageHref('demo')}>
        باز کردن دموی کامل
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12h15m-6-6 6 6-6 6" />
        </svg>
      </a>
    </footer>}
  </BaftCard>;
}
