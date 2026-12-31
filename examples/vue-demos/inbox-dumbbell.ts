import {defineComponent, h, ref} from 'vue';
import {BaftDumbbellChart, type BaftDumbbellPoint} from '../../vue/display';
import {BaftNotificationInbox, type BaftInboxItem} from '../../vue/feedback';

export function dumbbellChartDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const label = english ? 'Orders by region' : 'سفارش‌ها به تفکیک منطقه';
  const fromLabel = english ? 'Last month' : 'ماه قبل', toLabel = english ? 'This month' : 'این ماه';
  const points: readonly BaftDumbbellPoint[] = [
    {label: english ? 'North' : 'شمال', from: 32, to: 48},
    {label: english ? 'South' : 'جنوب', from: 42, to: 35},
    {label: english ? 'West' : 'غرب', from: 25, to: 37},
  ];
  return {
    component: defineComponent({name: 'DumbbellChartDemo', setup: () => () => h('div', {dir, lang}, [
      h(BaftDumbbellChart, {label, fromLabel, toLabel, points, locale: lang}),
    ])}),
    code: `<script setup lang="ts">
import {BaftDumbbellChart, type BaftDumbbellPoint} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const points: readonly BaftDumbbellPoint[] = ${JSON.stringify(points, null, 2)};
</script>

<template>
  <div dir="${dir}" lang="${lang}">
    <BaftDumbbellChart label="${label}" from-label="${fromLabel}" to-label="${toLabel}" locale="${lang}" :points="points" />
  </div>
</template>`,
  };
}

export function notificationInboxDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const label = english ? 'Recent notifications' : 'اعلان‌های اخیر';
  const initial: readonly BaftInboxItem[] = [
    {id: '1', title: english ? 'Order ready' : 'سفارش آماده است', description: english ? 'Order 1042 is ready for pickup.' : 'سفارش ۱۰۴۲ آمادهٔ تحویل است.', read: false, createdAt: 1774432800000},
    {id: '2', title: english ? 'Stock updated' : 'موجودی به‌روز شد', read: false, createdAt: 1774429200000},
    {id: '3', title: english ? 'Report exported' : 'گزارش خروجی گرفته شد', read: true, createdAt: 1774425600000},
  ];
  return {
    component: defineComponent({name: 'NotificationInboxDemo', setup() {
      const items = ref(initial);
      function update({ids, read}: {ids: readonly string[]; read: boolean}) {
        items.value = items.value.map(item => ids.includes(item.id) ? {...item, read} : item);
      }
      return () => h('div', {lang, dir}, [h(BaftNotificationInbox, {label, locale: lang, now: 1774440000000,
        items: items.value, onReadChange: update})]);
    }}),
    code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftNotificationInbox, type BaftInboxItem} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const items = ref<readonly BaftInboxItem[]>(${JSON.stringify(initial, null, 2)});
function update({ids, read}: {ids: readonly string[]; read: boolean}) {
  items.value = items.value.map(item => ids.includes(item.id) ? {...item, read} : item);
}
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftNotificationInbox label="${label}" locale="${lang}" :now="1774440000000" :items="items" @read-change="update" />
  </div>
</template>`,
  };
}
