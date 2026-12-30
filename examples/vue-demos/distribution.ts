import {defineComponent, h} from 'vue';
import {BaftHistogramChart, BaftBoxPlot, type BaftBoxSummary} from '../../vue';

export function distributionDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const histogram = english ? 'Delivery time distribution' : 'توزیع زمان تحویل';
  const box = english ? 'Delivery time summary' : 'خلاصهٔ زمان تحویل';
  const values = [8, 9, 10, 10, 11, 12, 13, 14, 14, 15, 17, 18, 21, 23, 26];
  const summary: BaftBoxSummary = {min: 8, q1: 11, median: 14, q3: 18, max: 23, outliers: [26]};
  const source = (component: string, label: string, declaration: string, binding: string) => `<script setup lang="ts">
import {${component}${component === 'BaftBoxPlot' ? ', type BaftBoxSummary' : ''}} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
${declaration}
</script>

<template>
  <div lang="${lang}" dir="${dir}"><${component} label="${label}" locale="${lang}" ${binding} /></div>
</template>`;
  return {
    'histogram-chart': {component: defineComponent({setup: () => () => h('div', {dir, lang}, [h(BaftHistogramChart, {label: histogram, locale: lang, values, binCount: 5})])}),
      code: source('BaftHistogramChart', histogram, `const values = ${JSON.stringify(values)};`, ':values="values" :bin-count="5"')},
    'box-plot': {component: defineComponent({setup: () => () => h('div', {dir, lang}, [h(BaftBoxPlot, {label: box, locale: lang, summary})])}),
      code: source('BaftBoxPlot', box, `const summary: BaftBoxSummary = ${JSON.stringify(summary)};`, ':summary="summary"')},
  };
}
