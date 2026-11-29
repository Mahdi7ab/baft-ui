import {useState} from 'react';
import {GenericCrudTable, type CrudAction, type CrudColumn} from '../../react';
import '../../styles/tokens.css';
import '../../styles/crud.css';

type Order = {id: number; recipient: string; status: string; city: string};

const orders: readonly Order[] = [
  {id: 1028, recipient: 'مریم کیانی', status: 'آمادهٔ ارسال', city: 'کرج'},
  {id: 1021, recipient: 'علی رضایی', status: 'ارسال‌شده', city: 'رشت'},
  {id: 1034, recipient: 'سارا محمدی', status: 'در انتظار بسته‌بندی', city: 'شیراز'},
];
const digits = new Intl.NumberFormat('fa-IR', {useGrouping: false});
const columns: readonly CrudColumn<Order>[] = [
  {key: 'id', header: 'شمارهٔ سفارش', format: order => digits.format(order.id)},
  {key: 'recipient', header: 'گیرنده'},
  {key: 'status', header: 'وضعیت'},
];
const actions: readonly CrudAction<Order>[] = [{id: 'details', label: 'جزئیات'}];
const rowKey = (order: Order) => order.id;

// Let the named, focusable region scroll instead of nesting two scroll areas.
const exampleStyles = `
  .docs-crud-scroll { max-inline-size: 100%; overflow-x: auto; container-type: inline-size; }
  .docs-crud-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }
  .docs-crud-scroll .baft-crud { inline-size: max-content; min-inline-size: 100%; }
  .docs-crud-scroll .baft-crud > :is(h2, .baft-crud-tools, p) {
    position: sticky;
    inset-inline-start: 0;
    inline-size: 100cqi;
  }
  .docs-crud-scroll .baft-crud-scroll { overflow: visible; }
  .docs-crud-scroll table { min-inline-size: 26rem; }
`;

export default function CrudTableExample() {
  const [selected, setSelected] = useState<Order | null>(null);

  return (
    <div lang="fa" dir="rtl" style={{minInlineSize: 0}}>
      <style>{exampleStyles}</style>
      <p>شماره یا نام گیرنده را در کادر <bdi dir="ltr" lang="en">Search</bdi> جست‌وجو کنید، یا برای مرتب‌سازی روی عنوان ستون بزنید.</p>
      <div className="docs-crud-scroll" role="region" aria-label="ناحیهٔ پیمایش سفارش‌ها" tabIndex={0}>
        <GenericCrudTable
          title="سفارش‌های فروشگاه"
          rows={orders}
          columns={columns}
          rowKey={rowKey}
          actions={actions}
          onAction={(id, order) => { if (id === 'details') setSelected(order); }}
        />
      </div>
      <p role="status">
        {selected ? (
          <>سفارش <bdi>{digits.format(selected.id)}</bdi> برای {selected.recipient}؛ مقصد ارسال: {selected.city}.</>
        ) : 'برای دیدن مقصد ارسال، «جزئیات» یکی از سفارش‌ها را بزنید.'}
      </p>
    </div>
  );
}
