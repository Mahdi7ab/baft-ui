import React from 'react';
import {comparisonTableModel, type BaftComparisonColumn, type BaftComparisonRow} from '../shared/comparison-table';
export type {BaftComparisonColumn, BaftComparisonRow, BaftComparisonValue} from '../shared/comparison-table';
export interface BaftComparisonTableProps {label: string; columns: readonly BaftComparisonColumn[]; rows: readonly BaftComparisonRow[]; locale?: string; dir?: 'rtl' | 'ltr'}

export function BaftComparisonTable({label, columns, rows, locale = 'fa', dir}: BaftComparisonTableProps) {
  const m = comparisonTableModel(columns, rows, locale);
  return <section className="bf-comparison-table" lang={locale} dir={dir}>
    <strong className="bf-comparison-table__title" aria-hidden={!m.error || undefined}>{label}</strong>
    {m.error ? <p className="bf-comparison-empty">{m.error}</p> : <>
      <p className="bf-comparison-table__hint">{m.text.scroll}</p>
      <div className="bf-comparison-table__scroll" role="region" aria-label={label} tabIndex={0}>
        <table><caption className="bf-visually-hidden">{label}</caption><thead><tr><th scope="col">{m.text.feature}</th>
          {m.columns!.map(column => <th key={column.id} scope="col"><bdi>{column.label}</bdi></th>)}</tr></thead>
          <tbody>{m.rows!.map(row => <tr key={row.id}><th scope="row"><bdi>{row.label}</bdi></th>
            {row.cells.map((cell, i) => <td key={m.columns![i].id}><bdi>{cell}</bdi></td>)}</tr>)}</tbody>
        </table>
      </div>
    </>}
  </section>;
}
