import React from 'react';
import {ganttModel, type BaftGanttTask} from '../shared/gantt-chart';
export type {BaftGanttTask} from '../shared/gantt-chart';

export interface BaftGanttChartProps {label: string; tasks: readonly BaftGanttTask[]; locale?: string; dir?: 'rtl' | 'ltr'}

export function BaftGanttChart({label, tasks, locale = 'fa', dir}: BaftGanttChartProps) {
  const m = ganttModel(tasks, locale);
  return <figure className="bf-gantt" lang={locale} dir={dir}>
    <figcaption><strong>{label}</strong></figcaption>
    {m.error ? <p className="bf-chart-empty">{m.error}</p> : <>
      <div className="bf-gantt__axis" aria-hidden="true"><span>{m.text.schedule}</span><div><bdi>{m.firstLabel}</bdi>{m.first !== m.last && <bdi>{m.lastLabel}</bdi>}</div></div>
      <ol className="bf-gantt__tasks" role="list">
        {m.rows!.map(row => <li key={row.id} className="bf-gantt__task">
          <div className="bf-gantt__info"><strong><bdi>{row.label}</bdi></strong>
            <span><time dateTime={row.start}>{row.startLabel}</time>{row.start !== row.end && <> {m.text.to} <time dateTime={row.end}>{row.endLabel}</time></>}</span>
            {row.progressLabel != null && <span>{m.text.progress} <bdi>{row.progressLabel}</bdi></span>}
          </div>
          <div className="bf-gantt__track" aria-hidden="true"><div className="bf-gantt__bar"
            style={{marginInlineStart: row.offset + '%', inlineSize: row.width + '%'}}>
            {row.progress != null && <span style={{inlineSize: row.progress + '%'}}/>}
          </div></div>
        </li>)}
      </ol>
      {m.hasProgress && <div className="bf-gantt__legend"><span><i className="bf-gantt__key-planned"/>{m.text.planned}</span>
        <span><i className="bf-gantt__key-completed"/>{m.text.completed}</span></div>}
    </>}
  </figure>;
}
