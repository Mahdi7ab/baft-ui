import {defineComponent, h, onMounted, ref, watch, type PropType} from 'vue';
import {useBaftId} from './ids';
import {passwordInputLabels, type BaftPasswordAutocomplete} from '../shared/fields/password-input';
export type {BaftPasswordAutocomplete} from '../shared/fields/password-input';

export const BaftPasswordInput = defineComponent({name: 'BaftPasswordInput',
  props: {label: {type: String, required: true}, modelValue: {type: String, default: ''}, name: String,
    locale: {type: String, default: 'fa'}, autoComplete: {type: String as PropType<BaftPasswordAutocomplete>, default: 'current-password'},
    required: Boolean, disabled: Boolean, readOnly: Boolean, hint: String, error: String, describedBy: String},
  emits: ['update:modelValue'],
  setup(p, {emit}) {
    const {id, anchor} = useBaftId(), revealed = ref(false), client = ref(false);
    onMounted(() => {client.value = true;});
    watch(() => p.disabled, disabled => {if (disabled) revealed.value = false;});
    return () => {
      const t = passwordInputLabels(p.locale), shown = revealed.value && !p.disabled;
      const described = [p.describedBy, p.hint && `${id}-hint`, p.error && `${id}-error`].filter(Boolean).join(' ') || undefined;
      return h('div', {...anchor, class: 'bf-password-input', lang: p.locale}, [
        h('label', {for: id}, p.label), h('div', {class: 'bf-password-input__control'}, [
          h('input', {id, type: shown ? 'text' : 'password', value: client.value ? p.modelValue : '', name: p.name, autocomplete: p.autoComplete,
            required: p.required, disabled: p.disabled, readonly: p.readOnly, 'aria-invalid': p.error ? true : undefined,
            'aria-describedby': described, onInput: (event: Event) => emit('update:modelValue', (event.currentTarget as HTMLInputElement).value)}),
          h('button', {type: 'button', disabled: p.disabled, 'aria-controls': id,
            'aria-label': shown ? t.hideName(p.label) : t.showName(p.label), onClick: () => {revealed.value = !shown;}}, shown ? t.hide : t.show),
        ]),
        p.hint && h('small', {id: `${id}-hint`, class: 'bf-password-input__hint'}, p.hint),
        p.error && h('small', {id: `${id}-error`, class: 'bf-password-input__error'}, p.error),
      ]);
    };
  },
});
