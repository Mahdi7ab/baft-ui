import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import {
  displayRecordValue, recordDetailsEmptyMessage, recordDetailsLabel, recordDetailsMissingValue,
  timelineEmptyMessage, timelineLabel, type BaftRecordField, type BaftTimelineEvent,
} from '../../shared/record-views';

export type { BaftRecordField, BaftTimelineEvent } from '../../shared/record-views';

@Component({
  selector: 'baft-record-details',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="bf-record-details" [attr.aria-label]="label()">
      @if (fields().length) {
        <dl class="bf-record-details-list">
          @for (field of fields(); track $index) {
            <div class="bf-record-details-field">
              <dt>{{field.label}}</dt>
              <dd><bdi>{{displayRecordValue(field.value, missingValue())}}</bdi></dd>
            </div>
          }
        </dl>
      } @else {
        <p class="bf-record-views-empty">{{emptyMessage()}}</p>
      }
    </section>
  `,
})
export class BaftRecordDetailsComponent {
  readonly fields = input<readonly BaftRecordField[]>([]);
  readonly label = input(recordDetailsLabel);
  readonly emptyMessage = input(recordDetailsEmptyMessage);
  readonly missingValue = input(recordDetailsMissingValue);
  protected readonly displayRecordValue = displayRecordValue;
}

@Component({
  selector: 'baft-timeline',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="bf-timeline" [attr.aria-label]="label()">
      @if (events().length) {
        <ol class="bf-timeline-events" role="list">
          @for (event of events(); track event.id ?? $index) {
            <li class="bf-timeline-event">
              <p class="bf-timeline-title">{{event.title}}</p>
              <time [attr.datetime]="event.dateTime"><bdi>{{event.timeLabel ?? event.dateTime}}</bdi></time>
              @if (event.description) { <p class="bf-timeline-description">{{event.description}}</p> }
            </li>
          }
        </ol>
      } @else {
        <p class="bf-record-views-empty">{{emptyMessage()}}</p>
      }
    </section>
  `,
})
export class BaftTimelineComponent {
  /** Events are displayed in the supplied order. */
  readonly events = input<readonly BaftTimelineEvent[]>([]);
  readonly label = input(timelineLabel);
  readonly emptyMessage = input(timelineEmptyMessage);
}
