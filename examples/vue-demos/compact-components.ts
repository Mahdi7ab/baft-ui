import {defineComponent, h, ref} from 'vue';
import {BaftCopyButton, BaftSparkline} from '../../vue/display';
import {BaftNumberStepper} from '../../vue/forms';

function source(component: string, lang: string, template: string, state = '') {
  return `<script setup lang="ts">
${state.includes('ref(') ? "import {ref} from 'vue';\n" : ''}import {${component}} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
${state}</script>

<template>
  <div lang="${lang}" dir="${lang === 'fa' ? 'rtl' : 'ltr'}">
    ${template}
  </div>
</template>`;
}

export function compactDisplayDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const visits = english ? 'Daily visits' : 'بازدید روزانه', copy = english ? 'Copy ID' : 'کپی شناسه';
  const values = [12, 16, null, 14, 21, 19, 26];
  return {
    sparkline: {
      component: defineComponent({name: 'SparklineDemo', setup: () => () => h('div', {dir, lang, 'data-example': 'sparkline'},
        [h(BaftSparkline, {label: visits, locale: lang, values})])}),
      code: source('BaftSparkline', lang, `<BaftSparkline label="${visits}" locale="${lang}" :values="values" />`, `const values = ${JSON.stringify(values)};\n`),
    },
    'copy-button': {
      component: defineComponent({name: 'CopyButtonDemo', setup: () => () => h('div', {dir, lang, 'data-example': 'copy-button'},
        [h(BaftCopyButton, {label: copy, locale: lang, text: 'ORD-1042'})])}),
      code: source('BaftCopyButton', lang, `<BaftCopyButton label="${copy}" locale="${lang}" text="ORD-1042" />`),
    },
  };
}

export function compactFormDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl', label = english ? 'Item quantity' : 'تعداد کالا';
  return {
    'number-stepper': {
      component: defineComponent({name: 'NumberStepperDemo', setup() {
        const value = ref(3);
        return () => h('div', {dir, lang, 'data-example': 'number-stepper'}, [h(BaftNumberStepper, {label, locale: lang,
          modelValue: value.value, min: 0, max: 10, 'onUpdate:modelValue': (next: number) => { value.value = next; }})]);
      }}),
      code: source('BaftNumberStepper', lang, `<BaftNumberStepper v-model="value" label="${label}" locale="${lang}" :min="0" :max="10" />`, 'const value = ref(3);\n'),
    },
  };
}
