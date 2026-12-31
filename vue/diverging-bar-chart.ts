import {defineComponent, h, type PropType} from 'vue';
import {divergingBarModel, type BaftDivergingBar} from '../shared/diverging-bar-chart';
export type {BaftDivergingBar} from '../shared/diverging-bar-chart';

export const BaftDivergingBarChart = defineComponent({name: 'BaftDivergingBarChart',
  props: {label: {type: String, required: true}, values: {type: Array as PropType<readonly BaftDivergingBar[]>, required: true},
    description: String, locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const m = divergingBarModel(p.values, p.locale);
    return h('figure', {class: 'bf-diverging', lang: p.locale, dir: p.dir}, [
      h('figcaption', [h('strong', p.label), p.description ? h('span', p.description) : null]),
      m.error !== null ? h('p', {role: 'status'}, m.error) : !m.rows.length ? h('p', m.text.empty) : [
        h('ul', {class: 'bf-diverging__rows', role: 'list'}, m.rows.map((row, i) => h('li', {key: i}, [
          h('div', {class: 'bf-diverging__heading'}, [h('bdi', row.label), h('bdi', row.formatted)]),
          h('div', {class: 'bf-diverging__track', 'aria-hidden': 'true'}, [h('i', {'data-tone': row.tone,
            style: {inlineSize: row.width + '%', insetInlineStart: (row.tone === 'negative' ? 50 - row.width : 50) + '%'}})]),
        ]))),
        h('div', {class: 'bf-diverging__scale', role: 'group', 'aria-label': m.text.scale}, [
          m.hasScale ? h('bdi', m.min) : null, h('bdi', m.zero), m.hasScale ? h('bdi', m.max) : null,
        ]),
        h('div', {class: 'bf-diverging__legend'}, [h('span', {'data-tone': 'negative'}, m.text.negative),
          h('span', {'data-tone': 'positive'}, m.text.positive)]),
      ],
    ]);
  };},
});
