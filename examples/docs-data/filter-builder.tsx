import {useState} from 'react';
import {BaftFilterBuilder, type BaftFilterExpression, type BaftFilterField} from '../../react';
import '../../styles/tokens.css';
import '../../styles/filter-builder.css';
const fields: readonly BaftFilterField[] = [{id: 'city', label: 'شهر', type: 'text'}, {id: 'count', label: 'تعداد', type: 'number'}];
export default function FilterBuilderExample() {
  const [value, setValue] = useState<BaftFilterExpression>({match: 'all', rules: [{id: 'rule-1', field: 'city', operator: 'contains', value: 'تهران'}]});
  const [applied, setApplied] = useState(false);
  return <div lang="fa" dir="rtl"><BaftFilterBuilder label="فیلتر سفارش‌ها" fields={fields} value={value} locale="fa" dir="rtl"
    onChange={next => {setValue(next); setApplied(false);}} onApply={() => setApplied(true)}/>
    {applied && <p role="status">فیلتر اعمال شد.</p>}</div>;
}
