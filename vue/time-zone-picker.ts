import {defineComponent, h, type PropType} from 'vue';
import {useBaftId} from './ids';
import {timeZonePickerModel} from '../shared/time-zone-picker';
export {supportedTimeZones} from '../shared/time-zone-picker';

export const BaftTimeZonePicker = defineComponent({name: 'BaftTimeZonePicker',
  props: {label: {type: String, required: true}, timeZones: {type: Array as PropType<readonly string[]>, required: true},
    modelValue: {type: String as PropType<string | null>, default: null}, referenceTime: Number, name: String,
    locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>, disabled: Boolean, required: Boolean},
  emits: ['update:modelValue'],
  setup(p, {emit}) {
    const {id, anchor} = useBaftId();
    return () => {
      const m = timeZonePickerModel(p.timeZones, p.modelValue, p.locale, p.referenceTime);
      const descriptions = m.error === null ? [m.reference && id + '-reference', m.unavailable && id + '-warning'].filter(Boolean).join(' ') || undefined : undefined;
      return h('div', {...anchor, class: 'bf-time-zone', lang: p.locale, dir: p.dir}, [
        h('label', {for: id}, p.label), m.error !== null ? [
          h('select', {id, disabled: true, 'aria-describedby': id + '-error'}, [h('option', m.text.placeholder)]),
          h('p', {id: id + '-error', role: 'status'}, m.error),
        ] : [
          h('select', {id, name: p.name, dir: 'auto', value: m.selected, disabled: p.disabled || !m.groups.length, required: p.required,
            'aria-describedby': descriptions, onChange: (event: Event) => {if (!p.disabled) emit('update:modelValue', (event.target as HTMLSelectElement).value || null);}}, [
            h('option', {value: '', selected: !m.selected}, m.text.placeholder),
            ...m.groups.map(group => h('optgroup', {key: group.region, label: group.region},
              group.items.map(item => h('option', {key: item.id, value: item.id, selected: m.selected === item.id}, item.label)))),
          ]),
          !m.groups.length ? h('p', {role: 'status'}, m.text.empty) : null,
          m.reference ? h('p', {id: id + '-reference', class: 'bf-time-zone__hint'}, [m.text.offsets + ' ', h('bdi', m.reference)]) : null,
          m.unavailable ? h('p', {id: id + '-warning', role: 'status'}, m.text.unavailable) : null,
        ],
      ]);
    };
  },
});
