import {defineComponent, h, ref} from 'vue';
import {BaftChecklist, BaftGaugeChart, type BaftChecklistItem} from '../../vue';

export function checklistGaugeDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const label = english ? 'Order preparation' : 'آماده‌سازی سفارش';
  const gauge = english ? 'Delivery performance' : 'عملکرد تحویل';
  const items: readonly BaftChecklistItem[] = [
    {id: 'address', label: english ? 'Verify address' : 'بررسی نشانی'},
    {id: 'pack', label: english ? 'Pack items' : 'بسته‌بندی کالاها'},
    {id: 'ship', label: english ? 'Dispatch' : 'ارسال'},
  ];
  return {
    checklist: {
      component: defineComponent({setup() {
        const checked = ref(['address']);
        return () => h('div', {dir, lang, 'data-example': 'checklist'}, [h(BaftChecklist, {
          label, locale: lang, items, checkedIds: checked.value, 'onUpdate:checkedIds': (ids: string[]) => {checked.value = ids;},
        })]);
      }}),
      code: `<script setup lang="ts">
import {ref} from 'vue'
import {BaftChecklist, type BaftChecklistItem} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const items: BaftChecklistItem[] = ${JSON.stringify(items, null, 2)}
const checkedIds = ref(['address'])
</script>
<template>
  <BaftChecklist lang="${lang}" dir="${dir}" locale="${lang}" label="${label}" :items="items" v-model:checked-ids="checkedIds" />
</template>`,
    },
    'gauge-chart': {
      component: defineComponent({setup: () => () => h('div', {dir, lang, 'data-example': 'gauge-chart'}, [
        h(BaftGaugeChart, {label: gauge, locale: lang, value: 72, target: 80, unit: '%'}),
      ])}),
      code: `<script setup lang="ts">
import {BaftGaugeChart} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
</script>
<template>
  <BaftGaugeChart lang="${lang}" dir="${dir}" locale="${lang}" label="${gauge}" :value="72" :target="80" unit="%" />
</template>`,
    },
  };
}
