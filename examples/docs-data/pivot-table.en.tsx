import {BaftPivotTable, type BaftPivotRecord} from '../../react';
import '../../styles/tokens.css';
import '../../styles/pivot-table.css';
const data: BaftPivotRecord[] = [
  {
    "row": "North",
    "column": "Web",
    "value": 24
  },
  {
    "row": "North",
    "column": "Store",
    "value": 12
  },
  {
    "row": "South",
    "column": "Web",
    "value": 18
  },
  {
    "row": "South",
    "column": "Web",
    "value": 4
  }
];
export default function Example() {
  return <div lang="en" dir="ltr"><BaftPivotTable label="Orders by channel" locale="en" dir="ltr" records={data}/></div>;
}
