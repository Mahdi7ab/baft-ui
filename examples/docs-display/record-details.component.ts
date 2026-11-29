import {Component} from '@angular/core';
import {BaftRecordDetailsComponent, type BaftRecordField} from '../../angular';

// Load styles/tokens.css and styles/record-views.css globally in the host application.
@Component({
  selector: 'app-docs-record-details-demo',
  standalone: true,
  imports: [BaftRecordDetailsComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="record-details">
      <baft-record-details label="جزئیات سفارش ۱۰۴۲" [fields]="fields" missingValue="هنوز ثبت نشده" />
    </div>
  `,
})
export class RecordDetailsDemo {
  readonly fields: readonly BaftRecordField[] = [
    {label: 'شمارهٔ سفارش', value: 'ORD-1042'},
    {label: 'گیرنده', value: 'تدارکات شرکت آبان'},
    {
      label: 'نشانی تحویل',
      value: 'تهران، خیابان بهشتی، بعد از تقاطع سهروردی، ورودی بارگیری ساختمان مرکزی شرکت آبان، طبقهٔ همکف، میز پذیرش واحد تدارکات',
    },
    {label: 'شمارهٔ رسید تحویل', value: null},
  ];
}
