import {defineComponent, h, ref} from 'vue';
import {BaftRangeSlider, BaftWaterfallChart, type BaftRangeSliderValue, type BaftWaterfallItem} from '../../vue';

export function rangeWaterfallDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const rangeLabel = english ? 'Price range' : 'بازهٔ قیمت';
  const chartLabel = english ? 'Stock movement' : 'تغییر موجودی';
  const items: BaftWaterfallItem[] = [
    {label: english ? 'Opening stock' : 'موجودی آغاز', value: 100, kind: 'total'},
    {label: english ? 'Received' : 'دریافت', value: 30},
    {label: english ? 'Shipped' : 'ارسال', value: -15},
    {label: english ? 'Closing stock' : 'موجودی پایان', value: 115, kind: 'total'},
  ];
  return {
    'range-slider': {
      component: defineComponent({name: 'RangeSliderDemo', setup() {
        const value = ref<BaftRangeSliderValue>({from: 20, to: 70});
        return () => h('div', {dir, lang}, [h(BaftRangeSlider, {label: rangeLabel, locale: lang, step: 5,
          modelValue: value.value, 'onUpdate:modelValue': (v: BaftRangeSliderValue) => {value.value = v;}}),
          h('p', {role: 'status'}, h('bdi', `${value.value.from} – ${value.value.to}`))]);
      }}),
      code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftRangeSlider, type BaftRangeSliderValue} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const value = ref<BaftRangeSliderValue>({from: 20, to: 70});
</script>

<template>
  <div dir="${dir}" lang="${lang}">
    <BaftRangeSlider v-model="value" label="${rangeLabel}" locale="${lang}" :step="5" />
    <p role="status"><bdi>{{ value.from }} – {{ value.to }}</bdi></p>
  </div>
</template>`,
    },
    'waterfall-chart': {
      component: defineComponent({name: 'WaterfallChartDemo', setup: () => () =>
        h('div', {dir, lang}, [h(BaftWaterfallChart, {label: chartLabel, locale: lang, items})])}),
      code: `<script setup lang="ts">
import {BaftWaterfallChart, type BaftWaterfallItem} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const items: BaftWaterfallItem[] = ${JSON.stringify(items, null, 2)};
</script>

<template>
  <div dir="${dir}" lang="${lang}">
    <BaftWaterfallChart :items="items" label="${chartLabel}" locale="${lang}" />
  </div>
</template>`,
    },
  };
}
