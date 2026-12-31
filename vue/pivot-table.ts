import {defineComponent, h, shallowRef, watch, type PropType} from 'vue';
import {pivotTableModel, type BaftPivotAggregation, type BaftPivotRecord} from '../shared/pivot-table';
import {observeScrollOverflow} from '../shared/scroll';
export type {BaftPivotAggregation, BaftPivotRecord} from '../shared/pivot-table';

export const BaftPivotTable = defineComponent({name: 'BaftPivotTable',
  props: {label: {type: String, required: true}, records: {type: Array as PropType<readonly BaftPivotRecord[]>, required: true},
    aggregation: {type: String as PropType<BaftPivotAggregation>, default: 'sum'}, showTotals: {type: Boolean, default: true},
    locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {
    const scroll = shallowRef<HTMLElement | null>(null), scrollable = shallowRef(false);
    watch(scroll, (element, _, cleanup) => {
      if (element) cleanup(observeScrollOverflow(element, value => {scrollable.value = value;}));
      else scrollable.value = false;
    }, {flush: 'post'});
    return () => {
      const m = pivotTableModel(p.records, p.aggregation, p.locale);
      const cell = (value: string | null) => value === null ? [h('span', {'aria-hidden': 'true'}, '—'),
        h('span', {class: 'bf-visually-hidden'}, m.text.missing)] : h('bdi', value);
      return h('figure', {class: 'bf-pivot', lang: p.locale, dir: p.dir}, [
        h('figcaption', [h('strong', p.label), m.error === null ? h('span', m.aggregationLabel) : null]),
        m.error !== null ? h('p', {role: 'status'}, m.error) : !m.rows.length ? h('p', m.text.empty) : [
          scrollable.value ? h('p', {class: 'bf-pivot__hint'}, m.text.scroll) : null,
          h('div', {ref: scroll, class: 'bf-pivot__scroll', tabindex: scrollable.value ? 0 : undefined,
            role: scrollable.value ? 'region' : undefined, 'aria-label': scrollable.value ? m.text.region : undefined}, [
            h('table', [h('caption', {class: 'bf-visually-hidden'}, p.label),
              h('thead', [h('tr', [h('th', {scope: 'col'}, m.text.row), ...m.columns.map(column => h('th', {scope: 'col', key: column}, [h('bdi', column)])),
                p.showTotals ? h('th', {scope: 'col'}, m.text.total) : null])]),
              h('tbody', m.rows.map(row => h('tr', {key: row.label}, [h('th', {scope: 'row'}, [h('bdi', row.label)]),
                ...row.cells.map((value, index) => h('td', {key: m.columns[index]}, cell(value))),
                p.showTotals ? h('td', {class: 'bf-pivot__total'}, cell(row.total)) : null]))),
              p.showTotals ? h('tfoot', [h('tr', [h('th', {scope: 'row'}, m.text.total),
                ...m.columnTotals.map((value, index) => h('td', {key: m.columns[index]}, cell(value))), h('td', cell(m.grandTotal))])]) : null,
            ]),
          ]),
        ],
      ]);
    };
  },
});
