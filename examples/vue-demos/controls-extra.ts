import {defineComponent, h, ref, type VNodeChild} from 'vue';
import {BaftPagination, BaftProgressRing, BaftSlider, BaftSwitch} from '../../vue/controls';
import {bilingualDemos} from './bilingual';

export const demos = bilingualDemos(english => {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const t = (en: string, fa: string) => english ? en : fa;
  const demo = (id: string, render: () => VNodeChild) => defineComponent({name: `${id}Demo`,
    setup() { return () => h('div', {lang, dir, 'data-example': id}, [render()]); }});
  const code = (component: string, markup: string, initial: string) => `<script setup lang="ts">
import {ref} from 'vue';
import {${component}} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const value = ref(${initial});
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    ${markup}
  </div>
</template>`;
  const switchLabel = t('Status notifications', 'اعلان تغییر وضعیت');
  const sliderLabel = t('Brightness', 'درصد روشنایی');
  const pageLabel = t('Results pages', 'صفحهٔ نتایج');
  const ringLabel = t('Sync progress', 'پیشرفت همگام‌سازی');
  const locale = english ? ' locale="en"' : '';
  return {
    switch: {component: defineComponent({setup() {
      const value = ref(false);
      return () => h('div', {lang, dir, 'data-example': 'switch'}, [h(BaftSwitch, {label: switchLabel, modelValue: value.value,
        'onUpdate:modelValue': (v: boolean) => { value.value = v; }})]);
    }}), code: code('BaftSwitch', `<BaftSwitch label="${switchLabel}" v-model="value" />`, 'false')},
    slider: {component: defineComponent({setup() {
      const value = ref(35);
      return () => h('div', {lang, dir, 'data-example': 'slider'}, [h(BaftSlider, {label: sliderLabel, locale: lang,
        modelValue: value.value, step: 5, 'onUpdate:modelValue': (v: number) => { value.value = v; }})]);
    }}), code: code('BaftSlider', `<BaftSlider label="${sliderLabel}"${locale} v-model="value" :step="5" />`, '35')},
    pagination: {component: defineComponent({setup() {
      const value = ref(5);
      return () => h('div', {lang, dir, 'data-example': 'pagination'}, [h(BaftPagination, {label: pageLabel, locale: lang,
        page: value.value, totalPages: 20, onPageChange: (v: number) => { value.value = v; }})]);
    }}), code: code('BaftPagination', `<BaftPagination label="${pageLabel}"${locale} :page="value" :total-pages="20" @page-change="value = $event" />`, '5')},
    'progress-ring': {component: defineComponent({setup() {
      const value = ref(65);
      return () => h('div', {lang, dir, 'data-example': 'progress-ring'}, [h(BaftProgressRing, {label: ringLabel, locale: lang, value: value.value}),
        h('button', {type: 'button', class: 'bf-button', onClick: () => { value.value = value.value >= 100 ? 0 : value.value + 5; }}, t('Advance', 'افزایش پیشرفت'))]);
    }}), code: code('BaftProgressRing', `<BaftProgressRing label="${ringLabel}"${locale} :value="value" />
    <button type="button" class="bf-button" @click="value = value >= 100 ? 0 : value + 5">${t('Advance', 'افزایش پیشرفت')}</button>`, '65')},
  };
});

export function extraDemo(id: keyof typeof demos, english: boolean) {
  return english ? demos[id].english : demos[id];
}
