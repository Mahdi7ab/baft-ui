import {defineComponent, h, onBeforeUnmount, ref, watch} from 'vue';
import {useBaftId} from './ids';
import {copyText} from '../shared/clipboard';
import {copyFieldLabels, selectCopyField} from '../shared/copy-field';

export const BaftCopyField = defineComponent({name: 'BaftCopyField',
  props: {label: {type: String, required: true}, value: {type: String, required: true},
    locale: {type: String, default: 'fa'}, copyLabel: String},
  setup(p) {
    const {id, anchor} = useBaftId(), input = ref<HTMLInputElement | null>(null);
    const status = ref(''), pending = ref(false);
    let request = 0;
    watch([() => p.value, () => p.locale], () => {request++; status.value = ''; pending.value = false;}, {flush: 'sync'});
    onBeforeUnmount(() => {request++;});
    async function copy() {
      if (pending.value) return;
      const origin = input.value?.ownerDocument.activeElement ?? null;
      const token = ++request; pending.value = true; status.value = '';
      const success = await copyText(p.value);
      if (token !== request) return;
      const selected = !success && selectCopyField(input.value, origin);
      pending.value = false; const t = copyFieldLabels(p.locale); status.value = success ? t.copied : selected ? t.selected : t.manual;
    }
    return () => h('div', {...anchor, class: 'bf-copy-field'}, [h('label', {for: id}, p.label),
      h('div', {class: 'bf-copy-field__control'}, [h('input', {ref: input, id, value: p.value, readonly: true, dir: 'auto'}),
        h('button', {type: 'button', 'aria-label': `${p.copyLabel || copyFieldLabels(p.locale).copy} · ${p.label}`,
          'aria-busy': pending.value || undefined, 'aria-disabled': pending.value || undefined, onClick: copy},
          p.copyLabel || copyFieldLabels(p.locale).copy)]),
      h('span', {class: 'bf-copy-field__status', role: 'status'}, status.value)]);
  },
});
