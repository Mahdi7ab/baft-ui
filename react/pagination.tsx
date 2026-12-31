import React from 'react';
import {paginationLabels, paginationModel} from '../shared/pagination';

export interface BaftPaginationProps {
  page: number;
  totalPages: number;
  siblings?: number;
  locale?: string;
  label?: string;
  disabled?: boolean;
  onPageChange?: (page: number) => void;
}

function PageArrow({next = false}: {next?: boolean}) {
  return <svg className="bf-page-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d={next ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'}/></svg>;
}

export function BaftPagination({page, totalPages, siblings, locale, label, disabled, onPageChange}: BaftPaginationProps) {
  const m = paginationModel(page, totalPages, siblings), t = paginationLabels(locale);
  return <nav className="bf-pagination" aria-label={label ?? t.navigation}>
    <button type="button" disabled={disabled} aria-disabled={!m.previous || undefined} tabIndex={m.previous ? undefined : -1}
      aria-label={t.previous} onClick={() => {if (m.previous && !disabled) onPageChange?.(m.current - 1);}}>
      <PageArrow/><span className="bf-page-label">{t.previous}</span>
    </button>
    {m.layoutItems.map(({item, key, layout, edge}) => typeof item === 'number'
      ? <button type="button" key={key} disabled={disabled} data-page-layout={layout} data-page-edge={edge || undefined}
          data-page-total={item === m.current ? t.format.format(m.total) : undefined} aria-label={item === m.current ? t.current(item, m.total) : t.page(item)}
          aria-current={item === m.current ? 'page' : undefined}
          onClick={() => { if (item !== m.current) onPageChange?.(item); }}>{t.format.format(item)}</button>
      : <span className="bf-page-gap" aria-hidden="true" data-page-layout={layout} key={key}>…</span>)}
    <button type="button" disabled={disabled} aria-disabled={!m.next || undefined} tabIndex={m.next ? undefined : -1}
      aria-label={t.next} onClick={() => {if (m.next && !disabled) onPageChange?.(m.current + 1);}}>
      <span className="bf-page-label">{t.next}</span><PageArrow next/>
    </button>
    {m.total > 0 && <span className="bf-page-position" aria-hidden="true">{t.current(m.current, m.total)}</span>}
  </nav>;
}
