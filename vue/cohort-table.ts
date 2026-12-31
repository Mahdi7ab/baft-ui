import {defineComponent, h, shallowRef, watch, type PropType} from 'vue';
import {cohortTableModel, type BaftCohort} from '../shared/cohort-table';
import {observeScrollOverflow} from '../shared/scroll';
export type {BaftCohort} from '../shared/cohort-table';

export const BaftCohortTable = defineComponent({name: 'BaftCohortTable',
  props: {label: {type: String, required: true}, periods: {type: Array as PropType<readonly string[]>, required: true},
    cohorts: {type: Array as PropType<readonly BaftCohort[]>, required: true}, showCounts: {type: Boolean, default: true},
    locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>},
  setup(p) {
    const scroll = shallowRef<HTMLElement | null>(null), overflow = shallowRef(false);
    watch(scroll, (element, _, cleanup) => {
      if (element) cleanup(observeScrollOverflow(element, value => {overflow.value = value;})); else overflow.value = false;
    }, {flush: 'post'});
    return () => {
      const m = cohortTableModel(p.periods, p.cohorts, p.locale), hasRows = m.error === null && !!m.rows.length && !!m.periods.length;
      return h('figure', {class: 'bf-cohort', lang: p.locale, dir: p.dir}, [h('figcaption', [h('strong', p.label)]),
        m.error !== null ? h('p', {role: 'status'}, m.error) : !hasRows ? h('p', m.text.empty) : [
          overflow.value ? h('p', {class: 'bf-cohort__hint'}, m.text.scroll) : null,
          h('div', {ref: scroll, class: 'bf-cohort__scroll', tabindex: overflow.value ? 0 : undefined,
            role: overflow.value ? 'region' : undefined, 'aria-label': overflow.value ? m.text.region : undefined}, [
            h('table', [h('caption', {class: 'bf-visually-hidden'}, p.label),
              h('thead', [h('tr', [h('th', {scope: 'col'}, m.text.cohort), h('th', {scope: 'col'}, m.text.size),
                ...m.periods.map(period => h('th', {scope: 'col', key: period}, [h('bdi', period)]))])]),
              h('tbody', m.rows.map(row => h('tr', {key: row.label}, [h('th', {scope: 'row'}, [h('bdi', row.label)]),
                h('td', [h('bdi', row.size)]), ...row.cells.map((cell, i) => h('td', {key: i, 'data-level': cell?.level}, cell ? [
                  h('strong', [h('bdi', cell.rate)]), p.showCounts ? h('small', [m.text.count + ' ', h('bdi', cell.count)]) : null,
                ] : [h('span', {'aria-hidden': 'true'}, '—'), h('span', {class: 'bf-visually-hidden'}, m.text.missing)]))]))),
            ]),
          ]),
        ],
      ]);
    };
  },
});
