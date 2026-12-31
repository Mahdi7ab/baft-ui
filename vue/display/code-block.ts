import {defineComponent, h, onBeforeUnmount, ref, watch} from 'vue';
import {codeBlockLabels, copyCode} from '../../shared/code-block';

export const BaftCodeBlock = defineComponent({
  name: 'BaftCodeBlock',
  props: {code: {type: String, required: true}, language: String, label: String, locale: {type: String, default: 'fa'},
    lineNumbers: {type: Boolean, default: true}, copyable: {type: Boolean, default: true}},
  setup(props) {
    const wrap = ref(false), status = ref<'idle' | 'copying' | 'copied' | 'failed'>('idle');
    let request = 0;
    watch([() => props.code, () => props.locale, () => props.copyable], () => {request++; status.value = 'idle';}, {flush: 'sync'});
    onBeforeUnmount(() => {request++;});
    async function copy() {
      if (!props.copyable || status.value === 'copying') return;
      const token = ++request; status.value = 'copying';
      const success = await copyCode(props.code);
      if (token === request) status.value = success ? 'copied' : 'failed';
    }
    return () => {
      const t = codeBlockLabels(props.locale);
      return h('section', {class: 'bf-code-block', 'aria-label': props.label || t.code}, [
        h('header', {class: 'bf-code-header'}, [h('span', [props.label || t.code, props.language ? h('small', props.language) : null]),
          h('div', {class: 'bf-code-actions'}, [h('button', {type: 'button', 'aria-pressed': wrap.value, onClick: () => { wrap.value = !wrap.value; }}, t.wrap),
            props.copyable ? h('button', {type: 'button', 'aria-disabled': status.value === 'copying' || undefined,
              'aria-busy': status.value === 'copying' || undefined, onClick: copy}, t.copy) : null])]),
        h('pre', {class: 'bf-code-content', dir: 'ltr', tabindex: 0, 'data-wrap': wrap.value || undefined}, [h('code', props.code.split('\n').map((line, i) =>
          h('span', {class: 'bf-code-line', key: i}, [props.lineNumbers ? h('span', {class: 'bf-code-number', 'aria-hidden': 'true'}, String(i + 1)) : null,
            h('span', {class: 'bf-code-text'}, line || '\u200b')])))]),
        h('span', {class: 'bf-code-status', role: 'status', 'aria-atomic': 'true'}, status.value === 'idle' ? '' : t[status.value]),
        status.value === 'failed' ? h('textarea', {class: 'bf-code-fallback', readonly: true, dir: 'ltr', rows: 6,
          'aria-label': t.source, value: props.code}) : null,
      ]);
    };
  },
});
