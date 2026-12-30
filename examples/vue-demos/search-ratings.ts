import {computed, defineComponent, h, ref} from 'vue';
import {BaftSearchInput, BaftRatingDistribution} from '../../vue';

export function searchRatingDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const title = english ? 'Search orders' : 'جست‌وجوی سفارش', hint = english ? 'Press Escape to clear the search.' : 'برای پاک کردن جست‌وجو، کلید گریز را بزنید.';
  const placeholder = english ? 'Order number' : 'شماره سفارش', empty = english ? 'No matching orders.' : 'سفارشی پیدا نشد.';
  const orders = english ? ['Order 1042', 'Order 1043', 'Order 1048'] : ['سفارش ۱۰۴۲', 'سفارش ۱۰۴۳', 'سفارش ۱۰۴۸'];
  const rating = english ? 'Customer ratings' : 'امتیازهای مشتریان';
  return {
    'search-input': {component: defineComponent({name: 'SearchInputDemo', setup() {
      const query = ref(''), results = computed(() => orders.filter(order => order.includes(query.value.trim())));
      return () => h('div', {dir, lang, 'data-example': 'search-input'}, [h(BaftSearchInput, {label: title, locale: lang, hint, placeholder,
        modelValue: query.value, 'onUpdate:modelValue': (value: string) => {query.value = value;}}),
        results.value.length ? h('ul', results.value.map(order => h('li', {key: order}, [h('bdi', order)]))) : h('p', {role: 'status'}, empty)]);
    }}), code: `<script setup lang="ts">
import {computed, ref} from 'vue';
import {BaftSearchInput} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const query = ref('');
const orders = ${JSON.stringify(orders)};
const results = computed(() => orders.filter(order => order.includes(query.value.trim())));
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftSearchInput v-model="query" label="${title}" locale="${lang}" placeholder="${placeholder}" hint="${hint}" />
    <ul v-if="results.length"><li v-for="order in results" :key="order"><bdi>{{ order }}</bdi></li></ul>
    <p v-else role="status">${empty}</p>
  </div>
</template>`},
    'rating-distribution': {component: defineComponent({name: 'RatingDistributionDemo', setup() {
      const selected = ref<number | null>(null);
      return () => h('div', {dir, lang, 'data-example': 'rating-distribution'}, [h(BaftRatingDistribution, {label: rating, locale: lang,
        counts: [2, 4, 7, 18, 29], selectable: true, selectedRating: selected.value,
        'onUpdate:selectedRating': (value: number | null) => {selected.value = value;}})]);
    }}), code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftRatingDistribution} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';
const selected = ref<number | null>(null);
</script>

<template>
  <div lang="${lang}" dir="${dir}">
    <BaftRatingDistribution v-model:selected-rating="selected" label="${rating}" locale="${lang}" :counts="[2, 4, 7, 18, 29]" selectable />
  </div>
</template>`},
  };
}
