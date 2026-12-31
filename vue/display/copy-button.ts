import {defineComponent, h, onBeforeUnmount, ref, watch} from 'vue';
import {copyButtonLabels, copyText} from '../../shared/clipboard';

export const BaftCopyButton = defineComponent({
  name: 'BaftCopyButton',
  props: {text: {type: String, required: true}, label: String, locale: {type: String, default: 'fa'}, disabled: Boolean},
  setup: p => {
    const status = ref<'idle' | 'copied' | 'failed'>('idle'), pending = ref(false);
    let request = 0;
    watch([() => p.text, () => p.locale], () => {request++; pending.value = false; status.value = 'idle';}, {flush: 'sync'});
    onBeforeUnmount(() => {request++;});
    async function copy() {
      if (p.disabled || pending.value) return;
      const token = ++request; pending.value = true; status.value = 'idle';
      const success = await copyText(p.text);
      if (token === request) {pending.value = false; status.value = success ? 'copied' : 'failed';}
    }
    return () => {
      const labels = copyButtonLabels(p.locale);
      return h('span', {class: 'bf-copy-control', lang: p.locale}, [
      h('button', {class: 'bf-copy-button', type: 'button', disabled: p.disabled, 'aria-busy': pending.value ? 'true' : undefined,
        'aria-disabled': pending.value ? 'true' : undefined, onClick: copy}, [
        h('svg', {viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false'}, [h('rect', {x: 8, y: 8, width: 12, height: 12, rx: 2}),
          h('path', {d: 'M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2'})]),
        p.label || labels.copy,
      ]), h('span', {class: 'bf-copy-status', role: 'status'}, status.value === 'idle' ? '' : status.value === 'copied' ? labels.copied : labels.failed + ' ' + labels.manual),
      status.value === 'failed' ? h('textarea', {class: 'bf-copy-fallback', readonly: true, dir: 'auto', rows: 3,
        'aria-label': labels.source, value: p.text, onFocus: (e: FocusEvent) => (e.currentTarget as HTMLTextAreaElement).select()}) : null,
    ]);};
  },
});
