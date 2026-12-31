import {defineComponent, h, type PropType} from 'vue';
import {lollipopModel, type BaftLollipopPoint} from '../shared/lollipop-chart';
export type {BaftLollipopPoint} from '../shared/lollipop-chart';

export const BaftLollipopChart = defineComponent({name: 'BaftLollipopChart',
  props: {label: {type: String, required: true}, points: {type: Array as PropType<readonly BaftLollipopPoint[]>, required: true},
    locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const m = lollipopModel(p.points, p.locale);
    return h('figure', {class: 'bf-lollipop', lang: p.locale, dir: p.dir}, [
      h('figcaption', p.label),
      m.error ? h('p', {class: 'bf-lollipop__message'}, m.error) : [
        h('ul', {class: 'bf-lollipop__rows', role: 'list'}, m.rows!.map((row, i) => h('li', {class: 'bf-lollipop__row', key: i}, [
          h('span', {class: 'bf-lollipop__label'}, [h('bdi', row.label)]),
          h('span', {class: 'bf-lollipop__track', 'aria-hidden': 'true'}, [
            h('i', {class: 'bf-lollipop__zero', style: {insetInlineStart: `${m.zero}%`}}),
            h('i', {class: 'bf-lollipop__stem', style: {insetInlineStart: `${row.start}%`, inlineSize: `${row.width}%`}}),
            h('i', {class: 'bf-lollipop__dot', style: {insetInlineStart: `${row.end}%`}}),
          ]),
          h('strong', {class: 'bf-lollipop__value'}, [h('bdi', row.value)]),
        ]))),
        h('p', {class: 'bf-lollipop__scale'}, [m.text.scale, ' ', h('bdi', `${m.min} – ${m.max}`), ' · ' + m.text.zero + ' ', h('bdi', m.zeroLabel)]),
      ],
    ]);
  };},
});
