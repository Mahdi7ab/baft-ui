import {defineComponent, h, ref} from 'vue';
import {BaftSlopeChart, type BaftSlopeSeries} from '../../vue/display';
import {BaftSyncStatus} from '../../vue/feedback';

export function slopeChartDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const label = english ? 'Orders by region' : 'سفارش‌ها به تفکیک منطقه';
  const periods: readonly [string, string] = english ? ['Last month', 'This month'] : ['ماه قبل', 'این ماه'];
  const series: readonly BaftSlopeSeries[] = [
    {label: english ? 'North' : 'شمال', start: 32, end: 48},
    {label: english ? 'South' : 'جنوب', start: 42, end: 35},
    {label: english ? 'West' : 'غرب', start: 25, end: 37},
  ];
  return {
    component: defineComponent({name: 'SlopeChartDemo', setup: () => () =>
      h('div', {dir, lang}, [h(BaftSlopeChart, {label, periods, series, locale: lang})])}),
    code: `<script setup lang="ts">
import {BaftSlopeChart, type BaftSlopeSeries} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const periods = ${JSON.stringify(periods)} as const;
const series: readonly BaftSlopeSeries[] = ${JSON.stringify(series, null, 2)};
</script>

<template>
  <div dir="${dir}" lang="${lang}">
    <BaftSlopeChart label="${label}" locale="${lang}" :periods="periods" :series="series" />
  </div>
</template>`,
  };
}

export function syncStatusDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const label = english ? 'Order data' : 'داده‌های سفارش';
  const now = Date.parse('2026-03-25T12:00:00Z');
  return {
    component: defineComponent({name: 'SyncStatusDemo', setup() {
      const last = ref(now - 7200000);
      return () => h('div', {dir, lang}, [h(BaftSyncStatus, {label, locale: lang, state: 'synced', now,
        lastSyncedAt: last.value, staleAfterMs: 3600000, announce: true, retryable: true, onRetry: () => {last.value = now;}})]);
    }}),
    code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftSyncStatus} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const now = Date.parse('2026-03-25T12:00:00Z');
const last = ref(now - 7200000);
</script>

<template>
  <div dir="${dir}" lang="${lang}">
    <BaftSyncStatus label="${label}" locale="${lang}" state="synced" :now="now"
      :last-synced-at="last" :stale-after-ms="3600000" announce retryable @retry="last = now" />
  </div>
</template>`,
  };
}
