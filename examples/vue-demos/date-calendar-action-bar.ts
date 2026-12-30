import {defineComponent, h, ref} from 'vue';
import {BaftActionBar, BaftDateCalendar, type BaftActionBarItem} from '../../vue';

export function dateCalendarActionDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const dateLabel = english ? 'Delivery date' : 'تاریخ تحویل', actionLabel = english ? 'Order actions' : 'عملیات سفارش';
  const actions: BaftActionBarItem[] = [
    {id: 'save', label: english ? 'Save' : 'ذخیره', tone: 'primary'},
    {id: 'cancel', label: english ? 'Cancel' : 'انصراف'}, {id: 'sync', label: english ? 'Sync' : 'همگام‌سازی', busy: true},
  ];
  return {
    'date-calendar': {
      component: defineComponent({name: 'DateCalendarDemo', setup() {
        const date = ref<string | null>('2025-03-21');
        return () => h('div', {dir, lang}, [h(BaftDateCalendar, {modelValue: date.value, 'onUpdate:modelValue': (v: string | null) => {date.value = v;},
          label: dateLabel, locale: lang, calendar: english ? 'gregorian' : 'jalali', min: '2025-03-01', max: '2025-04-30', clearable: true}),
          h('p', {role: 'status'}, [english ? 'Model value ' : 'مقدار مدل ', h('bdi', {dir: 'ltr'}, date.value ?? 'null')])]);
      }}),
      code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftDateCalendar} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const date = ref<string | null>('2025-03-21');
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftDateCalendar v-model="date" label="${dateLabel}" locale="${lang}" calendar="${english ? 'gregorian' : 'jalali'}" min="2025-03-01" max="2025-04-30" clearable />
    <p role="status">{{ date ?? 'null' }}</p>
  </div>
</template>`,
    },
    'action-bar': {
      component: defineComponent({name: 'ActionBarDemo', setup() {
        const last = ref('');
        return () => h('div', {dir, lang}, [h(BaftActionBar, {actions, label: actionLabel, locale: lang, onAction: (id: string) => {last.value = id;}}),
          h('p', {role: 'status'}, last.value)]);
      }}),
      code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftActionBar, type BaftActionBarItem} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const actions: BaftActionBarItem[] = ${JSON.stringify(actions, null, 2)};
const last = ref('');
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftActionBar :actions="actions" label="${actionLabel}" locale="${lang}" @action="last = $event" />
    <p role="status">{{ last }}</p>
  </div>
</template>`,
    },
  };
}
