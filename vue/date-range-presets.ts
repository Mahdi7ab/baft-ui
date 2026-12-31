import {defineComponent, h, type PropType} from 'vue';
import {useBaftId} from './ids';
import {baftDateRangePresetIds, dateRangePresetsModel, type BaftDateRangePreset} from '../shared/date-range-presets';
import type {BaftCalendar} from '../shared/calendar/systems';
import type {BaftDateRange} from '../shared/calendar/composition';
export {baftDateRangePresetIds, resolveDateRangePreset, type BaftDateRangePreset} from '../shared/date-range-presets';

export const BaftDateRangePresets = defineComponent({name: 'BaftDateRangePresets',
  props: {label: {type: String, required: true}, today: {type: String, required: true},
    modelValue: {type: String as PropType<BaftDateRangePreset | null>, default: null},
    presets: {type: Array as PropType<readonly BaftDateRangePreset[]>, default: () => baftDateRangePresetIds},
    calendar: String as PropType<BaftCalendar>, min: String, max: String, locale: {type: String, default: 'fa'},
    dir: String as PropType<'rtl' | 'ltr'>, name: String, disabled: Boolean},
  emits: ['update:modelValue', 'range-change'],
  setup(p, {emit}) {
    const {id, anchor} = useBaftId();
    return () => {
      const m = dateRangePresetsModel(p.today, p.modelValue, p.calendar, p.locale, p.presets, p.min, p.max);
      return h('fieldset', {...anchor, class: 'bf-range-presets', lang: p.locale, dir: p.dir, disabled: p.disabled}, [
        h('legend', p.label), m.error !== null ? h('p', {role: 'status'}, m.error) : [
          m.unavailable ? h('p', {role: 'status'}, m.text.current) : null,
          !m.options.length ? h('p', m.text.empty) : h('div', {class: 'bf-range-presets__options'}, m.options.map(option =>
            h('label', {key: option.id, class: 'bf-range-presets__option'}, [
              h('input', {type: 'radio', name: p.name || id, value: option.id, checked: m.selected === option.id, disabled: option.disabled,
                onChange: () => {if (!p.disabled && !option.disabled && option.range) {
                  emit('update:modelValue', option.id); emit('range-change', option.range as BaftDateRange);
                }}}),
              h('span', [h('strong', option.label), h('small', option.description), option.disabled ? h('small', m.text.unavailable) : null]),
            ]))),
        ],
      ]);
    };
  },
});
