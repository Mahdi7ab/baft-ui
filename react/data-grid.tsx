import React, {Fragment, useEffect, useId, useMemo, useRef, useState, type CSSProperties} from 'react';
import {GridIcon} from './grid/icon';
import {columnValue, defaultQuery, isSelected, nextSort, toggleKey, type BaftGridQuery, type BaftGridSelection} from '../grid/core';
import {resolveGridColumns, type GridColumnPreferences, type ResolvedGridColumn} from '../grid/columns';
import {viewportWindow} from '../grid/virtual';
import {ColumnSettings, ExportControls, PageCheckbox} from './grid/controls';
import {useGridRows} from './grid/use-grid-rows';
import type {DataGridProps, DataGridColumn} from './grid/types';
export type * from './grid/types';

const emptySelection: BaftGridSelection = {all: false, keys: []};
function sticky<T>(column: ResolvedGridColumn<DataGridColumn<T>>, header = false): CSSProperties | undefined {
  if (!column.pinned) return;
  return {position: 'sticky', [column.pinned === 'start' ? 'insetInlineStart' : 'insetInlineEnd']: column.pinnedOffset,
    zIndex: 1, background: header ? 'var(--ui-surface-muted)' : 'var(--ui-surface)'};
}

/** Import styles/tokens.css and styles/data-grid.css in the application. */
export function BaftDataGrid<T extends object>(props: DataGridProps<T>) {
  const {columns, rowKey, label = props.language === 'en' ? 'Data table' : 'جدول داده‌ها', loading, loadError, emptyText = props.language === 'en' ? 'No data yet' : 'هنوز اطلاعاتی وجود ندارد', loadingText = props.language === 'en' ? 'Loading data' : 'در حال دریافت اطلاعات',
    renderDetail, detailRowDisabled, detailRowLabel, expandedRow, onExpandedRowChange, selectable, configurable, toolbar, onExport, virtual, tree} = props;
  const t = (en: string, fa: string) => props.language === 'en' ? en : fa;
  const [localQuery, setQuery] = useState(() => defaultQuery(props.pageSize));
  const query = props.query ?? localQuery;
  const grid = useGridRows(props, query);
  const pageRows = useMemo(() => grid.items.map(i => i.row), [grid.items]);
  const [localPrefs, setPrefs] = useState<GridColumnPreferences>({});
  const prefs = props.columnPreferences ?? localPrefs;
  const visible = useMemo(() => resolveGridColumns(columns, prefs), [columns, prefs]);
  const utilityCount = Number(!!selectable) + Number(!!renderDetail);
  const span = Math.max(1, visible.length + utilityCount);
  const tracks = [...Array(utilityCount).fill('3rem'), ...visible.map(c => c.track)].join(' ');
  const scope = JSON.stringify(Object.entries(query.filters).filter(([,v]) => v.trim()).sort(([a],[b]) => a.localeCompare(b)));
  const [localSelection, setSelection] = useState({scope, value: emptySelection});
  // A filter change starts a different result set, even if a previous filter is later restored.
  if (localSelection.scope !== scope) setSelection({scope, value: emptySelection});
  const selection = props.selection ?? (scope === localSelection.scope ? localSelection.value : emptySelection);
  function select(next: BaftGridSelection) {
    if (props.selection === undefined) setSelection({scope, value: next});
    props.onSelectionChange?.(next);
  }
  const scroll = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);
  function change(next: BaftGridQuery) {
    if (next.filters !== query.filters) select(emptySelection);
    if (!props.query) setQuery(next);
    props.onQueryChange?.(next);
    if (scroll.current) scroll.current.scrollTop = 0;
    setScrollTop(0);
  }
  const selectionKeys = useMemo(() => new Set(selection.keys), [selection.keys]);
  const pageSelected = useMemo(() => selectable ? grid.items.reduce((n, i) => n + Number(selection.all !== selectionKeys.has(i.key)), 0) : 0,
    [selectable, grid.items, selection.all, selectionKeys]);
  function selectPage() {
    const keys = new Set(selection.keys), checked = pageSelected !== pageRows.length;
    for (const {key} of grid.items) { if (checked !== selection.all) keys.add(key); else keys.delete(key); }
    select({...selection, keys: [...keys]});
  }
  const id = useId();
  const detailToggle = useRef<HTMLButtonElement>(null);
  const [localDetail, setDetail] = useState<T | null>(null);
  function changeDetail(next: T | null) {
    if (expandedRow === undefined) setDetail(next);
    onExpandedRowChange?.(next);
  }
  function closeDetail() {
    detailToggle.current?.focus();
    changeDetail(null);
  }
  const expanded = expandedRow === undefined ? localDetail : expandedRow;
  const state = loadError || (loading ? loadingText : !pageRows.length ? emptyText : null);
  const stale = expanded !== null && (state !== null || !renderDetail || !pageRows.includes(expanded) || !!detailRowDisabled?.(expanded));
  useEffect(() => {
    if (stale) {
      if (expandedRow === undefined) setDetail(null);
      onExpandedRowChange?.(null);
    }
  }, [stale, expanded, expandedRow, onExpandedRowChange]);
  const window = viewportWindow(grid.items.length, virtual && {...virtual, scrollTop, variableHeight: expanded !== null && !stale});
  const fixed: CSSProperties | undefined = window.virtualized ? {height: virtual!.rowHeight, minBlockSize: 0, overflow: 'hidden', paddingBlock: 0} : undefined;
  const spacer = (height: number) => height > 0 && <tr aria-hidden="true" className="bf-grid-spacer"><td className="ui-grid-span" colSpan={span} style={{height, minBlockSize: 0, padding: 0, border: 0}}/></tr>;
  const hasToolbar = selectable || configurable || toolbar || onExport;
  return <>{hasToolbar && <div className="bf-grid-toolbar" role="group" aria-label={`${label}: ${t('Tools', 'ابزارها')}`}>
    {selectable && <><span role="status">{props.language === 'en' ? (selection.all ? `All results selected${selection.keys.length ? ` except ${selection.keys.length} rows` : ''}` : `${selection.keys.length} rows selected`) : selection.all ? `همه نتایج انتخاب شده‌اند${selection.keys.length ? ` به‌جز ${selection.keys.length} ردیف` : ''}` : `${selection.keys.length} ردیف انتخاب شده`}</span>
      <button type="button" disabled={!!state || (selection.all && !selection.keys.length)} onClick={() => select({all: true, keys: []})}>{t('Select all results', 'انتخاب همه نتایج')}</button>
      <button type="button" disabled={!selection.all && !selection.keys.length} onClick={() => select(emptySelection)}>{t('Clear selection', 'لغو انتخاب')}</button></>}
    {configurable && <ColumnSettings t={t} columns={columns} prefs={prefs} change={next => {
      if (!props.columnPreferences) setPrefs(next); props.onColumnPreferencesChange?.(next);
    }}/>}
    {typeof toolbar === 'function' ? toolbar(selection) : toolbar}
    {onExport && <ExportControls t={t} selectable={!!selectable} disabled={!!state} formats={props.exportFormats ?? ['csv', 'xlsx']} run={(scope, format) => onExport({scope, format, query, selection,
      fields: visible.map(c => c.field), rows: scope === 'page' ? pageRows : scope === 'all' ? grid.matches : grid.matches.filter(r => selection.all !== selectionKeys.has(rowKey(r)))})}/>}
  </div>}
  <div className="ui-data-grid" ref={scroll} style={virtual && {maxBlockSize: virtual.viewportHeight}} onScroll={virtual ? e => {
    const el = e.currentTarget;
    setScrollTop(Math.max(0, el.scrollTop - (el.querySelector('thead')?.offsetHeight ?? 0)));
  } : undefined}>
    <table role="table" aria-label={label} aria-busy={!!loading} aria-rowcount={window.virtualized ? grid.items.length + 1 + Number(props.footer != null || visible.some(c => c.footer != null)) : undefined} style={{gridTemplateColumns: tracks}}>
    <thead role="rowgroup"><tr role="row">{selectable && <th role="columnheader" scope="col"><PageCheckbox label={t('Select rows on this page', 'انتخاب ردیف‌های این صفحه')} disabled={!!state} checked={!!pageRows.length && pageSelected === pageRows.length} mixed={pageSelected > 0 && pageSelected < pageRows.length} onChange={selectPage}/></th>}
      {renderDetail && <th role="columnheader" scope="col" aria-label={t('Details', 'جزئیات')}/>}
      {visible.map(c => { const sort = query.sort?.field === c.field ? query.sort.direction : null;
        return <th role="columnheader" scope="col" key={c.field} style={sticky(c, true)} aria-sort={sort ? sort === 'asc' ? 'ascending' : 'descending' : undefined}>
          {props.sortable && c.sortable !== false ? <button className="bf-grid-sort" type="button" aria-label={`${t('Sort by', 'مرتب‌سازی')} ${c.header || c.field}`} onClick={() => change(nextSort(query,c.field))}>{c.header}<GridIcon name={sort ?? 'sort'} /></button> : c.header}
          {props.filterable && c.filterable !== false && <input className="bf-grid-filter" type="search" aria-label={`${t('Filter', 'فیلتر')} ${c.header || c.field}`} value={query.filters[c.field] ?? ''} onChange={e => change({...query, page: 0, filters: {...query.filters, [c.field]: e.target.value}})}/>}
        </th>;
      })}</tr></thead>
    <tbody role="rowgroup">{state !== null ? <tr role="row"><td role="cell" colSpan={span} className="ui-grid-span"><div role={loadError ? 'alert' : 'status'}>{state}</div></td></tr> : <>{spacer(window.before)}{grid.items.slice(window.start, window.end).map((item,index) => {
      const {row, key} = item, open = expanded === row && !stale;
      const status = tree && item.expanded ? grid.cache.state(key).status : undefined;
      return <Fragment key={`${typeof key}:${key}`}><tr role="row" aria-rowindex={window.virtualized ? window.start + index + 2 : undefined} style={window.virtualized ? {height: virtual!.rowHeight} : undefined}>
        {selectable && <td role="cell" style={fixed}><input type="checkbox" aria-label={`${t('Select row', 'انتخاب ردیف')} ${key}`} checked={isSelected(selection,key)} onChange={() => select(toggleKey(selection,key))}/></td>}
        {renderDetail && <td role="cell" className="ui-grid-toggle-cell" style={fixed}>{!detailRowDisabled?.(row) && <button ref={open ? detailToggle : undefined} type="button" aria-label={`${open ? t('Close details for', 'بستن جزئیات') : t('Open details for', 'باز کردن جزئیات')} ${detailRowLabel?.(row) ?? key}`} aria-expanded={open} aria-controls={open ? id : undefined}
          onClick={() => changeDetail(open ? null : row)}><GridIcon name={open ? 'collapse' : 'expand'} /></button>}</td>}
        {visible.map((c, i) => { const value = c.render ? c.render(row) : String(columnValue(row,c) ?? '');
          return <td role="cell" key={c.field} style={{...fixed, ...sticky(c)}}>{tree && !i ? <div style={{paddingInlineStart: `${item.depth}rem`}}>
            {item.hasChildren && <button type="button" aria-expanded={item.expanded} aria-label={`${t('Child rows for', 'زیرردیف‌های')} ${key}`} onClick={() => grid.toggle(row,item.expanded)}><GridIcon name={item.expanded ? 'collapse' : 'expand'} /></button>} {value}
            {status === 'loading' && <small role="status">{loadingText}</small>}{status === 'error' && <><small role="alert">{t('Could not load child rows', 'دریافت زیرردیف‌ها ناموفق بود')}</small><button type="button" onClick={() => grid.load(row)}>{t('Retry', 'تلاش دوباره')}</button></>}
          </div> : value}</td>;
        })}</tr>{open && renderDetail && <tr role="row"><td role="cell" className="ui-grid-span ui-grid-detail" colSpan={span} id={id}>{renderDetail(row, {close: closeDetail})}</td></tr>}</Fragment>;
    })}{spacer(window.after)}</>}</tbody>
    {(props.footer != null || visible.some(c => c.footer != null)) && <tfoot role="rowgroup"><tr role="row">{props.footer != null ? <td role="cell" colSpan={span} className="ui-grid-span">{props.footer}</td> : <>{Array.from({length:utilityCount}, (_,i) => <td role="cell" key={i}/>)}{visible.map(c => <td role="cell" key={c.field} style={sticky(c,true)}>{typeof c.footer === 'function' ? c.footer(pageRows) : c.footer}</td>)}</>}</tr></tfoot>}
    </table></div>
    {props.paginated && <nav className="bf-grid-pager" aria-label={`${label}: ${t('Pagination', 'صفحه‌بندی')}`}>
      <button type="button" disabled={!!loading || grid.page === 0} onClick={() => change({...query,page:grid.page-1})}><GridIcon name="previous" />{t('Previous page', 'صفحه قبل')}</button>
      <span role="status">{t(`Page ${grid.page + 1} of ${grid.pages} (${grid.count} rows)`, `صفحه ${grid.page + 1} از ${grid.pages} (${grid.count} ردیف)`)}</span>
      <button type="button" disabled={!!loading || grid.page+1 >= grid.pages} onClick={() => change({...query,page:grid.page+1})}><GridIcon name="next" />{t('Next page', 'صفحه بعد')}</button>
      <label>{t('Rows per page', 'تعداد در صفحه')} <select value={query.pageSize} onChange={e => change({...query,page:0,pageSize:Number(e.target.value)})}>{[...new Set([10,30,50,100,query.pageSize])].sort((a,b) => a-b).map(n => <option key={n} value={n}>{n}</option>)}</select></label>
    </nav>}
  </>;
}
export {BaftDataGrid as DataGrid};
