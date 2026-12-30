import {defineComponent, h, type PropType} from 'vue';
import {calendarHeatmapModel, type BaftCalendarHeatmapValue, type BaftWeekStart} from '../shared/calendar-heatmap';
export type {BaftCalendarHeatmapValue, BaftWeekStart} from '../shared/calendar-heatmap';

export const BaftCalendarHeatmap = defineComponent({name: 'BaftCalendarHeatmap',
  props: {label: {type: String, required: true}, year: {type: Number, required: true},
    values: {type: Array as PropType<readonly BaftCalendarHeatmapValue[]>, required: true},
    weekStartsOn: Number as PropType<BaftWeekStart>, locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const m = calendarHeatmapModel(p.year, p.values, p.locale, p.weekStartsOn);
    return h('figure', {class: 'bf-calendar-heatmap', lang: p.locale, dir: p.dir}, [h('figcaption', [h('strong', p.label),
      m.error === null ? h('span', [m.text.year + ' ', h('bdi', m.yearLabel)]) : null]),
      m.error !== null ? h('p', {class: 'bf-chart-empty'}, m.error) : [
        h('div', {class: 'bf-calendar-heatmap__scroll', role: 'region', 'aria-label': p.label, tabindex: 0}, [
          h('div', {class: 'bf-calendar-heatmap__grid', 'aria-hidden': 'true'}, [
            h('div', {class: 'bf-calendar-heatmap__week'}, [h('span', {class: 'bf-calendar-heatmap__month'}),
              ...m.weekdays.map((day, i) => h('span', {key: i, class: 'bf-calendar-heatmap__weekday'}, day))]),
            ...m.weeks.map((week, i) => h('div', {key: i, class: 'bf-calendar-heatmap__week'}, [
              h('span', {class: 'bf-calendar-heatmap__month'}, week.month),
              ...week.dates.map((day, j) => h('span', {key: j, class: 'bf-calendar-heatmap__day', 'data-level': day?.level,
                title: day ? day.dateLabel + ': ' + (day.valueLabel ?? m.text.none) : undefined})),
            ])),
          ]),
        ]),
        h('div', {class: 'bf-calendar-heatmap__legend'}, [h('span', m.text.none), h('i', {'data-level': 'missing'}),
          ...(m.levels.length ? [h('span', m.text.scale), h('span', [m.levels.length > 1 ? m.text.low + ' ' : '', h('bdi', m.zero)]),
            ...m.levels.map(level => h('i', {key: level, 'data-level': level})),
            m.levels.length > 1 ? h('span', [m.text.high + ' ', h('bdi', m.max)]) : null] : [])]),
        h('p', {class: 'bf-calendar-heatmap__hint'}, m.text.scroll),
        h('details', {class: 'bf-calendar-heatmap__data'}, [h('summary', m.text.details), m.rows.length ?
          h('div', {class: 'bf-calendar-heatmap__table'}, [h('table', [
            h('thead', [h('tr', [m.text.date, m.text.value].map(t => h('th', {scope: 'col'}, t)))]),
            h('tbody', m.rows.map(row => h('tr', {key: row.iso}, [h('th', {scope: 'row'}, [h('time', {datetime: row.iso}, row.dateLabel)]),
              h('td', [h('bdi', row.value)])]))),
          ])]) : h('p', m.text.none)]),
      ],
    ]);
  };},
});
