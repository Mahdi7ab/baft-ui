import {defineComponent, h} from 'vue';
import {BaftPivotTable, BaftDivergingBarChart, type BaftPivotRecord, type BaftDivergingBar} from '../../vue';

export function pivotDivergingDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const pivotLabel = english ? 'Orders by channel' : 'سفارش‌ها بر اساس کانال';
  const chartLabel = english ? 'Change in orders' : 'تغییر سفارش‌ها';
  const records: BaftPivotRecord[] = [
    {row: english ? 'North' : 'شمال', column: english ? 'Web' : 'وب', value: 24},
    {row: english ? 'North' : 'شمال', column: english ? 'Store' : 'فروشگاه', value: 12},
    {row: english ? 'South' : 'جنوب', column: english ? 'Web' : 'وب', value: 18},
    {row: english ? 'South' : 'جنوب', column: english ? 'Web' : 'وب', value: 4},
  ];
  const values: BaftDivergingBar[] = [{label: english ? 'Web' : 'وب', value: 24},
    {label: english ? 'Store' : 'فروشگاه', value: -12}, {label: english ? 'Phone' : 'تلفن', value: 0}];
  return {
    'pivot-table': {
      component: defineComponent({setup: () => () => h('div', {dir, lang}, [h(BaftPivotTable as any, {label: pivotLabel, locale: lang, dir, records})])}),
      code: `<script setup lang="ts">
import {BaftPivotTable, type BaftPivotRecord} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const records: BaftPivotRecord[] = ${JSON.stringify(records, null, 2)}
</script>
<template>
  <BaftPivotTable label="${pivotLabel}" locale="${lang}" dir="${dir}" :records="records" />
</template>`,
    },
    'diverging-bar-chart': {
      component: defineComponent({setup: () => () => h('div', {dir, lang}, [h(BaftDivergingBarChart as any, {label: chartLabel, locale: lang, dir, values})])}),
      code: `<script setup lang="ts">
import {BaftDivergingBarChart, type BaftDivergingBar} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const values: BaftDivergingBar[] = ${JSON.stringify(values, null, 2)}
</script>
<template>
  <BaftDivergingBarChart label="${chartLabel}" locale="${lang}" dir="${dir}" :values="values" />
</template>`,
    },
  };
}
