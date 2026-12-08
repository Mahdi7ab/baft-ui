import {BaftTimeline, type BaftTimelineEvent} from '../../react';
import '../../styles/tokens.css';
import '../../styles/record-views.css';

const events: readonly BaftTimelineEvent[] = [
  {
    id: 'registered',
    title: 'Order logged by Procurement',
    dateTime: '2026-11-25T08:30:00+03:30',
    timeLabel: 'Nov 25, 2026, 8:30 a.m.',
    description: 'Procurement logged an order for three packages of paper for Aban Company.',
  },
  {
    id: 'approved',
    title: 'Order approved after checking the packed items against the warehouse list',
    dateTime: '2026-11-25T10:15:00+03:30',
    timeLabel: 'Nov 25, 2026, 10:15 a.m.',
    description: 'Warehouse staff checked the parcel count against the order and noted the loading entrance address and recipient’s name on the packing slip.',
  },
  {
    id: 'dispatched',
    title: 'Parcels handed to the courier',
    dateTime: '2026-11-25T13:45:00+03:30',
    timeLabel: 'Nov 25, 2026, 1:45 p.m.',
    description: 'The courier collected the parcels from the warehouse. Delivery is scheduled for 2–4 p.m.',
  },
];

export function TimelineDemo() {
  return (
    <div lang="en" dir="ltr" data-example="timeline">
      <BaftTimeline label="Order 1042 events" events={events} />
    </div>
  );
}
