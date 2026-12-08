import {useRef, useState} from 'react';
import {GlobalSearch, type SearchGroup, type SearchSelection} from '../../react';
import {normalizeText} from '../../grid/core';
import '../../styles/tokens.css';
import '../../styles/navigation.css';

const catalog: readonly SearchGroup[] = [
  {id: 'orders', label: 'Orders', results: [
    {id: '1024', label: 'Order 1024: Aban Store', detail: 'Awaiting dispatch planning'},
    {id: '1026', label: 'Order 1026: Baran Bookshop', detail: 'Ready to ship to the West warehouse'},
  ]},
  {id: 'warehouses', label: 'Warehouses', results: [
    {id: 'west', label: 'West warehouse', detail: 'Accepts deliveries during the morning shift'},
    {id: 'central', label: 'Central warehouse', detail: 'Accepts deliveries during both shifts'},
  ]},
];

const exampleStyles = `
  [data-example="global-search"] .ui-nav { max-inline-size: 26rem; }
  [data-example="global-search"] .ui-nav > .ui-nav-panel {
    position: static; inline-size: 100%; max-block-size: none; overflow: visible;
    margin-block-start: var(--ui-space-2); box-shadow: none;
  }
  [data-example="global-search"] .ui-nav :is(input, button) { min-block-size: var(--ui-control-touch); }
  [data-example="global-search"] .ui-nav input { flex: 1 1 12rem; }
  [data-example="global-search"] .ui-nav-stack button { text-align: start; }
`;

export function GlobalSearchDemo() {
  const search = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(true);
  const [selection, setSelection] = useState<SearchSelection | null>(null);
  const term = normalizeText(query.trim());
  const groups = catalog.map(group => ({...group, results: group.results.filter(result =>
    normalizeText(`${result.label} ${result.detail}`).includes(term))}));

  function focusField() {
    search.current?.querySelector<HTMLInputElement>('input[type="search"]')?.focus();
  }

  function updateQuery(value: string) {
    setQuery(value);
    // The clear button disappears with the query. Return focus to the input first.
    if (!value) focusField();
  }

  function selectResult(value: SearchSelection) {
    setSelection(value);
    focusField();
    setOpen(false);
  }

  return (
    <div lang="en" dir="ltr" data-example="global-search">
      <style>{exampleStyles}</style>
      <p>Search the sample data for “warehouse” or “1024”. Selecting a result does not change the page route.</p>
      <div ref={search} onKeyDown={event => {
        if (event.key !== 'Escape') return;
        event.preventDefault();
        focusField();
        setOpen(false);
      }}>
        <GlobalSearch clearLabel="Clear" loadingLabel="Searching…" label="Search orders and warehouses" query={query} groups={groups} open={open}
          prompt="Enter a recipient, warehouse, or order number."
          emptyLabel="No results found. Try another name or number."
          onQueryChange={updateQuery} onOpenChange={setOpen} onSelectResult={selectResult} />
      </div>
      <p role="status" data-example-status="search-selection">{selection &&
        `Selected result: ${selection.result.label} — ${selection.result.detail}`}</p>
    </div>
  );
}
