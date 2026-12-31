import {defineComponent, h, type PropType} from 'vue';
import {durationDisplayModel, type BaftDurationFormat} from '../shared/duration-display';
export type {BaftDurationFormat} from '../shared/duration-display';

export const BaftDurationDisplay = defineComponent({name: 'BaftDurationDisplay',
  props: {seconds: {type: Number as PropType<number | null>, required: true},
    format: {type: String as PropType<BaftDurationFormat>, default: 'clock'}, locale: {type: String, default: 'fa'}},
  setup: p => () => {
    const m = durationDisplayModel(p.seconds, p.locale);
    return h('span', {class: 'bf-duration-display', lang: p.locale}, m.available
      ? h('time', {datetime: m.dateTime}, p.format === 'clock' ? [
        h('bdi', {dir: 'ltr', 'aria-hidden': 'true'}, m.clock), h('span', {class: 'bf-display-sr-only'}, m.units),
      ] : m.units)
      : [h('span', {'aria-hidden': 'true'}, '—'), h('span', {class: 'bf-display-sr-only'}, m.units)]);
  },
});
