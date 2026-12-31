import {defineComponent, h, type PropType} from 'vue';
import {useBaftId} from './ids';
import {baftWeekdays, defaultDurationSeconds, durationPickerModel, toggleWeekday, weekdayPickerModel, type BaftWeekday} from '../shared/scheduling-inputs';
export {baftWeekdays, defaultDurationSeconds, formatBaftDuration, toggleWeekday, type BaftWeekday} from '../shared/scheduling-inputs';

export const BaftWeekdayPicker = defineComponent({name: 'BaftWeekdayPicker',
  props: {label: {type: String, required: true}, modelValue: {type: Array as PropType<readonly BaftWeekday[]>, default: () => []},
    weekStartsOn: Number as PropType<BaftWeekday>, locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>,
    name: String, disabled: Boolean, showActions: {type: Boolean, default: true}},
  emits: ['update:modelValue'],
  setup(p, {emit}) {
    const change = (value: BaftWeekday[]) => {if (!p.disabled) emit('update:modelValue', value);};
    return () => {
      const m = weekdayPickerModel(p.modelValue, p.locale, p.weekStartsOn);
      return h('fieldset', {class: 'bf-weekdays', lang: p.locale, dir: p.dir, disabled: p.disabled}, [
        h('legend', p.label), h('div', {class: 'bf-weekdays__options'}, m.days.map(({day, label, checked}) =>
          h('label', {key: day, class: 'bf-weekdays__option'}, [h('input', {type: 'checkbox', name: p.name, value: day, checked,
            onChange: () => change(toggleWeekday(m.selected, day))}), h('span', label)]))),
        h('div', {class: 'bf-weekdays__footer'}, [h('span', {role: 'status'}, m.invalid ? m.text.invalid : m.text.count(m.selected.length)),
          p.showActions ? h('button', {type: 'button', disabled: p.disabled, 'aria-disabled': m.selected.length === 7 || undefined,
            onClick: () => {if (m.selected.length !== 7) change([...baftWeekdays]);}}, m.text.all) : null,
          p.showActions ? h('button', {type: 'button', disabled: p.disabled, 'aria-disabled': !m.selected.length || undefined,
            onClick: () => {if (m.selected.length) change([]);}}, m.text.clear) : null]),
      ]);
    };
  },
});

export const BaftDurationPicker = defineComponent({name: 'BaftDurationPicker',
  props: {label: {type: String, required: true}, modelValue: {type: Number as PropType<number | null>, default: null},
    options: {type: Array as PropType<readonly number[]>, default: () => defaultDurationSeconds},
    locale: {type: String, default: 'fa'}, dir: String as PropType<'rtl' | 'ltr'>, name: String, disabled: Boolean, required: Boolean},
  emits: ['update:modelValue'],
  setup(p, {emit}) {
    const {id, anchor} = useBaftId();
    return () => {
      const m = durationPickerModel(p.options, p.modelValue, p.locale);
      return h('div', {...anchor, class: 'bf-duration', lang: p.locale, dir: p.dir}, [
        h('label', {for: id}, p.label),
        h('select', {id, name: p.name, value: m.selected ?? '', disabled: p.disabled || m.invalid || !m.items.length, required: p.required,
          'aria-describedby': m.invalid || !m.items.length || m.unavailable ? id + '-status' : undefined,
          onChange: (event: Event) => {const raw = (event.target as HTMLSelectElement).value;
            if (!p.disabled && !m.invalid) emit('update:modelValue', raw === '' ? null : Number(raw));}},
          [h('option', {value: '', selected: m.selected === null}, m.text.placeholder),
            ...m.items.map(item => h('option', {key: item.seconds, value: item.seconds, selected: m.selected === item.seconds}, item.label))]),
        m.invalid || !m.items.length || m.unavailable ? h('p', {id: id + '-status', role: 'status'},
          m.invalid ? m.text.invalid : !m.items.length ? m.text.empty : m.text.unavailable) : null,
      ]);
    };
  },
});
