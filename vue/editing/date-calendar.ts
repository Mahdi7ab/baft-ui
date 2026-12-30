import {createVNode, defineComponent, h, type PropType} from 'vue';
import {dateCalendarState, dateCalendarTitle} from '../../shared/calendar/date-calendar';
import {pickerClearLabel} from '../../shared/calendar/composition';
import type {BaftCalendar, BaftCalendarLocale} from '../../shared/calendar/systems';
import {useBaftId} from '../ids';
import {CalendarGrid} from './calendar-grid';

export const BaftDateCalendar = defineComponent({name: 'BaftDateCalendar',
  props: {modelValue: {type: String as PropType<string | null>, default: null}, label: String,
    calendar: String as PropType<BaftCalendar>, locale: String as PropType<BaftCalendarLocale>,
    min: String, max: String, disabled: Boolean, clearable: Boolean, name: String},
  emits: {'update:modelValue': (_date: string | null) => true},
  setup(p, {emit}) {
    const {id, anchor} = useBaftId();
    function change(date: string | null) {
      if (!p.disabled && !dateCalendarState(p.modelValue, p.min, p.max, p.calendar, p.locale).invalidBounds && date !== p.modelValue) {
        emit('update:modelValue', date);
      }
    }
    return () => {
      const state = dateCalendarState(p.modelValue, p.min, p.max, p.calendar, p.locale);
      const title = p.label || dateCalendarTitle(p.locale);
      return h('fieldset', {...anchor, class: 'bf-calendar bf-date-calendar', disabled: p.disabled, lang: p.locale ?? 'fa',
        'aria-invalid': state.message ? 'true' : undefined, 'aria-describedby': state.message ? id : undefined}, [
        h('legend', title),
        !state.invalidBounds && createVNode(CalendarGrid, {inline: true, calendar: state.calendar, locale: p.locale, selected: state.selected,
          min: state.min, max: state.max, label: title, disabled: p.disabled, onSelect: change}),
        p.clearable && h('button', {type: 'button', class: 'bf-calendar-clear', 'aria-disabled': !p.modelValue || undefined,
          onClick: () => {if (p.modelValue) change(null);}}, pickerClearLabel('date', p.locale)),
        state.message && h('p', {class: 'bf-calendar-error', id, role: 'status'}, state.message),
        p.name && h('input', {type: 'hidden', name: p.name, value: state.selected ?? '', disabled: p.disabled}),
      ]);
    };
  },
});
