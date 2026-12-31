import {defineComponent, h} from 'vue';
import {BaftCohortTable, BaftBumpChart, type BaftCohort, type BaftRankSeries} from '../../vue';

export function cohortBumpDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const cohortLabel = english ? 'Retention by signup month' : 'نگهداشت بر اساس ماه ثبت‌نام';
  const bumpLabel = english ? 'Channel rankings over time' : 'تغییر رتبهٔ کانال‌ها';
  const cohortPeriods = english ? ['Month 0', 'Month 1', 'Month 2', 'Month 3'] : ['ماه ۰', 'ماه ۱', 'ماه ۲', 'ماه ۳'];
  const bumpPeriods = english ? ['Q1', 'Q2', 'Q3', 'Q4'] : ['فصل ۱', 'فصل ۲', 'فصل ۳', 'فصل ۴'];
  const cohorts: BaftCohort[] = [
    {label: english ? 'January' : 'فروردین', size: 120, retained: [120, 88, 65, 52]},
    {label: english ? 'February' : 'اردیبهشت', size: 104, retained: [104, 74, 58, null]},
    {label: english ? 'March' : 'خرداد', size: 96, retained: [96, 66, null, null]},
  ];
  const series: BaftRankSeries[] = [
    {label: english ? 'Web' : 'وب', ranks: [2, 1, 3, 2]}, {label: english ? 'Store' : 'فروشگاه', ranks: [1, 2, 1, 1]},
    {label: english ? 'Phone' : 'تلفن', ranks: [3, 3, null, 3]},
  ];
  return {
    'cohort-table': {
      component: defineComponent({setup: () => () => h('div', {dir, lang}, [h(BaftCohortTable, {label: cohortLabel, locale: lang, dir, periods: cohortPeriods, cohorts})])}),
      code: `<script setup lang="ts">
import {BaftCohortTable, type BaftCohort} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const periods = ${JSON.stringify(cohortPeriods)}
const cohorts: BaftCohort[] = ${JSON.stringify(cohorts, null, 2)}
</script>
<template>
  <BaftCohortTable label="${cohortLabel}" locale="${lang}" dir="${dir}" :periods="periods" :cohorts="cohorts" />
</template>`,
    },
    'bump-chart': {
      component: defineComponent({setup: () => () => h('div', {dir, lang}, [h(BaftBumpChart, {label: bumpLabel, locale: lang, dir, periods: bumpPeriods, series})])}),
      code: `<script setup lang="ts">
import {BaftBumpChart, type BaftRankSeries} from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'
const periods = ${JSON.stringify(bumpPeriods)}
const series: BaftRankSeries[] = ${JSON.stringify(series, null, 2)}
</script>
<template>
  <BaftBumpChart label="${bumpLabel}" locale="${lang}" dir="${dir}" :periods="periods" :series="series" />
</template>`,
    },
  };
}
