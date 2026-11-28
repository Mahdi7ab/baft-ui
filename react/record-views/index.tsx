import React from 'react';
import {
  displayRecordValue, recordDetailsEmptyMessage, recordDetailsLabel, recordDetailsMissingValue,
  timelineEmptyMessage, timelineLabel, type BaftRecordField, type BaftTimelineEvent,
} from '../../shared/record-views';

export type { BaftRecordField, BaftTimelineEvent } from '../../shared/record-views';

export interface BaftRecordDetailsProps {
  fields?: readonly BaftRecordField[];
  label?: string;
  emptyMessage?: string;
  missingValue?: string;
}

export function BaftRecordDetails({
  fields = [], label = recordDetailsLabel, emptyMessage = recordDetailsEmptyMessage,
  missingValue = recordDetailsMissingValue,
}: BaftRecordDetailsProps) {
  return <section className="bf-record-details" aria-label={label}>
    {fields.length ? <dl className="bf-record-details-list">
      {fields.map((field, index) => <div className="bf-record-details-field" key={index}>
        <dt>{field.label}</dt>
        <dd><bdi>{displayRecordValue(field.value, missingValue)}</bdi></dd>
      </div>)}
    </dl> : <p className="bf-record-views-empty">{emptyMessage}</p>}
  </section>;
}

export interface BaftTimelineProps {
  /** Events are displayed in the supplied order. */
  events?: readonly BaftTimelineEvent[];
  label?: string;
  emptyMessage?: string;
}

export function BaftTimeline({events = [], label = timelineLabel, emptyMessage = timelineEmptyMessage}: BaftTimelineProps) {
  return <section className="bf-timeline" aria-label={label}>
    {events.length ? <ol className="bf-timeline-events" role="list">
      {events.map((event, index) => <li className="bf-timeline-event" key={event.id == null ? index : `id:${event.id}`}>
        <p className="bf-timeline-title">{event.title}</p>
        <time dateTime={event.dateTime}><bdi>{event.timeLabel ?? event.dateTime}</bdi></time>
        {event.description && <p className="bf-timeline-description">{event.description}</p>}
      </li>)}
    </ol> : <p className="bf-record-views-empty">{emptyMessage}</p>}
  </section>;
}
