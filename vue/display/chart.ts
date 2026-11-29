import {computed, defineComponent, h, type PropType} from 'vue';
import {buildChart, chartBarMin, chartPosition, defaultChartLocale, defaultChartType, type BaftChartSeries, type BaftChartType} from '../../shared/chart';

export type {BaftChartOptions, BaftChartSeries, BaftChartType} from '../../shared/chart';

export const BaftChart = defineComponent({
  name: 'BaftChart',
  props: {
    label: {type: String, required: true},
    description: String,
    categories: {type: Array as PropType<readonly string[]>, required: true},
    series: {type: Array as PropType<readonly BaftChartSeries[]>, required: true},
    type: {type: String as PropType<BaftChartType>, default: defaultChartType},
    locale: {type: String, default: defaultChartLocale},
    dir: String as PropType<'rtl' | 'ltr'>,
    emptyMessage: String,
  },
  setup(props) {
    const model = computed(() => buildChart(props));
    return () => {
      const {radial, horizontal, ticks, categoryTicks, zero, marks, legend, columns, rows, text, empty, type, viewBox} = model.value;
      const lineStyle = (p: number) => horizontal ? {insetInlineStart: chartPosition(p)} : {insetBlockEnd: chartPosition(p)};
      return h('figure', {class: 'bf-chart', 'data-type': type, dir: props.dir}, [
        h('figcaption', {class: 'bf-chart-caption'}, [h('strong', props.label), props.description ? h('span', props.description) : null]),
        empty !== null ? h('p', {class: 'bf-chart-empty'}, empty) : h('div', {class: 'bf-chart-layout', 'aria-hidden': 'true',
          style: horizontal ? {'--bf-chart-min-height': chartBarMin(categoryTicks.length)} : undefined}, [
          !radial ? h('div', {class: 'bf-chart-axis-y'}, (horizontal ? categoryTicks : ticks).map(({text, position}) =>
            h('span', {title: text, style: {insetBlockStart: chartPosition(horizontal ? position : 100 - position)}}, text))) : null,
          h('div', {class: 'bf-chart-plot'}, [
            ...ticks.map(({position}) => h('i', {class: 'bf-chart-gridline', style: lineStyle(position)})),
            !radial ? h('i', {class: 'bf-chart-baseline', style: lineStyle(zero)}) : null,
            h('svg', {viewBox, preserveAspectRatio: radial ? 'xMidYMid meet' : 'none', focusable: 'false'}, marks.map(({kind, color, path, title}) =>
              h('path', {d: path, 'data-mark': kind, 'data-color': color}, title ? [h('title', title)] : []))),
          ]),
          !radial ? h('div', {class: 'bf-chart-axis-x'}, (horizontal ? ticks : categoryTicks).map(({text, position}) => h('span', {
            title: text, style: {insetInlineStart: chartPosition(position), maxInlineSize: horizontal ? undefined : chartPosition(100 / categoryTicks.length)},
          }, text))) : null,
        ]),
        empty !== null ? null : h('ul', {class: 'bf-chart-legend', role: 'list'}, legend.map(({label, color, detail, dashed}) => h('li', [
          h('i', {'aria-hidden': 'true', 'data-color': color, 'data-dashed': dashed || undefined}), h('bdi', label),
          detail ? h('bdi', {class: 'bf-chart-share'}, detail) : null,
        ]))),
        columns.length && rows.length ? h('details', {class: 'bf-chart-data'}, [
          h('summary', text.table),
          h('div', {class: 'bf-chart-table-wrap'}, [h('table', [
            h('caption', props.label),
            h('thead', [h('tr', [h('th', {scope: 'col'}, text.category), ...columns.map(label => h('th', {scope: 'col'}, [h('bdi', label)]))])]),
            h('tbody', rows.map(({label, cells}) => h('tr', [h('th', {scope: 'row'}, [h('bdi', label)]),
              ...cells.map(({text}) => h('td', [h('bdi', text)]))]))),
          ])]),
        ]) : null,
      ]);
    };
  },
});
