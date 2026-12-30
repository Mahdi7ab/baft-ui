import {defineComponent, h} from 'vue';
import {numberStepperModel, numberStepperText} from '../shared/number-stepper';

export const BaftNumberStepper = defineComponent({
  name: 'BaftNumberStepper',
  props: {label: {type: String, required: true}, modelValue: {type: Number, required: true}, min: {type: Number, default: 0},
    max: Number, step: {type: Number, default: 1}, disabled: Boolean, locale: {type: String, default: 'fa'}, name: String},
  emits: {'update:modelValue': (_value: number) => true},
  setup: (p, {emit}) => () => {
    const model = numberStepperModel(p.modelValue, p.min, p.max, p.step), text = numberStepperText(model.current, p.label, p.locale);
    const change = (value: number) => { if (!p.disabled && value !== model.current) emit('update:modelValue', value); };
    return h('div', {class: 'bf-number-stepper', role: 'group', 'aria-label': p.label}, [
      h('span', {class: 'bf-stepper-label'}, p.label), h('div', {class: 'bf-stepper-controls'}, [
        h('button', {type: 'button', disabled: p.disabled, 'aria-label': text.decrease, 'aria-disabled': model.previous === model.current ? 'true' : undefined, onClick: () => change(model.previous)},
          [h('svg', {viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false'}, [h('path', {d: 'M5 12h14'})])]),
        h('output', {'aria-live': 'polite'}, text.value),
        h('button', {type: 'button', disabled: p.disabled, 'aria-label': text.increase, 'aria-disabled': model.next === model.current ? 'true' : undefined, onClick: () => change(model.next)},
          [h('svg', {viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false'}, [h('path', {d: 'M5 12h14M12 5v14'})])]),
      ]), p.name ? h('input', {type: 'hidden', name: p.name, value: model.current, disabled: p.disabled}) : null,
    ]);
  },
});
