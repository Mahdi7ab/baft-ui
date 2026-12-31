import {defineComponent, h} from 'vue';
import {BaftCopyField, BaftImageCompare} from '../../vue';

function source(lang: string, dir: string, component: string, template: string, script = '') {
  return `<script setup lang="ts">
import {${component}} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';${script ? `\n\n${script}` : ''}
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    ${template}
  </div>
</template>`;
}

export function imageCompareDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const label = english ? 'Packaging comparison' : 'مقایسهٔ بسته‌بندی';
  const before = {src: './assets/gallery-art/parcel-before.svg', alt: english ? 'Open parcel' : 'بستهٔ باز', label: english ? 'Before' : 'قبل'};
  const after = {src: './assets/gallery-art/parcel.svg', alt: english ? 'Sealed parcel' : 'بستهٔ مهروموم‌شده', label: english ? 'After' : 'بعد'};
  return {
    component: defineComponent({setup: () => () => h('div', {dir, lang}, [h(BaftImageCompare, {label, before, after, locale: lang})])}),
    code: source(lang, dir, 'BaftImageCompare', `<BaftImageCompare label="${label}" locale="${lang}" :before="before" :after="after" />`,
      `const before = ${JSON.stringify(before)};\nconst after = ${JSON.stringify(after)};`),
  };
}

export function copyFieldDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const label = english ? 'Order ID' : 'شناسهٔ سفارش';
  return {
    component: defineComponent({setup: () => () => h('div', {dir, lang}, [h(BaftCopyField, {label, value: 'ORD-1042', locale: lang})])}),
    code: source(lang, dir, 'BaftCopyField', `<BaftCopyField label="${label}" value="ORD-1042" locale="${lang}" />`),
  };
}
