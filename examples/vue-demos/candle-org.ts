import {defineComponent, h, ref} from 'vue';
import {BaftCandlestickChart, BaftOrgChart, type BaftCandle, type BaftOrgNode} from '../../vue';

export function candleOrgDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const candle = english ? 'Daily prices' : 'قیمت روزانه', org = english ? 'Team structure' : 'ساختار تیم';
  const values: readonly BaftCandle[] = [
    {date: '2026-05-18', open: 100, high: 112, low: 97, close: 108},
    {date: '2026-05-19', open: 108, high: 115, low: 101, close: 104},
    {date: '2026-05-20', open: 104, high: 110, low: 100, close: 109},
  ];
  const nodes: readonly BaftOrgNode[] = [{id: 'lead', name: english ? 'Team lead' : 'سرپرست تیم', children: [
    {id: 'design', name: english ? 'Design' : 'طراحی'}, {id: 'engineering', name: english ? 'Engineering' : 'مهندسی'},
  ]}];
  return {
    'candlestick-chart': {
      component: defineComponent({setup: () => () => h('div', {dir, lang, 'data-example': 'candlestick-chart'}, [
        h(BaftCandlestickChart, {label: candle, locale: lang, values}),
      ])}),
      code: `<script setup lang="ts">
import {BaftCandlestickChart, type BaftCandle} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const values: BaftCandle[] = ${JSON.stringify(values, null, 2)}
</script>
<template>
  <BaftCandlestickChart lang="${lang}" dir="${dir}" locale="${lang}" label="${candle}" :values="values" />
</template>`,
    },
    'org-chart': {
      component: defineComponent({setup() {
        const selected = ref('design');
        return () => h('div', {dir, lang, 'data-example': 'org-chart'}, [h(BaftOrgChart, {
          label: org, locale: lang, nodes, selectable: true, selectedId: selected.value, onNodeSelect: (id: string) => {selected.value = id;},
        })]);
      }}),
      code: `<script setup lang="ts">
import {ref} from 'vue'
import {BaftOrgChart, type BaftOrgNode} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const nodes: BaftOrgNode[] = ${JSON.stringify(nodes, null, 2)}
const selected = ref('design')
</script>
<template>
  <BaftOrgChart lang="${lang}" dir="${dir}" locale="${lang}" label="${org}" :nodes="nodes" selectable :selected-id="selected" @node-select="selected = $event" />
</template>`,
    },
  };
}
