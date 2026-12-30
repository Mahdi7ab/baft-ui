import {defineComponent, h, ref, type PropType} from 'vue';
import {BaftAgenda} from './agenda';
import {scheduleCalendarModel, moveScheduleFocus} from '../shared/schedule-calendar';
import type {BaftAgendaEvent} from '../shared/agenda';
import type {BaftCalendar, BaftCalendarLocale} from '../shared/calendar/systems';

export const BaftScheduleCalendar = defineComponent({name: 'BaftScheduleCalendar',
  props: {label: {type: String, required: true}, month: {type: String, required: true},
    events: {type: Array as PropType<readonly BaftAgendaEvent[]>, required: true}, selectedDate: String,
    calendar: {type: String as PropType<BaftCalendar>, default: 'jalali'}, locale: {type: String as PropType<BaftCalendarLocale>, default: 'fa'},
    dir: String as PropType<'rtl' | 'ltr'>, selectableEvents: Boolean, selectedId: String},
  emits: {monthChange: (_month: string) => true, dateSelect: (_date: string) => true, eventSelect: (_id: string) => true},
  setup(p, {emit}) {
    const focused = ref<string | null>(null);
    return () => {
      const m = scheduleCalendarModel(p.month, p.events, p.selectedDate, p.calendar, p.locale);
      const tabDate = m.error === null ? focused.value && m.dates.includes(focused.value) ? focused.value : m.selected ?? m.dates[0] : null;
      return h('section', {class: 'bf-schedule', lang: p.locale, dir: p.dir, 'aria-label': p.label}, [
        h('strong', {class: 'bf-schedule__title'}, p.label), m.error !== null ? h('p', m.error) : [
          h('header', {class: 'bf-schedule__header'}, [
            h('button', {type: 'button', disabled: !m.previous, onClick: () => m.previous && emit('monthChange', m.previous)}, m.text.previous),
            h('strong', {'aria-live': 'polite'}, m.title),
            h('button', {type: 'button', disabled: !m.next, onClick: () => m.next && emit('monthChange', m.next)}, m.text.next),
          ]),
          h('table', {class: 'bf-schedule__grid', 'aria-label': m.title}, [
            h('thead', [h('tr', m.weekdays.map(day => h('th', {key: day.name, scope: 'col', abbr: day.name}, [
              h('span', {'aria-hidden': 'true'}, day.short), h('span', {class: 'bf-visually-hidden'}, day.name),
            ])))]),
            h('tbody', m.rows.map((row, i) => h('tr', {key: i}, row.map((cell, column) => h('td', {key: column}, cell ? [
              h('button', {type: 'button', 'data-date': cell.iso, 'data-column': column, tabindex: tabDate === cell.iso ? 0 : -1,
                'aria-label': cell.accessible, 'aria-pressed': m.selected === cell.iso, onFocus: () => {focused.value = cell.iso;},
                onKeydown: (e: KeyboardEvent) => moveScheduleFocus(e, m.dates), onClick: () => emit('dateSelect', cell.iso)}, [
                h('span', cell.number),
              ]),
              cell.count ? h('small', {'aria-hidden': 'true'}, cell.countLabel) : null,
            ] : []))))),
          ]),
          m.hasEvents ? h('small', {class: 'bf-schedule__legend'}, m.text.legend) : null,
          // Vue 3.2.0's h overload rejects components with a narrowed emit signature.
          m.selectedLabel ? h(BaftAgenda as any, {label: m.selectedLabel, events: m.selectedEvents, locale: p.locale,
            selectable: p.selectableEvents, selectedId: p.selectedId, onEventSelect: (id: string) => emit('eventSelect', id)}) : h('p', m.text.select),
        ],
      ]);
    };
  },
});
