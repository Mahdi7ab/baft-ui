import {useState} from 'react';
import {BaftFilterBuilder, type BaftFilterExpression, type BaftFilterField} from '../../react';
import '../../styles/tokens.css';
import '../../styles/filter-builder.css';
const fields: readonly BaftFilterField[] = [{id: 'city', label: 'City', type: 'text'}, {id: 'count', label: 'Count', type: 'number'}];
export default function FilterBuilderExample() {
  const [value, setValue] = useState<BaftFilterExpression>({match: 'all', rules: [{id: 'rule-1', field: 'city', operator: 'contains', value: 'Tehran'}]});
  const [applied, setApplied] = useState(false);
  return <div lang="en" dir="ltr"><BaftFilterBuilder label="Order filters" fields={fields} value={value} locale="en" dir="ltr"
    onChange={next => {setValue(next); setApplied(false);}} onApply={() => setApplied(true)}/>
    {applied && <p role="status">Filters applied.</p>}</div>;
}
