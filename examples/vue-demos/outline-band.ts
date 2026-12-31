import {defineComponent, h, ref} from 'vue';
import {BaftPageOutline, type BaftOutlineItem, type BaftOutlineNavigation} from '../../vue/navigation';
import {BaftRangeBandChart, type BaftRangeBandPoint} from '../../vue/display';

export function pageOutlineDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const label = english ? 'On this page' : 'در این صفحه';
  const labels = english ? ['Overview', 'Setup', 'Configuration', 'Examples'] : ['نمای کلی', 'راه‌اندازی', 'پیکربندی', 'مثال‌ها'];
  const items: readonly BaftOutlineItem[] = labels.map((label, i) => ({id: `vue-outline-${lang}-${i}`, label, depth: [0, 0, 1, 0][i]}));
  const content = english ? 'Selected section content.' : 'محتوای بخش انتخاب‌شده.';
  return {
    component: defineComponent({name: 'PageOutlineDemo', setup() {
      const activeId = ref(items[0].id);
      function follow({id, event}: BaftOutlineNavigation) {
        event.preventDefault(); activeId.value = id; document.getElementById(id)?.focus();
      }
      return () => h('div', {dir, lang}, [h(BaftPageOutline, {label, locale: lang, items, activeId: activeId.value, onNavigate: follow}),
        ...items.map(item => h('section', {key: item.id}, [h('h3', {id: item.id, tabindex: -1}, item.label), h('p', content)]))]);
    }}),
    code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftPageOutline, type BaftOutlineItem, type BaftOutlineNavigation} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const items: readonly BaftOutlineItem[] = ${JSON.stringify(items, null, 2)};
const activeId = ref(items[0].id);
function follow({id, event}: BaftOutlineNavigation) {
  event.preventDefault();
  activeId.value = id;
  document.getElementById(id)?.focus();
}
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftPageOutline label="${label}" locale="${lang}" :items="items" :active-id="activeId" @navigate="follow" />
    <section v-for="item in items" :key="item.id">
      <h3 :id="item.id" tabindex="-1">{{ item.label }}</h3><p>${content}</p>
    </section>
  </div>
</template>`,
  };
}

export function rangeBandChartDemo(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const label = english ? 'Demand forecast' : 'پیش‌بینی تقاضا';
  const periods = english ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] : ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه'];
  const points: readonly BaftRangeBandPoint[] = periods.map((label, i) => ({label, low: [20, 24, null, 28, 32][i],
    high: [30, 38, null, 42, 46][i], value: [25, 31, null, 35, 40][i]}));
  return {
    component: defineComponent({name: 'RangeBandChartDemo', setup: () => () => h('div', {dir, lang}, [
      h(BaftRangeBandChart, {label, locale: lang, points}),
    ])}),
    code: `<script setup lang="ts">
import {BaftRangeBandChart, type BaftRangeBandPoint} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const points: readonly BaftRangeBandPoint[] = ${JSON.stringify(points, null, 2)};
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftRangeBandChart label="${label}" locale="${lang}" :points="points" />
  </div>
</template>`,
  };
}
