import {defineComponent, h, type PropType} from 'vue';
import {funnelModel, type BaftFunnelStage} from '../shared/funnel-chart';
export type {BaftFunnelStage} from '../shared/funnel-chart';

export const BaftFunnelChart = defineComponent({name: 'BaftFunnelChart',
  props: {label: {type: String, required: true}, stages: {type: Array as PropType<readonly BaftFunnelStage[]>, required: true},
    description: String, locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const m = funnelModel(p.stages, p.locale);
    return h('figure', {class: 'bf-funnel', lang: p.locale, dir: p.dir}, [
      h('figcaption', [h('strong', p.label), p.description ? h('span', p.description) : null]),
      m.error ? h('p', {class: 'bf-comparison-empty'}, m.error) : h('ol', {class: 'bf-funnel__rows', role: 'list'}, m.rows.map((row, i) =>
        h('li', {class: 'bf-funnel__row', key: i}, [
          h('div', {class: 'bf-funnel__heading'}, [h('strong', h('bdi', row.label)), h('bdi', row.value)]),
          h('div', {class: 'bf-funnel__track', 'aria-hidden': 'true'}, [h('i', {style: {inlineSize: `${row.width}%`}})]),
          h('div', {class: 'bf-funnel__details'}, [h('span', [m.text.share + ' ', h('bdi', row.share)]),
            row.previous !== null ? h('span', [m.text.previous + ' ', h('bdi', row.previous)]) : null]),
        ])))]);
  };},
});
