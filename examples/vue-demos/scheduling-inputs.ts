import {defineComponent, h, ref} from 'vue';
import {BaftDurationPicker, BaftWeekdayPicker, type BaftWeekday} from '../../vue/editing';

export function schedulingInputDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const weekdayLabel = english ? 'Recurring days' : 'روزهای تکرار';
  const durationLabel = english ? 'Session duration' : 'مدت جلسه';
  return {
    'weekday-picker': {
      component: defineComponent({setup() {
        const value = ref<BaftWeekday[]>([1, 3, 5]);
        return () => h('div', {lang, dir}, [h(BaftWeekdayPicker, {label: weekdayLabel, locale: lang,
          modelValue: value.value, 'onUpdate:modelValue': (next: BaftWeekday[]) => {value.value = next;}})]);
      }}),
      code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftWeekdayPicker, type BaftWeekday} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const days = ref<BaftWeekday[]>([1, 3, 5]);
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftWeekdayPicker v-model="days" label="${weekdayLabel}" locale="${lang}" />
  </div>
</template>`,
    },
    'duration-picker': {
      component: defineComponent({setup() {
        const value = ref<number | null>(1800);
        return () => h('div', {lang, dir}, [h(BaftDurationPicker, {label: durationLabel, locale: lang,
          modelValue: value.value, 'onUpdate:modelValue': (next: number | null) => {value.value = next;}})]);
      }}),
      code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftDurationPicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const seconds = ref<number | null>(1800);
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftDurationPicker v-model="seconds" label="${durationLabel}" locale="${lang}" />
  </div>
</template>`,
    },
  };
}
