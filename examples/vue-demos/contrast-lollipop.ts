import {defineComponent, h} from 'vue';
import {BaftColorContrast, BaftLollipopChart, type BaftLollipopPoint} from '../../vue';

export function contrastLollipopDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const colorLabel = english ? 'Text contrast' : 'خوانایی متن';
  const sample = english ? 'Sample' : 'نمونه';
  const chartLabel = english ? 'Sales change by region' : 'تغییر فروش به تفکیک منطقه';
  const points: readonly BaftLollipopPoint[] = [
    {label: english ? 'North' : 'شمال', value: 24}, {label: english ? 'South' : 'جنوب', value: -12},
    {label: english ? 'West' : 'غرب', value: 0}, {label: english ? 'East' : 'شرق', value: 38},
  ];
  return {
    'color-contrast': {
      component: defineComponent({name: 'ColorContrastDemo', setup: () => () =>
        h('div', {dir, lang}, [h(BaftColorContrast, {label: colorLabel, foreground: '#1D4ED8', background: '#FFFFFF', sample, locale: lang})])}),
      code: `<script setup lang="ts">
import {BaftColorContrast} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
</script>

<template>
  <div dir="${dir}" lang="${lang}">
    <BaftColorContrast label="${colorLabel}" foreground="#1D4ED8" background="#FFFFFF" sample="${sample}" locale="${lang}" />
  </div>
</template>`,
    },
    'lollipop-chart': {
      component: defineComponent({name: 'LollipopChartDemo', setup: () => () =>
        h('div', {dir, lang}, [h(BaftLollipopChart, {label: chartLabel, points, locale: lang})])}),
      code: `<script setup lang="ts">
import {BaftLollipopChart, type BaftLollipopPoint} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const points: readonly BaftLollipopPoint[] = ${JSON.stringify(points, null, 2)};
</script>

<template>
  <div dir="${dir}" lang="${lang}">
    <BaftLollipopChart label="${chartLabel}" :points="points" locale="${lang}" />
  </div>
</template>`,
    },
  };
}
