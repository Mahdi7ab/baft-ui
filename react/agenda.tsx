import React from 'react';
import {agendaModel, type BaftAgendaEvent} from '../shared/agenda';
export type {BaftAgendaEvent} from '../shared/agenda';

export interface BaftAgendaProps {
  label: string; events: readonly BaftAgendaEvent[]; locale?: string; dir?: 'rtl' | 'ltr';
  selectable?: boolean; selectedId?: string; onEventSelect?: (id: string) => void;
}
export function BaftAgenda({label, events, locale = 'fa', dir, selectable = false, selectedId, onEventSelect}: BaftAgendaProps) {
  const m = agendaModel(events, locale);
  return <section className="bf-agenda" aria-label={label} lang={locale} dir={dir}>
    <strong className="bf-agenda__title">{label}</strong>
    {m.error !== null ? <p>{m.error}</p> : !m.groups.length ? <p>{m.text.empty}</p> : m.groups.map(group =>
      <div className="bf-agenda__day" key={group.date}>
        <h3><time dateTime={group.date}>{group.label}</time></h3>
        <ul>{group.events.map(event => {
          const content = <>
            <span className="bf-agenda__time">{event.startLabel ? <>
              <time dateTime={event.date + 'T' + event.start}>{event.startLabel}</time>
              {event.endLabel && <> – <time dateTime={event.date + 'T' + event.end}>{event.endLabel}</time></>}
            </> : m.text.allDay}</span>
            <span className="bf-agenda__name">{event.title}</span>
            {event.location && <span className="bf-agenda__detail">{event.location}</span>}
            {event.description && <span className="bf-agenda__detail">{event.description}</span>}
          </>;
          return <li key={event.id}>{selectable
            ? <button type="button" className="bf-agenda__event" disabled={event.disabled} aria-pressed={selectedId === event.id}
                onClick={() => onEventSelect?.(event.id)}>{content}</button>
            : <div className="bf-agenda__event">{content}</div>}</li>;
        })}</ul>
      </div>)}
  </section>;
}
