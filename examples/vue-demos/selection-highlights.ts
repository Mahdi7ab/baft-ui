import {defineComponent, h, ref} from 'vue';
import {BaftBulkActionBar, BaftTextHighlight} from '../../vue';

function source(lang: string, dir: string, imports: string, body: string, script = '') {
  return `<script setup lang="ts">
import {${imports}} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';${script ? `\n${script}` : ''}
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    ${body}
  </div>
</template>`;
}
export function textHighlightDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const text = english ? 'Order shipping status' : 'وضعیت ارسال سفارش', query = english ? 'shipping' : 'ارسال';
  return {
    component: defineComponent({setup: () => () => h('div', {dir, lang}, [h(BaftTextHighlight, {text, query})])}),
    code: source(lang, dir, 'BaftTextHighlight', `<BaftTextHighlight text="${text}" query="${query}" />`),
  };
}
export function bulkActionBarDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const archive = english ? 'Archive' : 'بایگانی', done = english ? 'Archive requested' : 'درخواست بایگانی ثبت شد';
  const actions = [{id: 'archive', label: archive, tone: 'primary' as const}];
  return {
    component: defineComponent({setup() {
      const count = ref(2), message = ref('');
      return () => h('div', {dir, lang}, [
        h(BaftBulkActionBar, {selectedCount: count.value, totalCount: 5, actions, locale: lang,
          onAction: () => {message.value = done;}, onClear: () => {count.value = 0; message.value = '';}}),
        message.value && h('p', {role: 'status'}, message.value),
      ]);
    }}),
    code: source(lang, dir, 'BaftBulkActionBar', `<BaftBulkActionBar :selected-count="count" :total-count="5" :actions="actions"
      locale="${lang}" @action="message = '${done}'" @clear="count = 0; message = ''" />
    <p v-if="message" role="status">{{ message }}</p>`,
    `import {ref} from 'vue';
const count = ref(2);
const message = ref('');
const actions = [{id: 'archive', label: '${archive}', tone: 'primary' as const}];`),
  };
}
