import {useRef, useState} from 'react';
import {GlobalSearch, type SearchGroup, type SearchSelection} from '../../react';
import {normalizeText} from '../../grid/core';
import '../../styles/tokens.css';
import '../../styles/navigation.css';

const catalog: readonly SearchGroup[] = [
  {id: 'orders', label: 'سفارش‌ها', results: [
    {id: '1024', label: 'سفارش ۱۰۲۴؛ فروشگاه آبان', detail: 'در انتظار هماهنگی ارسال'},
    {id: '1026', label: 'سفارش ۱۰۲۶؛ کتاب‌فروشی باران', detail: 'آمادهٔ ارسال به انبار غرب'},
  ]},
  {id: 'warehouses', label: 'انبارها', results: [
    {id: 'west', label: 'انبار غرب', detail: 'پذیرش بار در شیفت صبح'},
    {id: 'central', label: 'انبار مرکزی', detail: 'پذیرش بار در دو شیفت'},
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
    <div lang="fa" dir="rtl" data-example="global-search">
      <style>{exampleStyles}</style>
      <p>در داده‌های نمونه، «انبار» یا «۱۰۲۴» را جست‌وجو کنید. انتخاب نتیجه مسیر صفحه را تغییر نمی‌دهد.</p>
      <div ref={search} onKeyDown={event => {
        if (event.key !== 'Escape') return;
        event.preventDefault();
        focusField();
        setOpen(false);
      }}>
        <GlobalSearch label="جست‌وجوی سفارش و انبار" query={query} groups={groups} open={open}
          prompt="نام گیرنده، نام انبار یا شمارهٔ سفارش را وارد کنید."
          emptyLabel="نتیجه‌ای یافت نشد. نام یا شمارهٔ دیگری را امتحان کنید."
          onQueryChange={updateQuery} onOpenChange={setOpen} onSelectResult={selectResult} />
      </div>
      <p role="status" data-example-status="search-selection">{selection &&
        `نتیجهٔ انتخاب‌شده: ${selection.result.label} — ${selection.result.detail}`}</p>
    </div>
  );
}
