import {defineComponent, h, type PropType} from 'vue';
import {slopeChartModel, type BaftSlopeSeries} from '../shared/slope-chart';
export type {BaftSlopeSeries} from '../shared/slope-chart';

export const BaftSlopeChart = defineComponent({name: 'BaftSlopeChart',
  props: {label: {type: String, required: true}, periods: {type: Array as unknown as PropType<readonly [string, string]>, required: true},
    series: {type: Array as PropType<readonly BaftSlopeSeries[]>, required: true},
    locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const m = slopeChartModel(p.periods, p.series, p.locale, p.dir);
    return h('figure', {class: 'bf-slope', lang: p.locale, dir: m.direction}, [
      h('figcaption', p.label), m.error !== null ? h('p', {class: 'bf-slope__message'}, m.error) : [
        h('div', {class: 'bf-slope__periods', 'aria-hidden': 'true'}, m.periods.map(period => h('bdi', {key: period}, period))),
        h('div', {class: 'bf-slope__plot', 'aria-hidden': 'true'}, [
          h('svg', {viewBox: '0 0 100 100', preserveAspectRatio: 'none', focusable: 'false'}, m.rows.map(row =>
            row.path ? h('path', {key: row.index, class: 'bf-slope__line', 'data-series': row.index, d: row.path}) : null)),
          ...m.rows.flatMap(row => [[m.startX, row.startY], [m.endX, row.endY]].map(([x, y], i) => y !== null ?
            h('i', {key: row.index + '-' + i, class: 'bf-slope__point', 'data-series': row.index, style: {left: x + '%', top: y + '%'}}) : null)),
        ]),
        h('p', {class: 'bf-slope__scale'}, [m.text.scale + ' ', h('bdi', `${m.min} – ${m.max}`)]),
        h('table', {class: 'bf-slope__table'}, [
          h('caption', {class: 'bf-visually-hidden'}, p.label),
          h('thead', [h('tr', [h('th', {scope: 'col'}, m.text.series), ...m.periods.map(period => h('th', {key: period, scope: 'col'}, [h('bdi', period)]))])]),
          h('tbody', m.rows.map(row => h('tr', {key: row.index}, [
            h('th', {scope: 'row'}, [h('i', {class: 'bf-slope__key', 'data-series': row.index, 'aria-hidden': 'true'}), h('bdi', row.label)]),
            h('td', [h('bdi', row.start)]), h('td', [h('bdi', row.end)]),
          ]))),
        ]),
      ],
    ]);
  };},
});
