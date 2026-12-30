import {defineComponent, h, type PropType} from 'vue';
import {rangeSliderChange, rangeSliderModel, type BaftRangeSliderValue} from '../shared/range-slider';

export type {BaftRangeSliderValue} from '../shared/range-slider';
export const BaftRangeSlider = defineComponent({name: 'BaftRangeSlider',
  props: {label: {type: String, required: true}, modelValue: Object as PropType<BaftRangeSliderValue | null>,
    min: {type: Number, default: 0}, max: {type: Number, default: 100}, step: {type: Number, default: 1},
    locale: {type: String, default: 'fa'}, name: String, disabled: Boolean, fromLabel: String, toLabel: String},
  emits: {'update:modelValue': (_value: BaftRangeSliderValue) => true},
  setup(p, {emit}) {return () => {
    const m = rangeSliderModel(p.modelValue, p.min, p.max, p.step, p.locale);
    return h('fieldset', {class: 'bf-range-slider', disabled: p.disabled, lang: p.locale}, [h('legend', p.label),
      ...(['from', 'to'] as const).map(handle => h('label', {key: handle, class: 'bf-range-slider__handle'}, [
        h('span', [h('strong', handle === 'from' ? p.fromLabel || m.fromLabel : p.toLabel || m.toLabel),
          h('bdi', {'aria-hidden': 'true'}, handle === 'from' ? m.fromText : m.toText)]),
        h('input', {type: 'range', name: p.name ? `${p.name}.${handle}` : undefined, min: m.min, max: m.max, step: m.step,
          value: m[handle], 'aria-valuemin': handle === 'to' ? m.from : m.min, 'aria-valuemax': handle === 'from' ? m.to : m.max,
          'aria-valuetext': handle === 'from' ? m.fromText : m.toText, onInput: (event: Event) => {
            const input = event.target as HTMLInputElement, next = rangeSliderChange(m, handle, input.valueAsNumber);
            input.value = String(next?.[handle] ?? m[handle]);
            if (next && !p.disabled) emit('update:modelValue', next);
          }}),
      ])),
    ]);
  };},
});
