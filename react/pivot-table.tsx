import React, {useEffect, useRef, useState} from 'react';
import {pivotTableModel, type BaftPivotAggregation, type BaftPivotRecord} from '../shared/pivot-table';
import {observeScrollOverflow} from '../shared/scroll';
export type {BaftPivotAggregation, BaftPivotRecord} from '../shared/pivot-table';

export interface BaftPivotTableProps {
  label: string; records: readonly BaftPivotRecord[]; aggregation?: BaftPivotAggregation;
  showTotals?: boolean; locale?: string; dir?: 'rtl' | 'ltr';
}
export function BaftPivotTable({label, records, aggregation = 'sum', showTotals = true, locale = 'fa', dir}: BaftPivotTableProps) {
  const m = pivotTableModel(records, aggregation, locale), scroll = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false), hasRows = m.error === null && !!m.rows.length;
  useEffect(() => {
    if (scroll.current) return observeScrollOverflow(scroll.current, setScrollable);
    setScrollable(false);
  }, [hasRows]);
  const cell = (value: string | null) => value === null
    ? <><span aria-hidden="true">—</span><span className="bf-visually-hidden">{m.text.missing}</span></> : <bdi>{value}</bdi>;
  return <figure className="bf-pivot" lang={locale} dir={dir}>
    <figcaption><strong>{label}</strong>{m.error === null && <span>{m.aggregationLabel}</span>}</figcaption>
    {m.error !== null ? <p role="status">{m.error}</p> : !hasRows ? <p>{m.text.empty}</p> : <>
      {scrollable && <p className="bf-pivot__hint">{m.text.scroll}</p>}
      <div className="bf-pivot__scroll" ref={scroll} tabIndex={scrollable ? 0 : undefined}
        role={scrollable ? 'region' : undefined} aria-label={scrollable ? m.text.region : undefined}>
        <table><caption className="bf-visually-hidden">{label}</caption>
          <thead><tr><th scope="col">{m.text.row}</th>{m.columns.map(column => <th scope="col" key={column}><bdi>{column}</bdi></th>)}
            {showTotals && <th scope="col">{m.text.total}</th>}</tr></thead>
          <tbody>{m.rows.map(row => <tr key={row.label}><th scope="row"><bdi>{row.label}</bdi></th>
            {row.cells.map((value, index) => <td key={m.columns[index]}>{cell(value)}</td>)}
            {showTotals && <td className="bf-pivot__total">{cell(row.total)}</td>}</tr>)}</tbody>
          {showTotals && <tfoot><tr><th scope="row">{m.text.total}</th>
            {m.columnTotals.map((value, index) => <td key={m.columns[index]}>{cell(value)}</td>)}
            <td>{cell(m.grandTotal)}</td></tr></tfoot>}
        </table>
      </div>
    </>}
  </figure>;
}
