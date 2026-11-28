import React, { Fragment, useEffect, useId, useState } from 'react';

export interface DataGridColumn<T> {
  /** Unique field or synthetic column ID. */
  field: string;
  header: string;
  /** Pixel baseline. Omit to measure the rendered header and cells. */
  width?: number;
  /** Do not distribute spare space to this column (requires a width). */
  fixed?: boolean;
  render?: (row: T) => React.ReactNode;
}

export interface DataGridProps<T extends object> {
  rows: readonly T[];
  columns: readonly DataGridColumn<T>[];
  rowKey: (row: T) => string | number;
  label?: string;
  loading?: boolean;
  loadError?: string | null;
  emptyText?: string;
  loadingText?: string;
  renderDetail?: (row: T) => React.ReactNode;
  detailRowDisabled?: (row: T) => boolean;
  detailRowLabel?: (row: T) => string;
  expandedRow?: T | null;
  onExpandedRowChange?: (row: T | null) => void;
}

/** Import styles/tokens.css and styles/data-grid.css in the application. */
export function DataGrid<T extends object>({ rows, columns, rowKey, label = 'جدول داده‌ها',
  loading, loadError, emptyText = 'هنوز اطلاعاتی وجود ندارد', loadingText = 'در حال دریافت اطلاعات',
  renderDetail, detailRowDisabled, detailRowLabel, expandedRow, onExpandedRowChange }: DataGridProps<T>) {
  const id = useId();
  const [local, setLocal] = useState<T | null>(null);
  const expanded = expandedRow === undefined ? local : expandedRow;
  const state = loadError || (loading ? loadingText : !rows.length ? emptyText : null);
  const stale = expanded !== null && (state !== null || !renderDetail || !rows.includes(expanded) || !!detailRowDisabled?.(expanded));
  useEffect(() => {
    if (stale) {
      if (expandedRow === undefined) setLocal(null);
      onExpandedRowChange?.(null);
    }
  }, [stale, expanded, expandedRow, onExpandedRowChange]);
  const widths = columns.map(c => Number.isFinite(c.width) && c.width! > 0 ? c.width : undefined);
  const hasAuto = widths.includes(undefined);
  const tracks = columns.map((c, i) => widths[i] === undefined ? 'max-content' : `${widths[i]}px`);
  // Auto tracks share spare space after intrinsic measurement. With all widths
  // specified, stretch only non-utility baselines. Never shrink below content.
  const template = tracks.map((w, i) => widths[i] === undefined || (!hasAuto && !columns[i].fixed) ? `minmax(${w}, auto)` : w);
  if (renderDetail) template.unshift('3rem');
  const span = Math.max(1, template.length);
  return <div className="ui-data-grid"><table role="table" aria-label={label} aria-busy={!!loading} style={{gridTemplateColumns: template.join(' ')}}>
    <thead role="rowgroup"><tr role="row">{renderDetail && <th role="columnheader" scope="col" aria-label="جزئیات" />}
      {columns.map(c => <th role="columnheader" scope="col" key={c.field}>{c.header}</th>)}
    </tr></thead>
    <tbody role="rowgroup">{state !== null ? <tr role="row"><td role="cell" colSpan={span} className="ui-grid-span"><div role={loadError ? 'alert' : 'status'}>{state}</div></td></tr> : rows.map(row => {
      const open = expanded === row && !stale;
      const key = rowKey(row);
      return <Fragment key={key}><tr role="row">{renderDetail && <td role="cell" className="ui-grid-toggle-cell">{!detailRowDisabled?.(row) && <button type="button" aria-label={`${open ? 'بستن جزئیات' : 'باز کردن جزئیات'} ${detailRowLabel?.(row) ?? key}`} aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => {
        const next = open ? null : row;
        if (expandedRow === undefined) setLocal(next);
        onExpandedRowChange?.(next);
      }}><span aria-hidden="true">{open ? '−' : '+'}</span></button>}</td>}
        {columns.map(c => <td role="cell" key={c.field}>{c.render ? c.render(row) : String((row as Record<string, unknown>)[c.field] ?? '')}</td>)}
      </tr>{open && renderDetail && <tr role="row"><td role="cell" className="ui-grid-span ui-grid-detail" colSpan={span} id={id}>{renderDetail(row)}</td></tr>}</Fragment>;
    })}</tbody>
  </table></div>;
}
