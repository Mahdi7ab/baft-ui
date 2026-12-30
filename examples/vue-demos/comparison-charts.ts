import {defineComponent, h} from 'vue';
import {BaftFunnelChart, BaftBulletChart, type BaftFunnelStage, type BaftBulletBand} from '../../vue';

export function comparisonChartDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const funnelLabel = english ? 'Order conversion funnel' : 'قیف تبدیل سفارش';
  const bulletLabel = english ? 'Delivery performance' : 'عملکرد تحویل';
  const stages: BaftFunnelStage[] = [
    {label: english ? 'Visitors' : 'بازدیدکنندگان', value: 1200}, {label: english ? 'Product views' : 'مشاهده محصول', value: 820},
    {label: english ? 'Checkout' : 'تسویه حساب', value: 310}, {label: english ? 'Orders' : 'سفارش', value: 240},
  ];
  const bands: BaftBulletBand[] = [
    {label: english ? 'Low' : 'ضعیف', end: 40, tone: 'low'},
    {label: english ? 'Fair' : 'متوسط', end: 70, tone: 'medium'},
    {label: english ? 'Good' : 'خوب', end: 100, tone: 'high'},
  ];
  return {
    'funnel-chart': {
      component: defineComponent({name: 'FunnelChartDemo', setup: () => () =>
        h('div', {dir, lang}, [h(BaftFunnelChart, {label: funnelLabel, locale: lang, stages})])}),
      code: `<script setup lang="ts">
import {BaftFunnelChart, type BaftFunnelStage} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const stages: BaftFunnelStage[] = ${JSON.stringify(stages, null, 2)};
</script>

<template>
  <div dir="${dir}" lang="${lang}">
    <BaftFunnelChart :stages="stages" label="${funnelLabel}" locale="${lang}" />
  </div>
</template>`,
    },
    'bullet-chart': {
      component: defineComponent({name: 'BulletChartDemo', setup: () => () =>
        h('div', {dir, lang}, [h(BaftBulletChart, {label: bulletLabel, locale: lang, value: 72, target: 80, bands})])}),
      code: `<script setup lang="ts">
import {BaftBulletChart, type BaftBulletBand} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const bands: BaftBulletBand[] = ${JSON.stringify(bands, null, 2)};
</script>

<template>
  <div dir="${dir}" lang="${lang}">
    <BaftBulletChart label="${bulletLabel}" locale="${lang}" :value="72" :target="80" :bands="bands" />
  </div>
</template>`,
    },
  };
}
