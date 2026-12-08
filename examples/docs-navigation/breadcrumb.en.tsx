import {useState} from 'react';
import {BaftBreadcrumb, type BaftBreadcrumbItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/presentation.css';

// Use the current guide as a safe href for link actions the preview does not handle.
const guideHref = '#/docs/components/breadcrumb';
const items: readonly BaftBreadcrumbItem[] = [
  {label: 'Sales dashboard', link: guideHref},
  {label: 'Orders', link: guideHref},
  {label: 'Tehran shipments', link: guideHref, disabled: true},
  {label: 'Order 1042', link: guideHref},
];

export function BreadcrumbDemo() {
  const [destination, setDestination] = useState('');

  return (
    <div lang="en" dir="ltr" data-example="breadcrumb">
      <p>Breadcrumb links show the destination in this preview only. Tehran shipments is unavailable.</p>
      <BaftBreadcrumb items={items} label="Breadcrumb for order 1042" onItemClick={(item, event) => {
        event.preventDefault();
        setDestination(item.label);
      }} />
      <p role="status">{destination ? `Selected destination: ${destination}` : 'No link selected yet.'}</p>
    </div>
  );
}
