import React from 'react';
import {calendarHeatmapModel, type BaftCalendarHeatmapValue, type BaftWeekStart} from '../shared/calendar-heatmap';
export type {BaftCalendarHeatmapValue, BaftWeekStart} from '../shared/calendar-heatmap';

export interface BaftCalendarHeatmapProps {
  label: string; year: number; values: readonly BaftCalendarHeatmapValue[];
  weekStartsOn?: BaftWeekStart; locale?: string; dir?: 'rtl' | 'ltr';
}

export function BaftCalendarHeatmap({label, year, values, weekStartsOn, locale = 'fa', dir}: BaftCalendarHeatmapProps) {
  const m = calendarHeatmapModel(year, values, locale, weekStartsOn);
  return <figure className="bf-calendar-heatmap" lang={locale} dir={dir}>
    <figcaption><strong>{label}</strong>{m.error === null && <span>{m.text.year} <bdi>{m.yearLabel}</bdi></span>}</figcaption>
    {m.error !== null ? <p className="bf-chart-empty">{m.error}</p> : <>
      <div className="bf-calendar-heatmap__scroll" role="region" aria-label={label} tabIndex={0}>
        <div className="bf-calendar-heatmap__grid" aria-hidden="true">
          <div className="bf-calendar-heatmap__week"><span className="bf-calendar-heatmap__month"/>{m.weekdays.map((day, i) => <span className="bf-calendar-heatmap__weekday" key={i}>{day}</span>)}</div>
          {m.weeks.map((week, i) => <div className="bf-calendar-heatmap__week" key={i}>
            <span className="bf-calendar-heatmap__month">{week.month}</span>
            {week.dates.map((day, j) => <span key={j} className="bf-calendar-heatmap__day" data-level={day?.level}
              title={day ? day.dateLabel + ': ' + (day.valueLabel ?? m.text.none) : undefined}/>)}
          </div>)}
        </div>
      </div>
      <div className="bf-calendar-heatmap__legend"><span>{m.text.none}</span><i data-level="missing"/>
        {m.levels.length > 0 && <><span>{m.text.scale}</span><span>{m.levels.length > 1 ? m.text.low + ' ' : ''}<bdi>{m.zero}</bdi></span>
          {m.levels.map(level => <i key={level} data-level={level}/>)}
          {m.levels.length > 1 && <span>{m.text.high} <bdi>{m.max}</bdi></span>}</>}</div>
      <p className="bf-calendar-heatmap__hint">{m.text.scroll}</p>
      <details className="bf-calendar-heatmap__data"><summary>{m.text.details}</summary>
        {m.rows.length ? <div className="bf-calendar-heatmap__table"><table>
          <thead><tr><th scope="col">{m.text.date}</th><th scope="col">{m.text.value}</th></tr></thead>
          <tbody>{m.rows.map(row => <tr key={row.iso}><th scope="row"><time dateTime={row.iso}>{row.dateLabel}</time></th><td><bdi>{row.value}</bdi></td></tr>)}</tbody>
        </table></div> : <p>{m.text.none}</p>}
      </details>
    </>}
  </figure>;
}
