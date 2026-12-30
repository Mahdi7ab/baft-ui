import {BaftComparisonTable, type BaftComparisonColumn, type BaftComparisonRow} from '../../react';
import '../../styles/tokens.css';
import '../../styles/comparison-table.css';

const columns: readonly BaftComparisonColumn[] = [{"id":"basic","label":"پایه"},{"id":"pro","label":"حرفه‌ای"},{"id":"team","label":"تیمی"}];
const rows: readonly BaftComparisonRow[] = [{"id":"storage","label":"فضای ذخیره‌سازی","values":{"basic":"10 GB","pro":"100 GB","team":"500 GB"}},{"id":"support","label":"پشتیبانی ویژه","values":{"basic":false,"pro":true,"team":true}}];
export default function ComparisonTableExample() {
  return <div lang="fa" dir="rtl"><BaftComparisonTable label="مقایسهٔ طرح‌ها" locale="fa" columns={columns} rows={rows}/></div>;
}
