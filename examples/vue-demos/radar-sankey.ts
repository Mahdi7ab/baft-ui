import {defineComponent, h} from 'vue';
import {BaftRadarChart, BaftSankeyChart, type BaftRadarSeries, type BaftFlowNode, type BaftFlowLink} from '../../vue';

export function radarSankeyDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const radar = english ? 'Skill comparison' : 'مقایسهٔ مهارت‌ها', sankey = english ? 'Order flow' : 'جریان سفارش‌ها';
  const axes = english ? ['Design', 'Accuracy', 'Speed', 'Collaboration'] : ['طراحی', 'دقت', 'سرعت', 'همکاری'];
  const series: BaftRadarSeries[] = [{label: english ? 'Team A' : 'تیم الف', values: [85, 70, 80, 75]},
    {label: english ? 'Team B' : 'تیم ب', values: [65, 90, 70, 85]}];
  const sources: BaftFlowNode[] = [{id: 'web', label: english ? 'Web' : 'وب'}, {id: 'store', label: english ? 'Store' : 'فروشگاه'}];
  const targets: BaftFlowNode[] = [{id: 'ship', label: english ? 'Shipping' : 'ارسال'}, {id: 'pickup', label: english ? 'Pickup' : 'دریافت حضوری'}];
  const links: BaftFlowLink[] = [{source: 'web', target: 'ship', value: 45}, {source: 'web', target: 'pickup', value: 15},
    {source: 'store', target: 'ship', value: 10}, {source: 'store', target: 'pickup', value: 30}];
  return {
    'radar-chart': {
      component: defineComponent({setup: () => () => h('div', {dir, lang, 'data-example': 'radar-chart'}, [
        h(BaftRadarChart, {label: radar, locale: lang, dir, axes, series}),
      ])}),
      code: `<script setup lang="ts">
import {BaftRadarChart, type BaftRadarSeries} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const axes = ${JSON.stringify(axes, null, 2)}
const series: BaftRadarSeries[] = ${JSON.stringify(series, null, 2)}
</script>
<template>
  <BaftRadarChart label="${radar}" locale="${lang}" dir="${dir}" :axes="axes" :series="series" />
</template>`,
    },
    'sankey-chart': {
      component: defineComponent({setup: () => () => h('div', {dir, lang, 'data-example': 'sankey-chart'}, [
        h(BaftSankeyChart, {label: sankey, locale: lang, dir, sources, targets, links}),
      ])}),
      code: `<script setup lang="ts">
import {BaftSankeyChart, type BaftFlowNode, type BaftFlowLink} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const sources: BaftFlowNode[] = ${JSON.stringify(sources, null, 2)}
const targets: BaftFlowNode[] = ${JSON.stringify(targets, null, 2)}
const links: BaftFlowLink[] = ${JSON.stringify(links, null, 2)}
</script>
<template>
  <BaftSankeyChart label="${sankey}" locale="${lang}" dir="${dir}" :sources="sources" :targets="targets" :links="links" />
</template>`,
    },
  };
}
