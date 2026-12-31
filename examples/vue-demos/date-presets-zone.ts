import {defineComponent, h, ref} from 'vue';
import {BaftDateRangePresets, BaftTimeZonePicker, resolveDateRangePreset, type BaftDateRangePreset} from '../../vue/editing';

export function datePresetsZoneDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl', calendar = english ? 'gregorian' : 'jalali';
  const period = english ? 'Reporting period' : 'بازهٔ گزارش', zone = english ? 'Time zone' : 'منطقهٔ زمانی';
  const timeZones = ['UTC', 'Asia/Tehran', 'Europe/London', 'America/New_York'], referenceTime = Date.UTC(2026, 3, 6, 9);
  return {
    'date-range-presets': {
      component: defineComponent({setup() {
        const value = ref<BaftDateRangePreset | null>('last-7-days');
        return () => {
          const range = value.value && resolveDateRangePreset(value.value, '2026-04-06', calendar);
          return h('div', {lang, dir}, [h(BaftDateRangePresets, {label: period, today: '2026-04-06', calendar, locale: lang,
            modelValue: value.value, 'onUpdate:modelValue': (next: BaftDateRangePreset) => {value.value = next;}}),
            h('p', {role: 'status'}, [range ? h('bdi', {dir: 'ltr'}, range.from + ' – ' + range.to) : null])]);
        };
      }}),
      code: `<script setup lang="ts">
import {computed, ref} from 'vue';
import {BaftDateRangePresets, resolveDateRangePreset, type BaftDateRangePreset} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const preset = ref<BaftDateRangePreset | null>('last-7-days');
const range = computed(() => preset.value && resolveDateRangePreset(preset.value, '2026-04-06', '${calendar}'));
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftDateRangePresets v-model="preset" label="${period}" today="2026-04-06" calendar="${calendar}" locale="${lang}" />
    <p role="status"><bdi v-if="range" dir="ltr">{{ range.from }} – {{ range.to }}</bdi></p>
  </div>
</template>`,
    },
    'time-zone-picker': {
      component: defineComponent({setup() {
        const value = ref<string | null>('Asia/Tehran');
        return () => h('div', {lang, dir}, [h(BaftTimeZonePicker, {label: zone, timeZones, referenceTime, locale: lang,
          modelValue: value.value, 'onUpdate:modelValue': (next: string | null) => {value.value = next;}})]);
      }}),
      code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftTimeZonePicker} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const zone = ref<string | null>('Asia/Tehran');
const timeZones = ['UTC', 'Asia/Tehran', 'Europe/London', 'America/New_York'];
const referenceTime = Date.UTC(2026, 3, 6, 9);
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftTimeZonePicker v-model="zone" label="${zone}" :time-zones="timeZones" :reference-time="referenceTime" locale="${lang}" />
  </div>
</template>`,
    },
  };
}
