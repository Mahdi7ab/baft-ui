import {useState} from 'react';
import {BaftFilterBar, type BaftActiveFilter} from '../../react';
import '../../styles/tokens.css';
import '../../styles/filter-bar.css';

const initial: readonly BaftActiveFilter[] = [
  {
    "id": "status",
    "label": "وضعیت",
    "value": "باز"
  },
  {
    "id": "region",
    "label": "منطقه",
    "value": "غرب"
  }
];

export function FilterBarDemo() {
  const [filters, setFilters] = useState(initial);
  return <div lang="fa" dir="rtl">
    <BaftFilterBar label="فیلترهای فعال" filters={filters} locale="fa"
      onRemove={id => setFilters(current => current.filter(filter => filter.id !== id))}
      onClear={() => setFilters([])}/>
    {!filters.length && <button type="button" onClick={() => setFilters(initial)}>بازنشانی نمونه</button>}
  </div>;
}
