import {defineComponent, h, shallowRef, watch, type PropType} from 'vue';
import {bumpChartModel, type BaftRankSeries} from '../shared/bump-chart';
import {observeScrollOverflow} from '../shared/scroll';
export type {BaftRankSeries} from '../shared/bump-chart';

export const BaftBumpChart = defineComponent({name: 'BaftBumpChart',
  props: {label: {type: String, required: true}, periods: {type: Array as PropType<readonly string[]>, required: true},
    series: {type: Array as PropType<readonly BaftRankSeries[]>, required: true}, locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {
    const scroll = shallowRef<HTMLElement | null>(null), overflow = shallowRef(false);
    watch(scroll, (element, _, cleanup) => {
      if (element) cleanup(observeScrollOverflow(element, value => {overflow.value = value;})); else overflow.value = false;
    }, {flush: 'post'});
    return () => {
      const m = bumpChartModel(p.periods, p.series, p.locale, p.dir);
      return h('figure', {class: 'bf-bump', lang: p.locale, dir: m.direction}, [
        h('figcaption', [h('strong', p.label)]), m.error !== null ? h('p', {role: 'status'}, m.error) : [
          h('p', {class: 'bf-bump__hint'}, m.text.rankHint),
          h('ul', {class: 'bf-bump__legend'}, m.rows.map(row => h('li', {key: row.index, 'data-series': row.index}, [
            h('i', {'aria-hidden': 'true'}), h('bdi', row.label)]))),
          overflow.value ? h('p', {class: 'bf-bump__hint'}, m.text.scroll) : null,
          h('div', {ref: scroll, class: 'bf-bump__scroll', tabindex: overflow.value ? 0 : undefined,
            role: overflow.value ? 'region' : undefined, 'aria-label': overflow.value ? m.text.region : undefined}, [
            h('div', {class: 'bf-bump__canvas', style: {minInlineSize: m.minWidth}, 'aria-hidden': 'true'}, [
              h('div', {class: 'bf-bump__plot'}, [h('div', {class: 'bf-bump__axis'}, [h('div', {class: 'bf-bump__axis-track'},
                m.ticks.map(tick => h('span', {key: tick.label, style: {top: tick.position + '%'}}, tick.label)))]),
                h('div', {class: 'bf-bump__graph'}, [h('div', {class: 'bf-bump__track'}, [
                  h('svg', {viewBox: '0 0 100 100', preserveAspectRatio: 'none', focusable: 'false'}, [
                    ...m.ticks.map(tick => h('line', {key: tick.label, class: 'bf-bump__grid', x1: 0, x2: 100, y1: tick.position, y2: tick.position})),
                    ...m.rows.map(row => h('path', {key: row.index, class: 'bf-bump__line', 'data-series': row.index, d: row.path})),
                  ]), ...m.rows.flatMap(row => row.points.map((point, i) => point ? h('i', {key: row.index + '-' + i,
                    class: 'bf-bump__point', 'data-series': row.index, style: {left: point.x + '%', top: point.y + '%'}}) : null)),
                ])]), h('div', {class: 'bf-bump__periods', style: {gridTemplateColumns: `repeat(${m.periods.length}, minmax(0, 1fr))`}},
                  m.periods.map(period => h('bdi', {key: period}, period))),
              ]),
            ]),
          ]),
          h('details', {class: 'bf-bump__data'}, [h('summary', m.text.details),
            h('div', {class: 'bf-bump__data-scroll', tabindex: 0, role: 'region', 'aria-label': m.text.details}, [
              h('table', [h('caption', {class: 'bf-visually-hidden'}, p.label), h('thead', [h('tr', [h('th', {scope: 'col'}, m.text.series),
                ...m.periods.map(period => h('th', {scope: 'col', key: period}, [h('bdi', period)]))])]),
                h('tbody', m.rows.map(row => h('tr', {key: row.index}, [h('th', {scope: 'row'}, [h('bdi', row.label)]),
                  ...row.points.map((point, i) => h('td', {key: i}, [h('bdi', point?.label ?? m.text.missing)]))]))),
              ]),
            ]),
          ]),
        ],
      ]);
    };
  },
});
