import {useState} from 'react';
import {BaftDataGrid, Button, defaultQuery, type BaftGridQuery, type DataGridColumn} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/data-grid.css';

type Shipment = {id: number; city: string; status: string};

const sampleRows: readonly Shipment[] = [
  {id: 1, city: 'تهران', status: 'آمادهٔ ارسال'},
  {id: 2, city: 'رشت', status: 'در مسیر'},
  {id: 3, city: 'شیراز', status: 'تحویل شد'},
];
const emptyRows: readonly Shipment[] = [];
const columns: readonly DataGridColumn<Shipment>[] = [
  {field: 'city', header: 'شهر مقصد', width: 118},
  {field: 'status', header: 'وضعیت', width: 90, filterable: false},
];
const rowKey = (row: Shipment) => row.id;

export default function DataGridExample() {
  const [sourceEmpty, setSourceEmpty] = useState(false);
  const [query, setQuery] = useState<BaftGridQuery>(() => defaultQuery());
  const rows = sourceEmpty ? emptyRows : sampleRows;
  const emptyText = rows.length === 0
    ? 'هنوز مرسوله‌ای در منبع نیست. داده‌های نمونه را بازگردانید.'
    : 'هیچ مرسوله‌ای با این فیلتر پیدا نشد. فیلتر را تغییر دهید یا پاک کنید.';

  function toggleSource() {
    setSourceEmpty(empty => !empty);
    setQuery(defaultQuery());
  }

  return (
    <div lang="fa" dir="rtl" style={{minInlineSize: 0}}>
      <p>داده‌ها ساختگی‌اند. در فیلتر شهر مقصد، «رشت» را برای دیدن یک نتیجه و «تبریز» را برای دیدن حالت بی‌نتیجه وارد کنید.</p>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 'var(--ui-space-2)'}}>
        <Button variant="secondary" onClick={toggleSource}>
          {sourceEmpty ? 'بازگرداندن داده‌های نمونه' : 'نمایش منبع خالی'}
        </Button>
        <Button variant="ghost" onClick={() => setQuery(defaultQuery())}>پاک‌کردن فیلتر</Button>
      </div>
      <p role="status">تعداد ردیف‌های منبع: {rows.length.toLocaleString('fa')}</p>
      <BaftDataGrid
        label="مرسوله‌های نمونه"
        rows={rows}
        columns={columns}
        rowKey={rowKey}
        filterable
        query={query}
        onQueryChange={setQuery}
        emptyText={emptyText}
      />
    </div>
  );
}
