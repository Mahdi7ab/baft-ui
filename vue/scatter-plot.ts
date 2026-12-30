import {defineComponent, h, type PropType} from 'vue';
import {scatterGridPath, scatterPlotModel, type BaftScatterPoint} from '../shared/scatter-plot';
export type {BaftScatterPoint} from '../shared/scatter-plot';

export const BaftScatterPlot = defineComponent({name: 'BaftScatterPlot',
  props: {label: {type: String, required: true}, xLabel: {type: String, required: true}, yLabel: {type: String, required: true},
    points: {type: Array as PropType<readonly BaftScatterPoint[]>, required: true}, locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const m = scatterPlotModel(p.points, p.locale);
    return h('figure', {class: 'bf-scatter', lang: p.locale, dir: p.dir}, [h('figcaption', [h('strong', p.label)]),
      m.error ? h('p', {class: 'bf-comparison-empty'}, m.error) : [
        h('div', {class: 'bf-scatter__visual', 'aria-hidden': 'true'}, [h('div', {class: 'bf-scatter__axis-title'}, p.yLabel),
          h('div', {class: 'bf-scatter__plot-row'}, [h('div', {class: 'bf-scatter__y-axis', 'data-constant': m.yConstant || undefined}, [h('bdi', m.yMax), m.yConstant ? null : h('bdi', m.yMin)]),
            h('svg', {class: 'bf-scatter__plot', viewBox: '0 0 100 60', focusable: 'false'}, [h('path', {d: scatterGridPath}),
              ...m.points!.map((point, i) => h('circle', {key: i, cx: point.cx, cy: point.cy, r: 2}))]),
            h('div', {class: 'bf-scatter__x-axis', 'data-constant': m.xConstant || undefined}, [h('bdi', m.xMin), m.xConstant ? null : h('bdi', m.xMax)])]),
          h('div', {class: 'bf-scatter__axis-title'}, p.xLabel)]),
        h('details', {class: 'bf-scatter__data'}, [h('summary', m.text.details), h('div', {class: 'bf-scatter__table-wrap'}, [h('table', [
          h('thead', [h('tr', [m.text.point, p.xLabel, p.yLabel].map(t => h('th', {scope: 'col'}, t)))]),
          h('tbody', m.points!.map((point, i) => h('tr', {key: i}, [h('th', {scope: 'row'}, [h('bdi', point.label)]),
            h('td', [h('bdi', point.x)]), h('td', [h('bdi', point.y)])]))),
        ])])]),
      ],
    ]);
  };},
});
