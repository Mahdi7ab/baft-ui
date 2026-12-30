import {useState} from 'react';
import {BaftFilterBar, type BaftActiveFilter} from '../../react';
import '../../styles/tokens.css';
import '../../styles/filter-bar.css';

const initial: readonly BaftActiveFilter[] = [
  {
    "id": "status",
    "label": "Status",
    "value": "Open"
  },
  {
    "id": "region",
    "label": "Region",
    "value": "West"
  }
];

export function FilterBarDemo() {
  const [filters, setFilters] = useState(initial);
  return <div lang="en" dir="ltr">
    <BaftFilterBar label="Active filters" filters={filters} locale="en"
      onRemove={id => setFilters(current => current.filter(filter => filter.id !== id))}
      onClear={() => setFilters([])}/>
    {!filters.length && <button type="button" onClick={() => setFilters(initial)}>Reset example</button>}
  </div>;
}
