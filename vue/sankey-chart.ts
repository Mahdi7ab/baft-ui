import {defineComponent, h, type PropType} from 'vue';
import {sankeyModel, type BaftFlowNode, type BaftFlowLink} from '../shared/sankey-chart';
export type {BaftFlowNode, BaftFlowLink} from '../shared/sankey-chart';

export const BaftSankeyChart = defineComponent({name: 'BaftSankeyChart',
  props: {label: {type: String, required: true}, sources: {type: Array as PropType<readonly BaftFlowNode[]>, required: true},
    targets: {type: Array as PropType<readonly BaftFlowNode[]>, required: true},
    links: {type: Array as PropType<readonly BaftFlowLink[]>, required: true},
    locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const m = sankeyModel(p.sources, p.targets, p.links, p.locale);
    return h('figure', {class: 'bf-flow', lang: p.locale, dir: p.dir}, [
      h('figcaption', [h('strong', p.label)]),
      m.error !== null ? h('p', {class: 'bf-chart-empty'}, m.error) : [
        h('p', {class: 'bf-flow__total'}, [m.text.total + ' ', h('bdi', m.total)]),
        h('div', {class: 'bf-flow__scroll', role: 'region', 'aria-label': p.label, tabindex: 0}, [
          h('div', {class: 'bf-flow__diagram', style: {blockSize: m.height / 16 + 'rem'}}, [
            h('div', {class: 'bf-flow__labels'}, m.left.map(n => h('div', {key: n.id, class: 'bf-flow__label', title: n.label,
              style: {insetBlockStart: n.top + '%', blockSize: n.band + '%'}}, [h('span', [h('bdi', n.label)])]))),
            h('svg', {class: 'bf-flow__plot', viewBox: '0 0 100 ' + m.height, preserveAspectRatio: 'none', 'aria-hidden': 'true', focusable: 'false'}, [
              ...m.ribbons.map((r, i) => h('path', {key: 'r' + i, class: 'bf-flow__ribbon', 'data-series': r.sourceIndex % 6, d: r.path})),
              ...m.left.map(n => h('rect', {key: 'l' + n.id, class: 'bf-flow__node', 'data-series': n.index % 6, x: 0, y: n.start, width: 1.5, height: n.size})),
              ...m.right.map(n => h('rect', {key: 't' + n.id, class: 'bf-flow__target', x: 98.5, y: n.start, width: 1.5, height: n.size})),
            ]),
            h('div', {class: 'bf-flow__labels'}, m.right.map(n => h('div', {key: n.id, class: 'bf-flow__label', title: n.label,
              style: {insetBlockStart: n.top + '%', blockSize: n.band + '%'}}, [h('span', [h('bdi', n.label)])]))),
          ]),
        ]),
        h('p', {class: 'bf-flow__hint'}, m.text.scroll),
        h('details', [h('summary', m.text.details), h('div', {class: 'bf-flow__table', role: 'region', 'aria-label': m.text.details, tabindex: 0}, [
          h('table', [h('thead', [h('tr', [m.text.source, m.text.target, m.text.value].map(t => h('th', {scope: 'col'}, t)))]),
            h('tbody', m.rows.map((r, i) => h('tr', {key: i}, [h('th', {scope: 'row'}, [h('bdi', r.source)]),
              h('td', [h('bdi', r.target)]), h('td', [h('bdi', r.value)])])))]),
        ])]),
      ],
    ]);
  };},
});
