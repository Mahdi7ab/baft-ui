import {BaftRecordDetails, type BaftRecordField} from '../../react';
import '../../styles/tokens.css';
import '../../styles/record-views.css';

const fields: readonly BaftRecordField[] = [
  {label: 'Order number', value: 'ORD-1042'},
  {label: 'Recipient', value: 'Aban Company Procurement'},
  {
    label: 'Delivery address',
    value: 'Beheshti Street, past the Sohrevardi intersection, Tehran. Use the Aban headquarters loading entrance and check in at the ground-floor procurement desk.',
  },
  {label: 'Delivery receipt number', value: null},
];

export function RecordDetailsDemo() {
  return (
    <div lang="en" dir="ltr" data-example="record-details">
      <BaftRecordDetails label="Order 1042 details" fields={fields} missingValue="Not yet recorded" />
    </div>
  );
}
