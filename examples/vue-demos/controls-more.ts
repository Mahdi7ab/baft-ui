import {defineComponent, h, ref, type VNodeChild} from 'vue';
import {BaftAlert, BaftSegmentedControl, BaftTagInput, BaftTooltip} from '../../vue/extra';
import {bilingualDemos} from './bilingual';

const demos = bilingualDemos(english => {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const t = (en: string, fa: string) => english ? en : fa;
  const period = t('Report period', 'بازهٔ گزارش'), keywords = t('Keywords', 'کلیدواژه‌ها');
  const tooltipLabel = t('About delivery time', 'دربارهٔ زمان تحویل');
  const tooltipText = t('Estimated arrival at the destination.', 'زمان تقریبی رسیدن به مقصد.');
  const title = t('Shipping delayed', 'ارسال با تأخیر'), message = t('The carrier will update the estimate.', 'زمان تخمینی توسط پیک به‌روز می‌شود.');
  const options = [{value: 'day', label: t('Day', 'روز')}, {value: 'week', label: t('Week', 'هفته')}];
  const wrapper = (id: string, children: VNodeChild[]) => h('div', {...(id === 'alert' ? {lang, dir} : {dir, lang}), 'data-example': id}, children);
  const code = (component: string, template: string, setup = '') => `<script setup lang="ts">
import {${component}} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
${setup}
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    ${template}
  </div>
</template>`;
  return {
    'segmented-control': {component: defineComponent({setup() {
      const value = ref('day');
      return () => wrapper('segmented-control', [h(BaftSegmentedControl, {label: period, options, modelValue: value.value,
        'onUpdate:modelValue': (v: string) => { value.value = v; }})]);
    }}), code: code('BaftSegmentedControl', `<BaftSegmentedControl label="${period}" :options="options" v-model="value" />`,
      `import {ref} from 'vue'\nconst value = ref('day')\nconst options = ${JSON.stringify(options)}`)},
    'tag-input': {component: defineComponent({setup() {
      const value = ref([t('Shipping', 'ارسال')]);
      return () => wrapper('tag-input', [h(BaftTagInput, {label: keywords, locale: lang, modelValue: value.value,
        'onUpdate:modelValue': (v: string[]) => { value.value = v; }})]);
    }}), code: code('BaftTagInput', `<BaftTagInput label="${keywords}" locale="${lang}" v-model="value" />`,
      `import {ref} from 'vue'\nconst value = ref([${JSON.stringify(t('Shipping', 'ارسال'))}])`)},
    tooltip: {component: defineComponent({setup: () => () => wrapper('tooltip', [h(BaftTooltip, {label: tooltipLabel, text: tooltipText})])}),
      code: code('BaftTooltip', `<BaftTooltip label="${tooltipLabel}" text="${tooltipText}" />`)},
    alert: {component: defineComponent({setup() {
      const visible = ref(true);
      return () => wrapper('alert', [visible.value ? h(BaftAlert, {title, message, tone: 'warning', dismissible: true,
        dismissLabel: t('Close', 'بستن'), onDismiss: () => { visible.value = false; }}) : null]);
    }}), code: code('BaftAlert', `<BaftAlert v-if="visible" title="${title}" message="${message}" tone="warning" dismissible
      dismiss-label="${t('Close', 'بستن')}" @dismiss="visible = false" />`, `import {ref} from 'vue'\nconst visible = ref(true)`)},
  };
});

export function moreDemo(id: keyof typeof demos, english: boolean) {
  return english ? demos[id].english : demos[id];
}
