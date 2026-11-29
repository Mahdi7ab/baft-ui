import {defineComponent, h, type PropType} from 'vue';
import {
  displayRecordValue, recordDetailsEmptyMessage, recordDetailsLabel, recordDetailsMissingValue,
  timelineEmptyMessage, timelineLabel, type BaftRecordField, type BaftTimelineEvent,
} from '../../shared/record-views';

export const BaftRecordDetails = defineComponent({
  name: 'BaftRecordDetails',
  props: {
    fields: {type: Array as PropType<readonly BaftRecordField[]>, default: () => []},
    label: {type: String, default: recordDetailsLabel},
    emptyMessage: {type: String, default: recordDetailsEmptyMessage},
    missingValue: {type: String, default: recordDetailsMissingValue},
  },
  setup(props) {
    return () => h('section', {class: 'bf-record-details', 'aria-label': props.label}, [
      props.fields.length
        ? h('dl', {class: 'bf-record-details-list'}, props.fields.map(field =>
          h('div', {class: 'bf-record-details-field'}, [
            h('dt', field.label), h('dd', [h('bdi', String(displayRecordValue(field.value, props.missingValue)))]),
          ])))
        : h('p', {class: 'bf-record-views-empty'}, props.emptyMessage),
    ]);
  },
});

export const BaftTimeline = defineComponent({
  name: 'BaftTimeline',
  props: {
    /** Events are displayed in supplied order. */
    events: {type: Array as PropType<readonly BaftTimelineEvent[]>, default: () => []},
    label: {type: String, default: timelineLabel},
    emptyMessage: {type: String, default: timelineEmptyMessage},
  },
  setup(props) {
    return () => h('section', {class: 'bf-timeline', 'aria-label': props.label}, [
      props.events.length
        ? h('ol', {class: 'bf-timeline-events', role: 'list'}, props.events.map((event, index) =>
          h('li', {class: 'bf-timeline-event', key: event.id ?? index}, [
            h('p', {class: 'bf-timeline-title'}, event.title),
            h('time', {datetime: event.dateTime}, [h('bdi', event.timeLabel ?? event.dateTime)]),
            event.description ? h('p', {class: 'bf-timeline-description'}, event.description) : null,
          ])))
        : h('p', {class: 'bf-record-views-empty'}, props.emptyMessage),
    ]);
  },
});
