import {defineComponent, h, shallowRef, type PropType} from 'vue';
import {filterBarLabels, filterName, scheduleFilterFocus, type BaftActiveFilter} from '../shared/feedback/filter-bar';
export type {BaftActiveFilter} from '../shared/feedback/filter-bar';

export const BaftFilterBar = defineComponent({name: 'BaftFilterBar',
  props: {label: {type: String, required: true}, filters: {type: Array as PropType<readonly BaftActiveFilter[]>, required: true},
    disabled: Boolean, locale: {type: String, default: 'fa'}},
  emits: {remove: (_id: string) => true, clear: () => true},
  setup(p, {emit}) {
    const root = shallowRef<HTMLElement | null>(null);
    return () => {
      const t = filterBarLabels(p.locale);
      return h('section', {ref: root, class: 'bf-filter-bar', 'aria-label': p.label, tabindex: -1, lang: p.locale}, [h('strong', p.label),
        ...(p.filters.length ? [h('ul', {class: 'bf-filter-bar__list'}, p.filters.map(filter => h('li', {key: filter.id}, [
          h('bdi', filterName(filter)), h('button', {type: 'button', disabled: p.disabled, 'data-filter-remove': filter.id,
            'aria-label': t.remove(filterName(filter)), onClick: (event: MouseEvent) => {
              scheduleFilterFocus(root.value, event.currentTarget as HTMLElement, filter.id); emit('remove', filter.id);
            }}, [h('svg', {viewBox: '0 0 16 16', 'aria-hidden': 'true', focusable: 'false'}, [h('path', {d: 'M4 4l8 8m0-8-8 8'})])]),
        ]))), h('button', {type: 'button', disabled: p.disabled, onClick: (event: MouseEvent) => {
          scheduleFilterFocus(root.value, event.currentTarget as HTMLElement); emit('clear');
        }}, t.clear)] : [h('span', {class: 'bf-filter-bar__empty'}, t.empty)]),
      ]);
    };
  },
});
