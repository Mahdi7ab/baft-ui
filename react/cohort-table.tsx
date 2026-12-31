import React, {useEffect, useRef, useState} from 'react';
import {cohortTableModel, type BaftCohort} from '../shared/cohort-table';
import {observeScrollOverflow} from '../shared/scroll';
export type {BaftCohort} from '../shared/cohort-table';

export interface BaftCohortTableProps {
  label: string; periods: readonly string[]; cohorts: readonly BaftCohort[]; showCounts?: boolean; locale?: string; dir?: 'rtl' | 'ltr';
}
export function BaftCohortTable({label, periods, cohorts, showCounts = true, locale = 'fa', dir}: BaftCohortTableProps) {
  const m = cohortTableModel(periods, cohorts, locale), scroll = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false), hasRows = m.error === null && !!m.rows.length && !!m.periods.length;
  useEffect(() => {
    if (scroll.current) return observeScrollOverflow(scroll.current, setOverflow);
    setOverflow(false);
  }, [hasRows]);
  return <figure className="bf-cohort" lang={locale} dir={dir}>
    <figcaption><strong>{label}</strong></figcaption>
    {m.error !== null ? <p role="status">{m.error}</p> : !hasRows ? <p>{m.text.empty}</p> : <>
      {overflow && <p className="bf-cohort__hint">{m.text.scroll}</p>}
      <div className="bf-cohort__scroll" ref={scroll} tabIndex={overflow ? 0 : undefined}
        role={overflow ? 'region' : undefined} aria-label={overflow ? m.text.region : undefined}>
        <table><caption className="bf-visually-hidden">{label}</caption><thead><tr>
          <th scope="col">{m.text.cohort}</th><th scope="col">{m.text.size}</th>
          {m.periods.map(period => <th scope="col" key={period}><bdi>{period}</bdi></th>)}
        </tr></thead><tbody>{m.rows.map(row => <tr key={row.label}>
          <th scope="row"><bdi>{row.label}</bdi></th><td><bdi>{row.size}</bdi></td>
          {row.cells.map((cell, i) => <td key={i} data-level={cell?.level}>
            {cell ? <><strong><bdi>{cell.rate}</bdi></strong>{showCounts && <small>{m.text.count} <bdi>{cell.count}</bdi></small>}</>
              : <><span aria-hidden="true">—</span><span className="bf-visually-hidden">{m.text.missing}</span></>}
          </td>)}
        </tr>)}</tbody></table>
      </div>
    </>}
  </figure>;
}
