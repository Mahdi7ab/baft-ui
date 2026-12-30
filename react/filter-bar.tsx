import React, {useRef} from 'react';
import {filterBarLabels, filterName, scheduleFilterFocus, type BaftActiveFilter} from '../shared/feedback/filter-bar';
export type {BaftActiveFilter} from '../shared/feedback/filter-bar';

export interface BaftFilterBarProps {
  label: string; filters: readonly BaftActiveFilter[]; onRemove: (id: string) => void; onClear: () => void;
  disabled?: boolean; locale?: string;
}

/** Displays applied filters and lets users remove individual filters or clear the bar. */
export function BaftFilterBar({label, filters, onRemove, onClear, disabled, locale = 'fa'}: BaftFilterBarProps) {
  const root = useRef<HTMLElement>(null), t = filterBarLabels(locale);
  return <section ref={root} className="bf-filter-bar" aria-label={label} tabIndex={-1} lang={locale}>
    <strong>{label}</strong>{filters.length ? <><ul className="bf-filter-bar__list">{filters.map(filter => <li key={filter.id}>
      <bdi>{filterName(filter)}</bdi><button type="button" disabled={disabled} data-filter-remove={filter.id}
        aria-label={t.remove(filterName(filter))} onClick={event => {scheduleFilterFocus(root.current, event.currentTarget, filter.id); onRemove(filter.id);}}>
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4 4l8 8m0-8-8 8"/></svg>
      </button></li>)}</ul><button type="button" disabled={disabled}
        onClick={event => {scheduleFilterFocus(root.current, event.currentTarget); onClear();}}>{t.clear}</button></>
      : <span className="bf-filter-bar__empty">{t.empty}</span>}
  </section>;
}
