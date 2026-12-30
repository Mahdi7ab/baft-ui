import React, {useState} from 'react';
import {BaftAgenda} from './agenda';
import {scheduleCalendarModel, moveScheduleFocus} from '../shared/schedule-calendar';
import type {BaftAgendaEvent} from '../shared/agenda';
import type {BaftCalendar, BaftCalendarLocale} from '../shared/calendar/systems';

export interface BaftScheduleCalendarProps {
  label: string; month: string; events: readonly BaftAgendaEvent[]; selectedDate?: string; calendar?: BaftCalendar;
  locale?: BaftCalendarLocale; dir?: 'rtl' | 'ltr'; selectableEvents?: boolean; selectedId?: string;
  onMonthChange?: (month: string) => void; onDateSelect?: (date: string) => void; onEventSelect?: (id: string) => void;
}
export function BaftScheduleCalendar({label, month, events, selectedDate, calendar = 'jalali', locale = 'fa', dir,
  selectableEvents = false, selectedId, onMonthChange, onDateSelect, onEventSelect}: BaftScheduleCalendarProps) {
  const m = scheduleCalendarModel(month, events, selectedDate, calendar, locale);
  const [focused, setFocused] = useState<string | null>(null);
  const tabDate = m.error === null ? focused && m.dates.includes(focused) ? focused : m.selected ?? m.dates[0] : null;
  return <section className="bf-schedule" lang={locale} dir={dir} aria-label={label}>
    <strong className="bf-schedule__title">{label}</strong>
    {m.error !== null ? <p>{m.error}</p> : <>
      <header className="bf-schedule__header">
        <button type="button" disabled={!m.previous} onClick={() => m.previous && onMonthChange?.(m.previous)}>{m.text.previous}</button>
        <strong aria-live="polite">{m.title}</strong>
        <button type="button" disabled={!m.next} onClick={() => m.next && onMonthChange?.(m.next)}>{m.text.next}</button>
      </header>
      <table className="bf-schedule__grid" aria-label={m.title}>
        <thead><tr>{m.weekdays.map(day => <th key={day.name} scope="col" abbr={day.name}><span aria-hidden="true">{day.short}</span><span className="bf-visually-hidden">{day.name}</span></th>)}</tr></thead>
        <tbody>{m.rows.map((row, i) => <tr key={i}>{row.map((cell, column) => <td key={column}>{cell &&
          <button type="button" data-date={cell.iso} data-column={column} tabIndex={tabDate === cell.iso ? 0 : -1}
            aria-label={cell.accessible} aria-pressed={m.selected === cell.iso}
            onFocus={() => setFocused(cell.iso)} onKeyDown={event => moveScheduleFocus(event.nativeEvent, m.dates, event.currentTarget)}
            onClick={() => onDateSelect?.(cell.iso)}><span>{cell.number}</span></button>}
          {!!cell?.count && <small aria-hidden="true">{cell.countLabel}</small>}</td>)}</tr>)}</tbody>
      </table>
      {m.hasEvents && <small className="bf-schedule__legend">{m.text.legend}</small>}
      {m.selectedLabel ? <BaftAgenda label={m.selectedLabel} events={m.selectedEvents} locale={locale}
        selectable={selectableEvents} selectedId={selectedId} onEventSelect={onEventSelect}/> : <p>{m.text.select}</p>}
    </>}
  </section>;
}
