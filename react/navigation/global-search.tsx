import React, {useEffect, useRef} from 'react';
import {focusSearchInput, navigateSearchResults, trackSearchPointer} from '../../shared/navigation/keyboard';
import {usePanelPosition} from './use-panel-position';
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
  const root = usePanelPosition<HTMLElement>();
  const pointer = useRef<ReturnType<typeof trackSearchPointer> | null>(null);
  useEffect(() => {
    if (!root.current) return;
    const tracker = trackSearchPointer(root.current);
    pointer.current = tracker;
    return () => { tracker.dispose(); pointer.current = null; };
  }, [root]);
  return (
    <section ref={root} role="search" className="ui-nav" aria-label={label}
      onKeyDown={event => navigateSearchResults(event, event.currentTarget, open, onOpenChange)}
      onBlur={event => {
        if (pointer.current) pointer.current.onBlur(event.relatedTarget, () => onOpenChange?.(false));
        else if (!event.currentTarget.contains(event.relatedTarget)) onOpenChange?.(false);
      }}>
      <div className="ui-nav-row"><input type="search" readOnly={!onQueryChange} aria-label={label} placeholder={label} value={query}
        onFocus={() => onOpenChange?.(true)} onChange={e => { onQueryChange?.(e.target.value); onOpenChange?.(true); }} />
        {query && onQueryChange && <button type="button" onClick={event => {
          focusSearchInput(event.currentTarget.closest<HTMLElement>('.ui-nav')); onQueryChange('');
        }}>{clearLabel}</button>}
      </div>
      {open && <div className="ui-nav-panel ui-nav-stack">{loading ? <p role="status">{loadingLabel}</p> : !query.trim() ? <p>{prompt}</p> :
        groups.some(g => g.results.length) ? groups.filter(g => g.results.length).map(g =>
          <section key={g.id} className="ui-nav-stack"><strong>{g.label}</strong>{g.results.map(result =>
            <button type="button" disabled={!onSelectResult} key={result.id} onClick={event => {
              focusSearchInput(event.currentTarget.closest<HTMLElement>('.ui-nav')); onSelectResult?.({groupId:g.id, result});
            }}>
              {result.label}<small>{result.detail} {result.value}</small>
            </button>)}</section>) : <p role="status">{emptyLabel}</p>}</div>}
    </section>
  );
}

