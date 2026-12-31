import {defineComponent, h, type PropType} from 'vue';
import {useBaftId} from './ids';
import {availabilityModel, type BaftAvailabilitySlot} from '../shared/availability-picker';
import type {BaftCalendar} from '../shared/calendar/systems';
export type {BaftAvailabilitySlot} from '../shared/availability-picker';

export const BaftAvailabilityPicker = defineComponent({name: 'BaftAvailabilityPicker',
  props: {label: {type: String, required: true}, slots: {type: Array as PropType<readonly BaftAvailabilitySlot[]>, required: true},
    modelValue: {type: String as PropType<string | null>, default: null}, name: String, locale: {type: String, default: 'fa'},
    calendar: String as PropType<BaftCalendar>, dir: String as PropType<'rtl' | 'ltr'>, timeZoneLabel: String, disabled: Boolean, required: Boolean},
  emits: ['update:modelValue'],
  setup(p, {emit}) {
    const {id, anchor} = useBaftId();
    return () => {
      const m = availabilityModel(p.slots, p.modelValue, p.locale, p.calendar);
      return h('fieldset', {...anchor, class: 'bf-availability', lang: p.locale, dir: p.dir, disabled: p.disabled,
        'aria-describedby': p.timeZoneLabel ? id + '-zone' : undefined}, [
        h('legend', p.label), p.timeZoneLabel ? h('p', {id: id + '-zone', class: 'bf-availability__zone'}, [m.text.zone + ' ', h('bdi', p.timeZoneLabel)]) : null,
        m.error !== null ? h('p', {role: 'status'}, m.error) : [
          m.unavailable ? h('p', {class: 'bf-availability__warning', role: 'status'}, m.text.unavailable) : null,
          m.noneAvailable ? h('p', {role: 'status'}, m.text.empty) : null,
          !m.groups.length ? h('p', m.text.empty) : h('div', {class: 'bf-availability__days'}, m.groups.map(day =>
            h('div', {class: 'bf-availability__day', key: day.date}, [h('p', [h('strong', day.label)]),
              h('div', {class: 'bf-availability__slots'}, day.slots.map(slot => h('label', {class: 'bf-availability__slot', key: slot.id}, [
                h('input', {type: 'radio', name: p.name || id, value: slot.id, checked: m.selected === slot.id, disabled: slot.disabled,
                  required: p.required, 'aria-label': slot.accessible, onChange: () => {if (!p.disabled && !slot.disabled) emit('update:modelValue', slot.id);}}),
                h('bdi', slot.label),
              ]))),
            ]))),
        ],
      ]);
    };
  },
});
