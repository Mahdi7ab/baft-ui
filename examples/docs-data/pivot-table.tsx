import {BaftPivotTable, type BaftPivotRecord} from '../../react';
import '../../styles/tokens.css';
import '../../styles/pivot-table.css';
const data: BaftPivotRecord[] = [
  {
    "row": "شمال",
    "column": "وب",
    "value": 24
  },
  {
    "row": "شمال",
    "column": "فروشگاه",
    "value": 12
  },
  {
    "row": "جنوب",
    "column": "وب",
    "value": 18
  },
  {
    "row": "جنوب",
    "column": "وب",
    "value": 4
  }
];
export default function Example() {
  return <div lang="fa" dir="rtl"><BaftPivotTable label="سفارش‌ها بر اساس کانال" locale="fa" dir="rtl" records={data}/></div>;
}
