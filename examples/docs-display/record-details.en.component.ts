import {Component} from '@angular/core';
import {BaftRecordDetailsComponent, type BaftRecordField} from '../../angular';

// Load styles/tokens.css and styles/record-views.css globally in the host application.
@Component({
  selector: 'app-docs-record-details-demo',
  standalone: true,
  imports: [BaftRecordDetailsComponent],
  template: `
    <div lang="en" dir="ltr" data-example="record-details">
      <baft-record-details label="Order 1042 details" [fields]="fields" missingValue="Not yet recorded" />
    </div>
  `,
})
export class RecordDetailsDemo {
  readonly fields: readonly BaftRecordField[] = [
    {label: 'Order number', value: 'ORD-1042'},
    {label: 'Recipient', value: 'Aban Company Procurement'},
    {
      label: 'Delivery address',
      value: 'Beheshti Street, past the Sohrevardi intersection, Tehran. Use the Aban headquarters loading entrance and check in at the ground-floor procurement desk.',
    },
    {label: 'Delivery receipt number', value: null},
  ];
}
