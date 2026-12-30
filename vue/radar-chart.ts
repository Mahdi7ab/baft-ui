import {defineComponent, h, type PropType} from 'vue';
import {radarModel, type BaftRadarSeries} from '../shared/radar-chart';
export type {BaftRadarSeries} from '../shared/radar-chart';

export const BaftRadarChart = defineComponent({name: 'BaftRadarChart',
  props: {label: {type: String, required: true}, axes: {type: Array as PropType<readonly string[]>, required: true},
    series: {type: Array as PropType<readonly BaftRadarSeries[]>, required: true}, max: {type: Number, default: 100},
    locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const m = radarModel(p.axes, p.series, p.max, p.locale);
    return h('figure', {class: 'bf-radar', lang: p.locale, dir: p.dir}, [
      h('figcaption', [h('strong', p.label)]),
      m.error !== null ? h('p', {class: 'bf-chart-empty'}, m.error) : [
        h('p', {class: 'bf-radar__scale'}, [m.text.scale + ' ', h('bdi', m.zero + '–' + m.scale)]),
        h('svg', {class: 'bf-radar__plot', viewBox: '0 0 240 240', 'aria-hidden': 'true', focusable: 'false'}, [
          ...m.rings.map((ring, i) => h('polygon', {key: 'r' + i, class: 'bf-radar__grid', points: ring})),
          ...m.spokes.map((s, i) => h('g', {key: 's' + i}, [
            h('line', {class: 'bf-radar__grid', x1: 120, y1: 120, x2: s.end.x, y2: s.end.y}),
            h('text', {x: s.labelAt.x, y: s.labelAt.y, 'text-anchor': 'middle', 'dominant-baseline': 'central'}, s.index),
          ])),
          ...m.plots.map((plot, i) => h('polygon', {key: 'p' + i, class: 'bf-radar__series', 'data-series': i, points: plot.points})),
        ]),
        h('ul', {class: 'bf-radar__legend'}, m.plots.map((plot, i) => h('li', {key: i, 'data-series': i}, [
          h('i', {'aria-hidden': 'true'}), h('bdi', plot.label),
        ]))),
        h('div', {class: 'bf-radar__axes'}, [h('strong', m.text.axes), h('ol', m.spokes.map((s, i) =>
          h('li', {key: i}, [h('bdi', s.index), h('span', s.label)])))]),
        h('details', [h('summary', m.text.details), h('div', {class: 'bf-radar__table', role: 'region', 'aria-label': m.text.details, tabindex: 0}, [
          h('table', [h('thead', [h('tr', [h('th', {scope: 'col'}, m.text.axis), ...m.plots.map((plot, i) =>
            h('th', {key: i, scope: 'col'}, [h('bdi', plot.label)]))])]),
          h('tbody', m.spokes.map((s, i) => h('tr', {key: i}, [h('th', {scope: 'row'}, s.label),
            ...m.plots.map((plot, j) => h('td', {key: j}, [h('bdi', plot.values[i])]))])))]),
        ]), h('p', {class: 'bf-radar__scale'}, m.text.scroll)]),
      ],
    ]);
  };},
});
