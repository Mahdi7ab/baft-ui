import {defineComponent, h, ref, watch, type PropType} from 'vue';
import {useBaftId} from './ids';
import {pinDigits, pinHint, pinLength} from '../shared/fields/pin';
import {colorHex, colorLabels, colorMark, colorPalette} from '../shared/fields/color';

export const BaftPinInput = defineComponent({
  name: 'BaftPinInput',
  props: {label: {type: String, required: true}, modelValue: {type: String, default: ''}, length: {type: Number, default: 6},
    locale: {type: String, default: 'fa'}, disabled: Boolean, required: Boolean, name: String},
  emits: {'update:modelValue': (_value: string) => true, complete: (_value: string) => true},
  setup(p, {emit}) {
    const {id, anchor} = useBaftId();
    return () => {
      const count = pinLength(p.length), current = pinDigits(p.modelValue, count).value;
      return h('div', {...anchor, class: 'bf-pin-input', lang: p.locale}, [
        h('label', {for: id}, p.label),
        h('input', {id, type: 'text', inputmode: 'numeric', autocomplete: 'one-time-code', dir: 'ltr', value: current,
          name: p.name, disabled: p.disabled, required: p.required, minlength: p.required ? count : undefined,
          pattern: `[0-9]{${count}}`, 'aria-describedby': `${id}-hint`, onInput(event: Event) {
            const input = event.currentTarget as HTMLInputElement, result = pinDigits(input.value, count, input.selectionStart ?? input.value.length);
            input.value = result.value; input.setSelectionRange(result.caret, result.caret);
            if (result.value !== current) { emit('update:modelValue', result.value); if (result.value.length === count) emit('complete', result.value); }
          }}),
        h('small', {id: `${id}-hint`}, pinHint(count, p.locale)),
      ]);
    };
  },
});

export const BaftColorPicker = defineComponent({
  name: 'BaftColorPicker',
  props: {label: {type: String, required: true}, modelValue: {type: String, default: '#000000'},
    palette: Array as PropType<readonly string[]>, locale: {type: String, default: 'fa'}, disabled: Boolean, name: String},
  emits: {'update:modelValue': (_value: string) => true},
  setup(p, {emit}) {
    const {id} = useBaftId(), draft = ref<string | null>(null), invalid = ref(false);
    watch(() => p.modelValue, () => {draft.value = null; invalid.value = false;});
    return () => {
      const current = colorHex(p.modelValue) ?? '#000000', t = colorLabels(p.locale);
      const select = (raw: string) => {
        if (p.disabled) return;
        const next = colorHex(raw);
        if (!next) {invalid.value = true; return;}
        draft.value = null; invalid.value = false;
        if (next !== current) emit('update:modelValue', next);
      };
      return h('fieldset', {class: 'bf-color-picker', lang: p.locale, disabled: p.disabled}, [
        h('legend', p.label),
        h('div', {class: 'bf-color-picker__custom'}, [h('label', [t.custom, h('input', {type: 'color', name: p.name,
          value: current.toLowerCase(), onInput: (event: Event) => select((event.currentTarget as HTMLInputElement).value)})]),
          h('label', {class: 'bf-color-picker__hex-field'}, [t.hex, h('input', {type: 'text', dir: 'ltr', spellcheck: false, maxlength: 7,
            value: draft.value ?? current, 'aria-invalid': invalid.value || undefined, 'aria-describedby': `${id}-hint${invalid.value ? ` ${id}-error` : ''}`,
            onInput: (e: Event) => {draft.value = (e.currentTarget as HTMLInputElement).value; invalid.value = false;},
            onBlur: (e: Event) => select((e.currentTarget as HTMLInputElement).value),
            onKeydown: (e: KeyboardEvent) => {if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229 && draft.value !== null) {
              e.preventDefault(); select((e.currentTarget as HTMLInputElement).value);
            }},
          })])]),
        h('small', {id: `${id}-hint`, class: 'bf-color-picker__hint'}, t.hint),
        invalid.value ? h('small', {id: `${id}-error`, class: 'bf-color-picker__error', role: 'alert'}, t.error) : null,
        h('div', {class: 'bf-color-picker__palette'}, colorPalette(p.palette).map(color => h('button', {key: color, type: 'button',
          class: 'bf-color-picker__swatch', style: {backgroundColor: color, color: colorMark(color)},
          'aria-label': `${t.select} ${color}`, title: color, 'aria-pressed': current === color, onClick: () => select(color)},
        [...(current === color ? [h('svg', {viewBox: '0 0 20 20', 'aria-hidden': 'true', focusable: 'false'}, [h('path', {d: 'm4 10 4 4 8-9'})])] : []),
          h('bdi', {'aria-hidden': 'true'}, color)]))),
      ]);
    };
  },
});
