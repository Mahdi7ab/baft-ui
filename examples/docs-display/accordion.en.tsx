import {BaftAccordion, type BaftAccordionItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/accordion.css';

const items: readonly BaftAccordionItem[] = [
  {
    id: 'courier-note',
    label: 'Courier access and security instructions',
    content: 'If the courier arrives at the main entrance, security can direct them to the loading door on the east side. Call ahead so the recipient can meet the courier at the loading dock.',
  },
  {
    id: 'receipt-note',
    label: 'Recording the delivery receipt',
    content: 'After handing over the parcels, record the recipient’s name and the delivery time on the receipt. Leave a copy with the recipient.',
  },
];
const defaultOpenIds = ['courier-note'];

export function AccordionDemo() {
  return (
    <div lang="en" dir="ltr" data-example="accordion">
      <p style={{marginBlock: '0 var(--ui-space-3)'}}>
        Delivery window for order <bdi dir="ltr">ORD-1042</bdi>: Nov 25, 2–4 p.m.
      </p>
      <BaftAccordion label="Order delivery notes" items={items} defaultOpenIds={defaultOpenIds} />
    </div>
  );
}
