import {defineComponent, h, type PropType} from 'vue';
import {dumbbellModel, type BaftDumbbellPoint} from '../shared/dumbbell-chart';
export type {BaftDumbbellPoint} from '../shared/dumbbell-chart';

export const BaftDumbbellChart = defineComponent({name: 'BaftDumbbellChart',
  props: {label: {type: String, required: true}, fromLabel: {type: String, required: true}, toLabel: {type: String, required: true},
    points: {type: Array as PropType<readonly BaftDumbbellPoint[]>, required: true}, locale: {type: String, default: 'fa'},
    dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const m = dumbbellModel(p.points, p.locale);
    return h('figure', {class: 'bf-dumbbell', lang: p.locale, dir: p.dir ?? (p.locale.toLowerCase().startsWith('fa') ? 'rtl' : 'ltr')}, [
      h('figcaption', p.label), m.error !== null ? h('p', {class: 'bf-dumbbell__empty'}, m.error) : [
        h('div', {class: 'bf-dumbbell__legend', 'aria-hidden': 'true'}, [p.fromLabel, p.toLabel].map((label, i) =>
          h('span', [h('i', {class: 'bf-dumbbell__key', 'data-end': i ? 'to' : 'from'}), h('bdi', label)]))),
        h('ul', {class: 'bf-dumbbell__rows', role: 'list'}, m.rows.map(row => h('li', {key: row.label}, [
          h('strong', {class: 'bf-dumbbell__label'}, [h('bdi', row.label)]),
          h('span', {class: 'bf-dumbbell__track', 'aria-hidden': 'true'}, [h('span', {class: 'bf-dumbbell__axis'}, [
            row.start !== null ? h('i', {class: 'bf-dumbbell__link', style: {insetInlineStart: row.start + '%', inlineSize: row.width + '%'}}) : null,
            row.a !== null ? h('i', {class: 'bf-dumbbell__point', 'data-end': 'from', style: {insetInlineStart: row.a + '%'}}) : null,
            row.b !== null ? h('i', {class: 'bf-dumbbell__point', 'data-end': 'to', style: {insetInlineStart: row.b + '%'}}) : null,
          ])]),
          h('dl', {class: 'bf-dumbbell__values'}, [[p.fromLabel, row.from], [p.toLabel, row.to]].map(([label, value]) =>
            h('div', [h('dt', [h('bdi', label)]), h('dd', [h('bdi', value)])]))),
        ]))),
        h('p', {class: 'bf-dumbbell__scale'}, [m.text.scale + ' ', h('bdi', m.min + ' – ' + m.max)]),
      ],
    ]);
  };},
});
