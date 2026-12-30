import {defineComponent, h} from 'vue';
import {BaftParetoChart, BaftGanttChart, type BaftParetoItem, type BaftGanttTask} from '../../vue';

export function scheduleChartDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const paretoTitle = english ? 'Reasons for order delays' : 'علت‌های تأخیر سفارش';
  const ganttTitle = english ? 'Order preparation schedule' : 'برنامهٔ آماده‌سازی سفارش';
  const items: BaftParetoItem[] = [
    {label: english ? 'Preparation' : 'آماده‌سازی', value: 42}, {label: english ? 'Shipping' : 'ارسال', value: 28},
    {label: english ? 'Payment' : 'پرداخت', value: 16}, {label: english ? 'Other' : 'سایر', value: 9},
  ];
  const tasks: BaftGanttTask[] = [
    {id: 'review', label: english ? 'Review' : 'بررسی', start: '2026-05-02', end: '2026-05-04', progress: 100},
    {id: 'pack', label: english ? 'Packing' : 'بسته‌بندی', start: '2026-05-04', end: '2026-05-08', progress: 50},
    {id: 'ship', label: english ? 'Shipping' : 'ارسال', start: '2026-05-09', end: '2026-05-10', progress: 0},
  ];
  const code = (component: string, type: string, prop: string, data: unknown, title: string) => `<script setup lang="ts">
import {${component}, type ${type}} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const ${prop}: ${type}[] = ${JSON.stringify(data, null, 2)};
</script>

<template>
  <div lang="${lang}" dir="${dir}"><${component} label="${title}" locale="${lang}" :${prop}="${prop}" /></div>
</template>`;
  return {
    'pareto-chart': {component: defineComponent({name: 'ParetoChartDemo', setup: () => () =>
      h('div', {lang, dir, 'data-example': 'pareto-chart'}, [h(BaftParetoChart, {label: paretoTitle, locale: lang, items})])}),
      code: code('BaftParetoChart', 'BaftParetoItem', 'items', items, paretoTitle)},
    'gantt-chart': {component: defineComponent({name: 'GanttChartDemo', setup: () => () =>
      h('div', {lang, dir, 'data-example': 'gantt-chart'}, [h(BaftGanttChart, {label: ganttTitle, locale: lang, tasks})])}),
      code: code('BaftGanttChart', 'BaftGanttTask', 'tasks', tasks, ganttTitle)},
  };
}
