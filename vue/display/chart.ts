import {computed, defineComponent, h, shallowRef, watch, type PropType} from 'vue';
import {buildChart, chartBarMin, chartPlotMin, chartPosition, chartPointLabel, defaultChartLocale, defaultChartType, type BaftChartPoint, type BaftChartSeries, type BaftChartType} from '../../shared/chart';
import {observeScrollOverflow} from '../../shared/scroll';

import {chartInteraction, handleChartInput, type ChartInteraction, type ChartInput} from '../../shared/chart/interaction';

export type {BaftChartOptions, BaftChartPoint, BaftChartSeries, BaftChartType} from '../../shared/chart';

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
    showTooltip: Boolean,
    interactive: Boolean,
    animated: Boolean,
  },
  emits: {pointClick: (_point: BaftChartPoint) => true},
  setup(props, {emit}) {
    const state = shallowRef<ChartInteraction>();
    const scroll = shallowRef<HTMLElement | null>(null), scrollable = shallowRef(false);
    const tableScroll = shallowRef<HTMLElement | null>(null), tableScrollable = shallowRef(false);
    watch(scroll, (element, _, onCleanup) => {
      if (element) onCleanup(observeScrollOverflow(element, value => { scrollable.value = value; }));
      else scrollable.value = false;
    }, {flush: 'post'});
    watch(tableScroll, (element, _, onCleanup) => {
      if (element) onCleanup(observeScrollOverflow(element, value => { tableScrollable.value = value; }));
      else tableScrollable.value = false;
    }, {flush: 'post'});
    watch(() => props.interactive, () => { state.value = undefined; }, {flush: 'sync'});
    const handle = (input: ChartInput) => (event: Event) => {
      const next = handleChartInput(model.value, state.value, !!props.interactive, !!props.showTooltip, input, event);
      if (!next) return;
      state.value = next.state;
      if (next.point) emit('pointClick', next.point);
    };
    const model = computed(() => buildChart(props));
    return () => {
      const {radial, horizontal, ticks, categoryTicks, zero, marks, legend, columns, rows, text, empty, type, viewBox} = model.value;
      const {interactive, showTooltip} = props;
      const enabled = showTooltip || interactive;
      const {active, selected, tabStop, tooltip} = chartInteraction(model.value, state.value, !!interactive, !!showTooltip);
      const lineStyle = (p: number) => horizontal ? {insetInlineStart: chartPosition(p)} : {insetBlockEnd: chartPosition(p)};
      return h('figure', {class: 'bf-chart', 'data-type': type, 'data-animated': props.animated || undefined, lang: props.locale, dir: props.dir}, [
        h('figcaption', {class: 'bf-chart-caption'}, [h('strong', props.label), props.description ? h('span', props.description) : null]),
        empty !== null ? h('p', {class: 'bf-chart-empty'}, empty) : [
          scrollable.value ? h('p', {class: 'bf-chart-scroll-hint'}, text.scroll) : null,
          h('div', {ref: scroll, class: 'bf-chart-scroll', tabindex: scrollable.value ? 0 : undefined,
            role: scrollable.value ? 'region' : undefined, 'aria-label': scrollable.value ? text.plot : undefined}, [
          h('div', {class: 'bf-chart-layout', 'aria-hidden': interactive ? undefined : 'true',
          style: {'--bf-chart-min-width': chartPlotMin(model.value), '--bf-chart-min-height': horizontal ? chartBarMin(categoryTicks.length, type === 'stacked-bar' ? 1 : columns.length) : undefined}}, [
          !radial ? h('div', {class: 'bf-chart-axis-y', 'aria-hidden': 'true'}, (horizontal ? categoryTicks : ticks).map(({text, position}) =>
            h('span', {title: text, style: {insetBlockStart: chartPosition(horizontal ? position : 100 - position)}}, text))) : null,
          h('div', {class: 'bf-chart-plot'}, [
            ...ticks.map(({position}) => h('i', {class: 'bf-chart-gridline', style: lineStyle(position)})),
            !radial ? h('i', {class: 'bf-chart-baseline', style: lineStyle(zero)}) : null,
            h('svg', {key: type, viewBox, preserveAspectRatio: radial ? 'xMidYMid meet' : 'none', focusable: interactive ? undefined : 'false', role: interactive ? 'group' : undefined,
              'aria-hidden': interactive ? undefined : 'true', 'aria-label': interactive ? props.label : undefined,
              onPointerover: enabled ? handle('over') : undefined, onPointerout: enabled ? handle('out') : undefined,
              onFocusin: interactive ? handle('focus') : undefined, onFocusout: interactive ? handle('blur') : undefined,
              onClick: interactive ? handle('click') : undefined, onKeydown: interactive ? handle('key') : undefined,
            }, marks.flatMap(({kind, color, path, datum}, i) => {
              const hit = enabled && datum && (datum.hitPath ?? (kind === 'dot' ? path : undefined));
              const target = enabled && datum ? {
                'data-chart-point': datum.key, role: interactive ? 'button' : undefined,
                tabindex: interactive ? (tabStop === datum.key ? 0 : -1) : undefined, 'aria-hidden': interactive ? undefined : 'true',
                'aria-label': interactive ? chartPointLabel(datum.point) : undefined,
                'aria-pressed': interactive ? selected === datum.key : undefined,
              } : {'aria-hidden': 'true'};
              const title = !showTooltip && datum ? [h('title', chartPointLabel(datum.point))] : undefined;
              return [h('path', {key: datum?.key ?? i, d: path, 'data-mark': kind, 'data-color': color,
                'data-active': datum && active === datum.key || undefined, 'data-selected': datum && selected === datum.key || undefined,
                ...(hit ? {'aria-hidden': 'true', 'data-has-hit': true} : target)}, hit ? undefined : title),
                ...(hit ? [h('path', {key: `hit-${datum!.key}`, class: 'bf-chart-hit', d: hit, ...target}, title)] : [])];
            })),
            tooltip ? h('div', {class: 'bf-chart-tooltip', 'aria-hidden': 'true', 'data-below': tooltip.y < 30 || undefined,
              style: {'--bf-chart-tooltip-x': chartPosition(tooltip.x), '--bf-chart-tooltip-y': chartPosition(tooltip.y)}}, [
              h('strong', [h('bdi', tooltip.point.category)]),
              h('span', [h('bdi', tooltip.point.series), h('bdi', tooltip.point.formattedValue + (tooltip.point.share ? ` · ${tooltip.point.share}` : ''))]),
            ]) : null,
          ]),
          !radial ? h('div', {class: 'bf-chart-axis-x', 'aria-hidden': 'true', style: {'--bf-chart-category-count': categoryTicks.length}}, (horizontal ? ticks : categoryTicks).map(({text, position}) => h('span', {
            title: text, style: horizontal ? {insetInlineStart: chartPosition(position)} : undefined,
          }, text))) : null,
        ])])],
        empty !== null ? null : h('ul', {class: 'bf-chart-legend', role: 'list'}, legend.map(({label, color, detail, dashed}) => h('li', [
          h('i', {'aria-hidden': 'true', 'data-color': color, 'data-dashed': dashed || undefined}), h('bdi', label),
          detail ? h('bdi', {class: 'bf-chart-share'}, detail) : null,
        ]))),
        columns.length && rows.length ? h('details', {class: 'bf-chart-data'}, [
          h('summary', text.table),
          tableScrollable.value ? h('p', {class: 'bf-chart-scroll-hint'}, text.tableScroll) : null,
          h('div', {ref: tableScroll, class: 'bf-chart-table-wrap', tabindex: tableScrollable.value ? 0 : undefined,
            role: tableScrollable.value ? 'region' : undefined, 'aria-label': tableScrollable.value ? `${props.label} · ${text.table}` : undefined}, [h('table', [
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
