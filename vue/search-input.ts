import {defineComponent, h, ref} from 'vue';
import {useBaftId} from './ids';
import {clearSearchOnEscape, searchInputLabels} from '../shared/search-input';

export const BaftSearchInput = defineComponent({name: 'BaftSearchInput',
  props: {label: {type: String, required: true}, modelValue: {type: String, default: ''}, placeholder: String,
    hint: String, name: String, locale: {type: String, default: 'fa'}, disabled: Boolean},
  emits: {'update:modelValue': (_value: string) => true},
  setup(p, {emit}) {
    const {id, anchor} = useBaftId(), input = ref<HTMLInputElement | null>(null);
    const clear = () => {if (!p.disabled && p.modelValue) {input.value?.focus(); emit('update:modelValue', '');}};
    const icon = (path: string, search = false) => h('svg', {viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false'}, [
      search ? h('circle', {cx: 10.5, cy: 10.5, r: 6.5}) : null, h('path', {d: path})]);
    return () => h('div', {...anchor, class: 'bf-search-input', lang: p.locale}, [h('label', {for: id}, p.label),
      h('div', {class: 'bf-search-input__control'}, [icon('m15.5 15.5 5 5', true),
        h('input', {ref: input, id, type: 'search', name: p.name, value: p.modelValue, placeholder: p.placeholder, disabled: p.disabled,
          'aria-describedby': p.hint ? `${id}-hint` : undefined, onInput: (e: Event) => emit('update:modelValue', (e.currentTarget as HTMLInputElement).value),
          onKeydown: (e: KeyboardEvent) => {if (clearSearchOnEscape(e, p.modelValue)) emit('update:modelValue', '');}}),
        p.modelValue ? h('button', {type: 'button', disabled: p.disabled, 'aria-label': searchInputLabels(p.locale).clear,
          title: searchInputLabels(p.locale).clear, onClick: clear}, [icon('m6 6 12 12M18 6 6 18')]) : null]),
      p.hint ? h('small', {id: `${id}-hint`}, p.hint) : null]);
  },
});
