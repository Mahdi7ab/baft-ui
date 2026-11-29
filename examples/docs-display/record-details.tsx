import {BaftRecordDetails, type BaftRecordField} from '../../react';
import '../../styles/tokens.css';
import '../../styles/record-views.css';

const fields: readonly BaftRecordField[] = [
  {label: 'شمارهٔ سفارش', value: 'ORD-1042'},
  {label: 'گیرنده', value: 'تدارکات شرکت آبان'},
  {
    label: 'نشانی تحویل',
    value: 'تهران، خیابان بهشتی، بعد از تقاطع سهروردی، ورودی بارگیری ساختمان مرکزی شرکت آبان، طبقهٔ همکف، میز پذیرش واحد تدارکات',
  },
  {label: 'شمارهٔ رسید تحویل', value: null},
];

export function RecordDetailsDemo() {
  return (
    <div lang="fa" dir="rtl" data-example="record-details">
      <BaftRecordDetails label="جزئیات سفارش ۱۰۴۲" fields={fields} missingValue="هنوز ثبت نشده" />
    </div>
  );
}
