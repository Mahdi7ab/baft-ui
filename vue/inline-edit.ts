import {defineComponent, h, onBeforeUnmount, onMounted, shallowRef, type PropType} from 'vue';
import {useBaftId} from './ids';
import {connectInlineEdit, inlineEditLabels, type BaftInlineSave} from '../shared/fields/inline-edit';
export type {BaftInlineSave} from '../shared/fields/inline-edit';

export const BaftInlineEdit = defineComponent({name: 'BaftInlineEdit',
  props: {label: {type: String, required: true}, value: {type: String, required: true},
    save: {type: Function as PropType<BaftInlineSave>, required: true}, required: Boolean, disabled: Boolean,
    maxLength: Number, locale: {type: String, default: 'fa'}, errorMessage: String},
  setup(p) {
    const {id, anchor} = useBaftId(), root = shallowRef<HTMLElement | null>(null);
    let dispose: (() => void) | undefined;
    onMounted(() => {dispose = connectInlineEdit(root.value!, () => ({value: p.value, save: p.save, required: p.required,
      disabled: p.disabled, locale: p.locale, errorMessage: p.errorMessage}));});
    onBeforeUnmount(() => dispose?.());
    return () => {
      const t = inlineEditLabels(p.label, p.locale);
      return h('div', {ref: root, class: 'bf-inline-edit', lang: p.locale, ...anchor}, [
        h('strong', p.label),
        h('div', {class: 'bf-inline-edit__display', 'data-inline-display': ''}, [h('bdi', {class: 'bf-inline-edit__value'}, p.value || t.empty),
          h('button', {type: 'button', 'data-inline-trigger': '', disabled: p.disabled, 'aria-label': t.editName}, t.edit)]),
        h('div', {class: 'bf-inline-edit__editor', 'data-inline-editor': '', hidden: true}, [
          h('label', {class: 'bf-inline-edit__input-label', for: id}, p.label),
          h('input', {id, 'data-inline-input': '', dir: 'auto', maxlength: p.maxLength, 'aria-required': p.required || undefined}),
          h('p', {id: id + '-error', class: 'bf-inline-edit__error', 'data-inline-error': '', role: 'alert', hidden: true}),
          h('div', {class: 'bf-inline-edit__actions'}, [h('button', {type: 'button', 'data-inline-save': ''}, t.save),
            h('button', {type: 'button', 'data-inline-cancel': ''}, t.cancel)]),
          h('span', {class: 'bf-inline-edit__status', 'data-inline-status': '', role: 'status'}),
        ]),
      ]);
    };
  },
});
