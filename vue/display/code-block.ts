import {defineComponent, h, ref} from 'vue';
import {codeBlockLabels, copyCode} from '../../shared/code-block';

export const BaftCodeBlock = defineComponent({
  name: 'BaftCodeBlock',
  props: {code: {type: String, required: true}, language: String, label: String, locale: {type: String, default: 'fa'},
    lineNumbers: {type: Boolean, default: true}, copyable: {type: Boolean, default: true}},
  setup(props) {
    const wrap = ref(false), status = ref('');
    return () => {
      const t = codeBlockLabels(props.locale);
      return h('section', {class: 'bf-code-block', 'aria-label': props.label || t.code}, [
        h('header', {class: 'bf-code-header'}, [h('span', [props.label || t.code, props.language ? h('small', props.language) : null]),
          h('div', {class: 'bf-code-actions'}, [h('button', {type: 'button', 'aria-pressed': wrap.value, onClick: () => { wrap.value = !wrap.value; }}, t.wrap),
            props.copyable ? h('button', {type: 'button', onClick: async () => { status.value = await copyCode(props.code) ? t.copied : t.failed; }}, t.copy) : null])]),
        h('pre', {class: 'bf-code-content', dir: 'ltr', tabindex: 0, 'data-wrap': wrap.value || undefined}, [h('code', props.code.split('\n').map((line, i) =>
          h('span', {class: 'bf-code-line', key: i}, [props.lineNumbers ? h('span', {class: 'bf-code-number', 'aria-hidden': 'true'}, String(i + 1)) : null,
            h('span', {class: 'bf-code-text'}, line || '\u200b')])))]),
        h('span', {class: 'bf-code-status', role: 'status'}, status.value),
      ]);
    };
  },
});
