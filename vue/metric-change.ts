import {defineComponent, h, type PropType} from 'vue';
import {metricChangeModel, type BaftMetricChangeFormat, type BaftMetricBetter} from '../shared/metric-change';
export type {BaftMetricChangeFormat, BaftMetricBetter} from '../shared/metric-change';

export const BaftMetricChange = defineComponent({name: 'BaftMetricChange',
  props: {value: {type: Number as PropType<number | null>, required: true}, previous: {type: Number as PropType<number | null>, required: true},
    format: {type: String as PropType<BaftMetricChangeFormat>, default: 'percent'}, better: {type: String as PropType<BaftMetricBetter>, default: 'higher'},
    locale: {type: String, default: 'fa'}, caption: String},
  setup: p => () => {
    const m = metricChangeModel(p.value, p.previous, p.format, p.better, p.locale);
    return h('span', {class: 'bf-metric-change', 'data-tone': m.tone, 'data-direction': m.direction, lang: p.locale}, [
      h('span', {class: 'bf-metric-change__badge'}, [
        m.direction !== 'unknown' && h('span', {'aria-hidden': 'true'}, m.direction === 'up' ? '↑' : m.direction === 'down' ? '↓' : '→'),
        m.tone !== 'neutral' && h('span', {'aria-hidden': 'true'}, m.tone === 'positive' ? '✓' : '!'),
        h('span', {class: 'bf-display-sr-only'}, m.description), h('bdi', m.display),
      ]), p.caption && h('span', {class: 'bf-metric-change__caption'}, p.caption),
    ]);
  },
});
