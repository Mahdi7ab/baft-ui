import {BaftComparisonTable, type BaftComparisonColumn, type BaftComparisonRow} from '../../react';
import '../../styles/tokens.css';
import '../../styles/comparison-table.css';

const columns: readonly BaftComparisonColumn[] = [{"id":"basic","label":"Basic"},{"id":"pro","label":"Pro"},{"id":"team","label":"Team"}];
const rows: readonly BaftComparisonRow[] = [{"id":"storage","label":"Storage","values":{"basic":"10 GB","pro":"100 GB","team":"500 GB"}},{"id":"support","label":"Priority support","values":{"basic":false,"pro":true,"team":true}}];
export default function ComparisonTableEnglishExample() {
  return <div lang="en" dir="ltr"><BaftComparisonTable label="Plan comparison" locale="en" columns={columns} rows={rows}/></div>;
}
