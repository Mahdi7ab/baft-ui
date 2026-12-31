import {defineComponent, h, ref, shallowRef, vModelText, watchEffect, withDirectives, type PropType} from 'vue';
import {useBaftId} from './ids';
import {comboboxLabels, comboboxMove, comboboxOptions, observeComboboxPopup, revealComboboxOption, type BaftComboboxOption} from '../shared/fields/combobox';
export type {BaftComboboxOption} from '../shared/fields/combobox';

export const BaftCombobox = defineComponent({
  name: 'BaftCombobox',
  props: {label: {type: String, required: true}, options: {type: Array as PropType<readonly BaftComboboxOption[]>, required: true},
    modelValue: {type: String, default: ''}, filter: {type: Boolean, default: true}, disabled: Boolean, required: Boolean, name: String,
    locale: {type: String, default: 'fa'}, placeholder: String},
  emits: {'update:modelValue': (_text: string) => true, select: (_option: BaftComboboxOption) => true},
  setup(p, {emit}) {
    const {id, anchor} = useBaftId(), input = shallowRef<HTMLInputElement | null>(null), list = shallowRef<HTMLUListElement | null>(null);
    const field = shallowRef<HTMLElement | null>(null), popup = shallowRef<HTMLElement | null>(null);
    const open = ref(false), all = ref(true), active = ref<string | null>(null);
    const close = () => {open.value = false; active.value = null;};
    const show = () => {if (!p.disabled && !open.value) {all.value = true; open.value = true;}};
    const matches = () => comboboxOptions(p.options, all.value ? '' : p.modelValue, p.filter);
    const index = () => open.value && !p.disabled ? matches().findIndex(o => o.id === active.value && !o.disabled) : -1;
    watchEffect(cleanup => {
      if (open.value && !p.disabled && field.value && popup.value) cleanup(observeComboboxPopup(field.value, popup.value));
    }, {flush: 'post'});
    watchEffect(() => revealComboboxOption(list.value, index()), {flush: 'post'});
    function select(option: BaftComboboxOption) {
      if (p.disabled || option.disabled) return;
      emit('update:modelValue', option.label); emit('select', option); input.value?.focus(); close();
    }
    return () => {
      const options = matches(), i = index(), expanded = open.value && !p.disabled, t = comboboxLabels(p.locale);
      return h('div', {...anchor, class: 'bf-combobox', lang: p.locale, onFocusout(event: FocusEvent) {
        if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) close();
      }}, [
        h('label', {for: id}, p.label),
        h('div', {ref: field, class: 'bf-combobox__field'}, [
          withDirectives(h('input', {ref: input, id, type: 'text', role: 'combobox', autocomplete: 'off', name: p.name,
            disabled: p.disabled, required: p.required, placeholder: p.placeholder, 'aria-autocomplete': 'list', 'aria-expanded': expanded,
            'aria-controls': id + '-list', 'aria-activedescendant': i < 0 ? undefined : id + '-option-' + i,
            'onUpdate:modelValue': (text: string) => {emit('update:modelValue', text); active.value = null; all.value = false; open.value = true;},
            onFocus: show, onClick: show, onKeydown(event: KeyboardEvent) {
              if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || event.shiftKey || event.altKey || event.ctrlKey || event.metaKey) return;
              if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                if (!expanded) all.value = true;
                active.value = comboboxMove(expanded ? options : comboboxOptions(p.options, '', p.filter), expanded ? active.value : null, event.key === 'ArrowDown' ? 1 : -1);
                open.value = true;
              } else if (event.key === 'Enter' && i >= 0) {event.preventDefault(); select(options[i]);}
              else if (event.key === 'Escape' && expanded) {event.preventDefault(); event.stopPropagation(); close();}
            }}), [[vModelText, p.modelValue]]),
          h('button', {type: 'button', tabindex: -1, disabled: p.disabled, 'aria-label': t.toggle, 'aria-controls': id + '-list',
            'aria-expanded': expanded, onMousedown: (e: MouseEvent) => e.preventDefault(),
            onClick: () => {if (expanded) close(); else {input.value?.focus(); show();}}},
          [h('svg', {viewBox: '0 0 20 20', 'aria-hidden': 'true', focusable: 'false'}, [h('path', {d: 'm5 7 5 5 5-5'})])]),
          h('div', {ref: popup, class: 'bf-combobox__popup', hidden: !expanded}, [
            h('ul', {ref: list, id: id + '-list', role: 'listbox', 'aria-label': p.label}, options.map((o, n) =>
              h('li', {key: o.id, id: id + '-option-' + n, role: 'option', 'aria-selected': i === n,
                'aria-disabled': o.disabled || undefined, onMousedown: (e: MouseEvent) => e.preventDefault(), onClick: () => select(o)}, o.label))),
            !options.length ? h('p', {role: 'status'}, t.empty) : null,
          ]),
        ]),
      ]);
    };
  },
});
