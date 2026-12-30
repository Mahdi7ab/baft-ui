import {defineComponent, h, type PropType} from 'vue';
import {bulletModel, type BaftBulletBand} from '../shared/bullet-chart';
export type {BaftBulletBand, BaftBulletOptions} from '../shared/bullet-chart';

export const BaftBulletChart = defineComponent({name: 'BaftBulletChart',
  props: {label: {type: String, required: true}, value: {type: Number, required: true}, target: {type: Number, required: true},
    min: {type: Number, default: 0}, max: {type: Number, default: 100}, bands: {type: Array as PropType<readonly BaftBulletBand[]>, default: () => []},
    description: String, locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const m = bulletModel(p);
    const value = (label: string, text?: string, status?: string | null) => h('div', [h('dt', label),
      h('dd', [h('bdi', text), status ? h('span', ' · ' + status) : null])]);
    return h('figure', {class: 'bf-bullet', lang: p.locale, dir: p.dir}, [
      h('figcaption', [h('strong', p.label), p.description ? h('span', p.description) : null]),
      m.error ? h('p', {class: 'bf-comparison-empty'}, m.error) : [
        h('div', {class: 'bf-bullet__track', 'aria-hidden': 'true'}, [
          ...m.ranges!.map((range, i) => h('i', {key: i, class: 'bf-bullet__band', 'data-tone': range.tone,
            style: {insetInlineStart: `${range.offset}%`, inlineSize: `${range.width}%`}})),
          h('i', {class: 'bf-bullet__actual', style: {inlineSize: `${m.actualPosition}%`}}),
          h('i', {class: 'bf-bullet__target', style: {insetInlineStart: `${m.targetPosition}%`}}),
        ]),
        h('dl', {class: 'bf-bullet__values'}, [value(m.text.actual, m.actual, m.actualStatus),
          value(m.text.target, m.target, m.targetStatus), value(m.text.scale, `${m.min} – ${m.max}`)]),
        m.ranges!.length ? h('ul', {class: 'bf-bullet__legend', 'aria-label': m.text.bands, role: 'list'}, m.ranges!.map((range, i) =>
          h('li', {key: i}, [h('i', {'data-tone': range.tone, 'aria-hidden': 'true'}), h('span', [h('bdi', range.label), ' ', h('bdi', `${range.from} – ${range.to}`)])]))) : null,
      ],
    ]);
  };},
});
