import React from 'react';
export interface SearchResult { id: string; label: string; detail?: string; value?: string; }
export interface SearchGroup { id: string; label: string; results: readonly SearchResult[]; }
export interface SearchSelection { groupId: string; result: SearchResult; }
export interface GlobalSearchProps {
  query?: string;
  groups?: readonly SearchGroup[];
  loading?: boolean;
  open?: boolean;
  label?: string;
  prompt?: string;
  emptyLabel?: string;
  clearLabel?: string;
  loadingLabel?: string;
  onQueryChange?: (value: string) => void;
  onOpenChange?: (value: boolean) => void;
  onSelectResult?: (value: SearchSelection) => void;
}

export function GlobalSearch({
  query = '',
  groups = [],
  loading = false,
  open = true,
  label = 'جستجو',
  prompt = 'نام محصول یا تأمین‌کننده را وارد کنید',
  emptyLabel = 'نتیجه‌ای یافت نشد',
  clearLabel = 'پاک کردن',
  loadingLabel = 'در حال جستجو…',
  onQueryChange,
  onOpenChange,
  onSelectResult,
}: GlobalSearchProps) {
  return (
    <section role="search" className="ui-nav" aria-label={label}
      onKeyDown={e => { if (e.key === 'Escape') onOpenChange?.(false); }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) onOpenChange?.(false); }}>
      <div className="ui-nav-row"><input type="search" readOnly={!onQueryChange} aria-label={label} placeholder={label} value={query}
        onFocus={() => onOpenChange?.(true)} onChange={e => { onQueryChange?.(e.target.value); onOpenChange?.(true); }} />
        {query && onQueryChange && <button type="button" onClick={() => onQueryChange?.('')}>{clearLabel}</button>}
      </div>
      {open && <div className="ui-nav-panel ui-nav-stack">{loading ? <p role="status">{loadingLabel}</p> : !query.trim() ? <p>{prompt}</p> :
        groups.some(g => g.results.length) ? groups.filter(g => g.results.length).map(g =>
          <section key={g.id} className="ui-nav-stack"><strong>{g.label}</strong>{g.results.map(result =>
            <button type="button" disabled={!onSelectResult} key={result.id} onClick={() => onSelectResult?.({groupId:g.id, result})}>
              {result.label}<small>{result.detail} {result.value}</small>
            </button>)}</section>) : <p role="status">{emptyLabel}</p>}</div>}
    </section>
  );
}

