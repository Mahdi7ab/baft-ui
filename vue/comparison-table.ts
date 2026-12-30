import {defineComponent, h, type PropType} from 'vue';
import {comparisonTableModel, type BaftComparisonColumn, type BaftComparisonRow} from '../shared/comparison-table';
export type {BaftComparisonColumn, BaftComparisonRow, BaftComparisonValue} from '../shared/comparison-table';

export const BaftComparisonTable = defineComponent({name: 'BaftComparisonTable',
  props: {label: {type: String, required: true}, columns: {type: Array as PropType<readonly BaftComparisonColumn[]>, required: true},
    rows: {type: Array as PropType<readonly BaftComparisonRow[]>, required: true}, locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {return () => {
    const m = comparisonTableModel(p.columns, p.rows, p.locale);
    return h('section', {class: 'bf-comparison-table', lang: p.locale, dir: p.dir}, [
      h('strong', {class: 'bf-comparison-table__title', 'aria-hidden': m.error ? undefined : 'true'}, p.label),
      ...(m.error ? [h('p', {class: 'bf-comparison-empty'}, m.error)] : [
      h('p', {class: 'bf-comparison-table__hint'}, m.text.scroll), h('div', {class: 'bf-comparison-table__scroll', role: 'region', 'aria-label': p.label, tabindex: 0}, [
        h('table', [h('caption', {class: 'bf-visually-hidden'}, p.label), h('thead', [h('tr', [h('th', {scope: 'col'}, m.text.feature),
          ...m.columns!.map(column => h('th', {key: column.id, scope: 'col'}, [h('bdi', column.label)]))])]),
          h('tbody', m.rows!.map(row => h('tr', {key: row.id}, [h('th', {scope: 'row'}, [h('bdi', row.label)]),
            ...row.cells.map((cell, i) => h('td', {key: m.columns![i].id}, [h('bdi', cell)]))]))),
        ]),
      ]),
    ])]);
  };},
});
