import {defineComponent, h} from 'vue';
import {BaftScatterPlot, BaftComparisonTable, type BaftScatterPoint, type BaftComparisonColumn, type BaftComparisonRow} from '../../vue';

export function discoveryDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const scatterTitle = english ? 'Delivery time and distance' : 'نمودار زمان و مسافت تحویل';
  const xLabel = english ? 'Distance (km)' : 'مسافت (کیلومتر)', yLabel = english ? 'Time (minutes)' : 'زمان (دقیقه)';
  const comparisonTitle = english ? 'Plan comparison' : 'مقایسهٔ طرح‌ها';
  const points: BaftScatterPoint[] = [{x: 2, y: 12}, {x: 4, y: 19}, {x: 6, y: 17}, {x: 8, y: 28}, {x: 10, y: 31}];
  const columns: BaftComparisonColumn[] = [{id: 'basic', label: english ? 'Basic' : 'پایه'},
    {id: 'pro', label: english ? 'Pro' : 'حرفه‌ای'}, {id: 'team', label: english ? 'Team' : 'تیمی'}];
  const rows: BaftComparisonRow[] = [{id: 'storage', label: english ? 'Storage' : 'فضای ذخیره‌سازی', values: {basic: '10 GB', pro: '100 GB', team: '500 GB'}},
    {id: 'support', label: english ? 'Priority support' : 'پشتیبانی ویژه', values: {basic: false, pro: true, team: true}}];
  const source = (component: string, types: string, declaration: string, template: string) => `<script setup lang="ts">
import {${component}, ${types}} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
${declaration}
</script>

<template>
  <div dir="${dir}" lang="${lang}">${template}</div>
</template>`;
  return {
    'scatter-plot': {component: defineComponent({name: 'ScatterPlotDemo', setup: () => () => h('div', {dir, lang, 'data-example': 'scatter-plot'},
      [h(BaftScatterPlot, {label: scatterTitle, locale: lang, xLabel, yLabel, points})])}),
      code: source('BaftScatterPlot', 'type BaftScatterPoint', `const points: BaftScatterPoint[] = ${JSON.stringify(points)};`,
        `<BaftScatterPlot label="${scatterTitle}" locale="${lang}" x-label="${xLabel}" y-label="${yLabel}" :points="points" />`)},
    'comparison-table': {component: defineComponent({name: 'ComparisonTableDemo', setup: () => () => h('div', {dir, lang, 'data-example': 'comparison-table'},
      [h(BaftComparisonTable, {label: comparisonTitle, locale: lang, columns, rows})])}),
      code: source('BaftComparisonTable', 'type BaftComparisonColumn, type BaftComparisonRow',
        `const columns: BaftComparisonColumn[] = ${JSON.stringify(columns)};\nconst rows: BaftComparisonRow[] = ${JSON.stringify(rows)};`,
        `<BaftComparisonTable label="${comparisonTitle}" locale="${lang}" :columns="columns" :rows="rows" />`)},
  };
}
