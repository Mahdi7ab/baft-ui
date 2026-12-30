import React, {useId, useLayoutEffect, useRef, useState} from 'react';
import {dateMonthName, readDate, type BaftCalendar, type BaftCalendarLocale} from '../../shared/calendar/systems';
import {optionText} from '../../shared/calendar';
import {calendarGrid, changeCalendarPage, clampDate, formatDate, localToday, moveCalendarDate} from '../../shared/calendar/grid';

interface CalendarGridProps {
  calendar: BaftCalendar;
  locale?: BaftCalendarLocale;
  selected: string | null;
  min: string;
  max: string;
  label: string;
  id?: string;
  errorId?: string;
  invalid?: boolean;
  disabled?: boolean;
  onSelect: (date: string) => void;
}

/** Inline disclosure with a single tab stop for days and arrow-key navigation. */
export function CalendarGrid({calendar, locale, selected, min, max, label, id: controlId, errorId, invalid, disabled, onSelect}: CalendarGridProps) {
  const english = locale === 'en', id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(min);
  const trigger = useRef<HTMLButtonElement>(null), panel = useRef<HTMLDivElement>(null);
  const focusDay = useRef(false);
  const current = clampDate(active, min, max);
  useLayoutEffect(() => {
    if (open && focusDay.current) {
      focusDay.current = false;
      panel.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus({preventScroll: true});
    }
  }, [open, current]);
  function close() { setOpen(false); trigger.current?.focus(); }
  function toggle() {
    if (open) { close(); return; }
    focusDay.current = true;
    setActive(clampDate(selected ?? localToday(), min, max));
    setOpen(true);
  }
  function move(event: React.KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    const next = moveCalendarDate(calendar, current, event.key, event.shiftKey, rtl, min, max);
    if (!next) return;
    event.preventDefault();
    if (next !== current) { focusDay.current = true; setActive(next); }
  }
  const grid = calendarGrid(calendar, current, min, max, locale);
  const first = readDate(calendar, min)!, last = readDate(calendar, max)!;
  const years = Array.from({length: last[0] - first[0] + 1}, (_, i) => first[0] + i);
  const firstMonth = grid.year === first[0] ? first[1] : 1, lastMonth = grid.year === last[0] ? last[1] : 12;
  const page = (year: number, month: number) => setActive(changeCalendarPage(calendar, current, year, month, min, max));
  const today = localToday();
  return <div className="bf-calendar-disclosure">
    <button ref={trigger} id={controlId} type="button" className="bf-date-picker__trigger" disabled={disabled}
      aria-invalid={invalid || undefined} aria-describedby={errorId}
      aria-expanded={open && !disabled} aria-controls={open && !disabled ? id : undefined} aria-label={`${label}: ${selected ? formatDate(selected, calendar, locale) : english ? 'Choose date' : 'انتخاب تاریخ'}`}
      onClick={toggle}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/></svg>
      <bdi>{selected ? formatDate(selected, calendar, locale) : english ? 'Choose date' : 'انتخاب تاریخ'}</bdi>
    </button>
    {open && !disabled && <div ref={panel} id={id} className="bf-date-picker__panel" onKeyDown={event => {
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close(); }
    }}>
      <div className="bf-calendar-grid__period">
        <select aria-label={english ? 'Month' : 'ماه'} value={grid.month} onChange={event => page(grid.year, +event.target.value)}>
          {Array.from({length: lastMonth - firstMonth + 1}, (_, i) => firstMonth + i).map(month =>
            <option key={month} value={month}>{dateMonthName(calendar, month, locale)}</option>)}
        </select>
        <select aria-label={english ? 'Year' : 'سال'} value={grid.year} onChange={event => {
          const year = +event.target.value;
          page(year, Math.min(year === last[0] ? last[1] : 12, Math.max(year === first[0] ? first[1] : 1, grid.month)));
        }}>
          {years.map(year => <option key={year} value={year}>{optionText('date', 2, year, calendar, locale)}</option>)}
        </select>
      </div>
      <table className="bf-date-picker__days" aria-label={`${dateMonthName(calendar, grid.month, locale)} ${optionText('date', 2, grid.year, calendar, locale)}`}
        aria-describedby={`${id}-help`} onKeyDown={move}>
        <thead><tr>{grid.weekdays.map(day => <th key={day.name} scope="col" aria-label={day.name}>{day.short}</th>)}</tr></thead>
        <tbody>{grid.rows.map((row, i) => <tr key={i}>{row.map((day, j) => <td key={j}>{day && <button type="button"
          tabIndex={day.iso === current ? 0 : -1} disabled={day.disabled} aria-label={day.label}
          aria-pressed={day.iso === selected} aria-current={day.iso === today ? 'date' : undefined}
          onClick={() => { onSelect(day.iso); close(); }}>{day.number}</button>}</td>)}</tr>)}</tbody>
      </table>
      <p className="bf-calendar-grid__help" id={`${id}-help`}>{english ? 'Use arrow keys to move between days.' : 'برای جابه‌جایی بین روزها از کلیدهای جهت‌نما استفاده کنید.'}</p>
    </div>}
  </div>;
}
