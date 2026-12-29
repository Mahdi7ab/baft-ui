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

export default function CrudTableExample() {
  const [selected, setSelected] = useState<Order | null>(null);

  return (
    <div lang="fa" dir="rtl" style={{minInlineSize: 0}}>
      <p>شماره یا نام گیرنده را در کادر «جست‌وجو» وارد کنید، یا برای مرتب‌سازی روی عنوان ستون بزنید.</p>
      <GenericCrudTable
        locale="fa"
        title="سفارش‌های فروشگاه"
        rows={orders}
        columns={columns}
        rowKey={rowKey}
        actions={actions}
        onAction={(id, order) => { if (id === 'details') setSelected(order); }}
      />
      <p role="status">
        {selected ? (
          <>سفارش <bdi>{digits.format(selected.id)}</bdi> برای {selected.recipient}؛ مقصد ارسال: {selected.city}.</>
        ) : 'برای دیدن مقصد ارسال، «جزئیات» یکی از سفارش‌ها را بزنید.'}
      </p>
    </div>
  );
}
