import {defineComponent, h, type PropType} from 'vue';
import {paretoModel, type BaftParetoItem} from '../shared/pareto-chart';
export type {BaftParetoItem} from '../shared/pareto-chart';

export const BaftParetoChart = defineComponent({name: 'BaftParetoChart',
  props: {label: {type: String, required: true}, items: {type: Array as PropType<readonly BaftParetoItem[]>, required: true},
    locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const m = paretoModel(p.items, p.locale);
    return h('figure', {class: 'bf-pareto', lang: p.locale, dir: p.dir}, [h('figcaption', [h('strong', p.label)]),
      m.error ? h('p', {class: 'bf-chart-empty'}, m.error) : [
        h('p', {class: 'bf-pareto__total'}, [m.text.total + ' ', h('bdi', m.total)]),
        h('div', {class: 'bf-pareto__legend'}, [h('span', [h('i', {class: 'bf-pareto__key-bar'}), m.text.bars + ' ', h('bdi', m.zero + '–' + m.max)]),
          h('span', [h('i', {class: 'bf-pareto__key-line'}), m.text.line + ' ', h('bdi', m.none + '–' + m.full)])]),
        h('div', {class: 'bf-pareto__plot'}, [
          h('div', {class: 'bf-pareto__scale', 'aria-hidden': 'true'}, [h('bdi', m.max), h('bdi', m.zero)]),
          h('div', {class: 'bf-pareto__scroll', role: 'region', 'aria-label': p.label, tabindex: 0}, [
            h('div', {class: 'bf-pareto__canvas', style: {'--bf-pareto-count': m.rows!.length}}, [
              h('svg', {viewBox: '0 0 ' + m.width + ' 120', preserveAspectRatio: 'none', 'aria-hidden': 'true', focusable: 'false'}, [
                h('path', {class: 'bf-pareto__grid', d: 'M0 10H' + m.width + ' M0 60H' + m.width + ' M0 110H' + m.width}),
                ...m.rows!.map((row, i) => h('rect', {key: i, class: 'bf-pareto__bar', x: 8 + i * 40, y: 110 - row.height * 100, width: 24, height: row.height * 100})),
                h('path', {class: 'bf-pareto__halo', d: m.line}), h('path', {class: 'bf-pareto__line', d: m.line}), h('path', {class: 'bf-pareto__dots', d: m.dots})]),
              h('div', {class: 'bf-pareto__labels', 'aria-hidden': 'true', style: {gridTemplateColumns: 'repeat(' + m.rows!.length + ', minmax(0, 1fr))'}},
                m.rows!.map((row, i) => h('span', {key: i}, [h('bdi', row.label), h('bdi', row.value)]))),
            ]),
          ]),
          h('div', {class: 'bf-pareto__scale', 'aria-hidden': 'true'}, [h('bdi', m.full), h('bdi', m.none)]),
        ]),
        m.rows!.length > 1 ? h('p', {class: 'bf-pareto__hint'}, m.text.scroll) : null,
        h('details', {class: 'bf-pareto__data'}, [h('summary', m.text.details), h('div', {class: 'bf-pareto__table'}, [h('table', [
          h('thead', [h('tr', [m.text.category, m.text.value, m.text.share].map(t => h('th', {scope: 'col'}, t)))]),
          h('tbody', m.rows!.map((row, i) => h('tr', {key: i}, [h('th', {scope: 'row'}, [h('bdi', row.label)]),
            h('td', [h('bdi', row.value)]), h('td', [h('bdi', row.share)])]))),
        ])])]),
      ],
    ]);
  };},
});
