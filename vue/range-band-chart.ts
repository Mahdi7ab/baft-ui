import {defineComponent, h, type PropType} from 'vue';
import {rangeBandModel, type BaftRangeBandPoint} from '../shared/range-band-chart';
export type {BaftRangeBandPoint} from '../shared/range-band-chart';

export const BaftRangeBandChart = defineComponent({name: 'BaftRangeBandChart',
  props: {label: {type: String, required: true}, points: {type: Array as PropType<readonly BaftRangeBandPoint[]>, required: true},
    locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const dir = p.dir ?? (p.locale.toLowerCase().startsWith('fa') ? 'rtl' : 'ltr');
    const m = rangeBandModel(p.points, p.locale, dir === 'rtl');
    return h('figure', {class: 'bf-range-band', lang: p.locale, dir}, [
      h('figcaption', p.label), m.error !== null ? h('p', {class: 'bf-range-band__empty'}, m.error) : [
        h('div', {class: 'bf-range-band__legend'}, [h('span', [h('i', {'data-key': 'range', 'aria-hidden': 'true'}), m.text.range]),
          m.hasValue ? h('span', [h('i', {'data-key': 'value', 'aria-hidden': 'true'}), m.text.value]) : null]),
        h('div', {class: 'bf-range-band__plot', 'aria-hidden': 'true'}, [
          h('svg', {viewBox: '0 0 100 100', preserveAspectRatio: 'none'}, [
            ...[8, 29, 50, 71, 92].map(y => h('line', {class: 'bf-range-band__grid', x1: 5, x2: 95, y1: y, y2: y})),
            ...m.bands.map(b => h('g', [h('path', {class: 'bf-range-band__area', d: b.area}),
              h('path', {class: 'bf-range-band__edge', d: b.lower}), h('path', {class: 'bf-range-band__edge', d: b.upper})])),
            ...m.rows.filter(r => r.lowY !== null).map(r => h('g', {class: 'bf-range-band__interval'}, [
              h('line', {x1: r.x, x2: r.x, y1: r.lowY!, y2: r.highY!}),
              h('line', {x1: r.x - 1.2, x2: r.x + 1.2, y1: r.lowY!, y2: r.lowY!}),
              r.lowY !== r.highY ? h('line', {x1: r.x - 1.2, x2: r.x + 1.2, y1: r.highY!, y2: r.highY!}) : null,
            ])),
            ...m.values.map(d => h('path', {class: 'bf-range-band__line', d})),
          ]),
          ...m.rows.filter(r => r.valueY !== null).map(r => h('i', {key: r.label, class: 'bf-range-band__point',
            style: {left: r.x + '%', top: r.valueY + '%'}})),
        ]),
        h('p', {class: 'bf-range-band__scale'}, [m.text.scale + ' ', h('bdi', m.min + ' – ' + m.max)]),
        h('div', {class: 'bf-range-band__ends', 'aria-hidden': 'true'}, [h('bdi', m.rows[0].label),
          m.rows.length > 1 ? h('bdi', m.rows[m.rows.length - 1].label) : null]),
        h('details', {class: 'bf-range-band__data'}, [h('summary', m.text.data), h('table', [h('caption', {class: 'bf-range-band__caption'}, p.label),
          h('thead', [h('tr', [m.text.category, m.text.low, m.text.high, ...(m.hasValue ? [m.text.value] : [])].map(t => h('th', {scope: 'col'}, t)))]),
          h('tbody', m.rows.map(r => h('tr', {key: r.label}, [h('th', {scope: 'row'}, [h('bdi', r.label)]),
            h('td', [h('bdi', r.low)]), h('td', [h('bdi', r.high)]), m.hasValue ? h('td', [h('bdi', r.value)]) : null]))),
        ])]),
      ],
    ]);
  };},
});
